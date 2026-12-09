import fs from 'node:fs/promises'
import path from 'node:path'
import {
    blogFrontmatterKeys,
    blogFrontmatterSchema,
    projectFrontmatterKeys,
    projectFrontmatterSchema,
} from './schema.js'
import { getPaths } from './paths.js'
import { listPosts } from './posts.js'
import { readMeta } from './manifest.js'
import { findAsset, findCover } from './resolve.js'
import { sha256, listImageFiles } from './assets.js'
import {
    checkReciprocity,
    counterpartSlug,
    detectLanguage,
    resolveTranslation,
    type BlogLanguage,
} from './links.js'
import type { SeriesRegistryEntry } from './series-core.js'
import type { ContentType, MediaMeta, PostFile } from './types.js'

export interface CheckResult {
    errors: string[]
    warnings: string[]
}

interface CheckedPost {
    post: PostFile
    meta: MediaMeta | null
}

export async function runCheck(): Promise<CheckResult> {
    const result: CheckResult = { errors: [], warnings: [] }
    const [blog, project] = await Promise.all([
        listPosts('blog'),
        listPosts('project'),
    ])
    const sharedMeta = await readMeta(getPaths().shared)
    const allPosts = [...blog, ...project]
    const byType: Record<ContentType, Map<string, PostFile>> = {
        blog: new Map(blog.map((post) => [post.slug, post])),
        project: new Map(project.map((post) => [post.slug, post])),
    }
    const checked: CheckedPost[] = []

    for (const post of allPosts) {
        const label = `${post.type}/${post.slug}`
        const parsed = validateFrontmatter(post, result, label)
        const meta = await checkMedia(post, sharedMeta, result, label)

        checked.push({ post, meta })

        if (!parsed) {
            continue
        }

        checkTranslation(post, parsed, byType[post.type], result, label)
        checkInlineImages(post, meta, sharedMeta, result, label)
        checkUnknownKeys(post, parsed, result, label)
    }

    checkDuplicateRemotePaths(checked, result)
    await checkOrphanFolders(allPosts, result)

    const seriesRegistry = await readSeriesRegistry(result)

    if (seriesRegistry) {
        const catalog = validateSeriesCatalog(seriesRegistry)

        result.errors.push(...catalog.errors)
        result.warnings.push(...catalog.warnings)

        const membership = validateSeriesMembership(
            blog.map(toSeriesIntegrityPost),
            seriesRegistry
        )

        result.errors.push(...membership.errors)
        result.warnings.push(...membership.warnings)
    }

    return result
}

function validateFrontmatter(
    post: PostFile,
    result: CheckResult,
    label: string
): Record<string, unknown> | null {
    const schema =
        post.type === 'blog'
            ? blogFrontmatterSchema
            : projectFrontmatterSchema
    const parsed = schema.safeParse(post.data)

    if (!parsed.success) {
        for (const issue of parsed.error.issues) {
            result.errors.push(
                `${label}: frontmatter.${issue.path.join('.') || '(root)'} ${
                    issue.message
                }`
            )
        }

        return post.data
    }

    return parsed.data
}

async function checkMedia(
    post: PostFile,
    sharedMeta: MediaMeta | null,
    result: CheckResult,
    label: string
): Promise<MediaMeta | null> {
    const meta = await readMeta(post.assetsDir)
    const files = await listImageFilesSafe(post.assetsDir)

    if (!meta && files.length > 0) {
        result.errors.push(
            `${label}: assets exist but meta.json is missing; run content sync`
        )

        return null
    }

    if (meta) {
        for (const [key, asset] of Object.entries(meta.assets)) {
            const file = path.join(post.assetsDir, key)

            if (!files.includes(key)) {
                result.errors.push(`${label}: meta references missing file ${key}`)
                continue
            }

            const buffer = await fs.readFile(file)
            const hash = sha256(buffer)

            if (hash !== asset.sha256) {
                result.errors.push(
                    `${label}: meta is stale for ${key}; run content sync`
                )
            }

            if (!asset.remotePath) {
                result.errors.push(`${label}: ${key} has no remotePath`)
            }

            if (asset.provider === 'local') {
                result.warnings.push(
                    `${label}: ${key} is served from local files; run content sync --upload to publish it`
                )
            }
        }

        for (const file of files) {
            if (!meta.assets[file]) {
                result.warnings.push(
                    `${label}: ${file} is not tracked in meta.json; run content sync`
                )
            }
        }
    }

    const coverValue =
        typeof post.data.cover === 'string' ? post.data.cover : undefined
    const cover = findCover(meta, sharedMeta, coverValue)

    if (coverValue && !cover) {
        result.errors.push(
            `${label}: cover "${coverValue}" was not found in local assets`
        )
    } else if (!cover) {
        result.warnings.push(
            `${label}: no cover asset; the default cover will be used`
        )
    }

    return meta
}

function checkTranslation(
    post: PostFile,
    data: Record<string, unknown>,
    siblings: Map<string, PostFile>,
    result: CheckResult,
    label: string
): void {
    const explicit =
        typeof data.translation === 'string' ? data.translation : undefined
    const available = new Set(siblings.keys())
    const standalone = new Set<string>()

    for (const sibling of siblings.values()) {
        if (sibling.data.translation_standalone === true) {
            standalone.add(sibling.slug)
        }
    }

    const resolution = resolveTranslation(post.slug, explicit, {
        available,
        standalone,
    })

    if (resolution.error) {
        result.errors.push(`${label}: ${resolution.error}`)

        return
    }

    if (!resolution.target) {
        return
    }

    const counterpart = siblings.get(resolution.target)

    if (!counterpart) {
        result.errors.push(
            `${label}: translation "${resolution.target}" does not exist`
        )

        return
    }

    const counterpartExplicit =
        typeof counterpart.data.translation === 'string'
            ? counterpart.data.translation
            : undefined
    const counterpartDerived = counterpartSlug(counterpart.slug) ?? undefined
    const problem = checkReciprocity(post.slug, resolution.target, {
        explicit: counterpartExplicit,
        derived: counterpartDerived,
        standalone: counterpart.data.translation_standalone === true,
    })

    if (problem) {
        result.errors.push(`${label}: ${problem}`)
    }

    if (detectLanguage(post.slug) === detectLanguage(resolution.target)) {
        result.errors.push(
            `${label}: translation "${resolution.target}" is not in the other language`
        )
    }
}

function checkInlineImages(
    post: PostFile,
    postMeta: MediaMeta | null,
    sharedMeta: MediaMeta | null,
    result: CheckResult,
    label: string
): void {
    for (const reference of extractImageReferences(post.content)) {
        if (isExternal(reference)) {
            continue
        }

        if (reference.startsWith('/images/')) {
            continue
        }

        const asset = findAsset(postMeta, sharedMeta, reference)

        if (!asset) {
            result.errors.push(
                `${label}: inline image "${reference}" was not found in local assets`
            )
        }
    }
}

function checkUnknownKeys(
    post: PostFile,
    data: Record<string, unknown>,
    result: CheckResult,
    label: string
): void {
    const allowed =
        post.type === 'blog' ? blogFrontmatterKeys : projectFrontmatterKeys

    for (const key of Object.keys(data)) {
        if (!allowed.has(key)) {
            result.warnings.push(`${label}: unknown frontmatter key "${key}"`)
        }
    }
}

function checkDuplicateRemotePaths(
    posts: CheckedPost[],
    result: CheckResult
): void {
    const seen = new Map<string, string>()

    for (const { post, meta } of posts) {
        for (const [key, asset] of Object.entries(meta?.assets ?? {})) {
            const identity = `${asset.sha256}:${asset.provider}`
            const previous = seen.get(asset.remotePath)

            if (previous && previous !== identity) {
                result.warnings.push(
                    `${post.type}/${post.slug}: ${key} reuses remotePath "${asset.remotePath}" with different content`
                )
            } else {
                seen.set(asset.remotePath, identity)
            }
        }
    }
}

async function checkOrphanFolders(
    posts: PostFile[],
    result: CheckResult
): Promise<void> {
    const paths = getPaths()
    const known = new Set(posts.map((post) => `${post.type}/${post.slug}`))

    for (const type of ['blog', 'project'] as const) {
        const directory = path.join(paths.images, type)

        let entries: string[]

        try {
            entries = await fs.readdir(directory)
        } catch {
            continue
        }

        for (const entry of entries) {
            if (!known.has(`${type}/${entry}`)) {
                result.warnings.push(
                    `images/${type}/${entry}: asset folder has no matching post`
                )
            }
        }
    }
}

async function readSeriesRegistry(
    result: CheckResult
): Promise<SeriesRegistryEntry[] | null> {
    const file = path.join(getPaths().contents, 'series.json')
    let raw: string

    try {
        raw = await fs.readFile(file, 'utf8')
    } catch (error) {
        result.errors.push(
            `series.json: could not read ${file}: ${(error as Error).message}`
        )

        return null
    }

    let parsed: unknown

    try {
        parsed = JSON.parse(raw)
    } catch (error) {
        result.errors.push(
            `series.json: invalid JSON in ${file}: ${(error as Error).message}`
        )

        return null
    }

    if (!Array.isArray(parsed)) {
        result.errors.push(`series.json: ${file} must contain an array`)

        return null
    }

    return parsed as SeriesRegistryEntry[]
}

function toSeriesIntegrityPost(post: PostFile): SeriesIntegrityPost {
    const declared = post.data.language
    const language: BlogLanguage =
        declared === 'en' || declared === 'id'
            ? declared
            : detectLanguage(post.slug)

    return {
        slug: post.slug,
        language,
        series:
            typeof post.data.series === 'string'
                ? post.data.series
                : undefined,
        series_order:
            typeof post.data.series_order === 'number'
                ? post.data.series_order
                : undefined,
    }
}

export function extractImageReferences(markdown: string): string[] {
    const references = new Set<string>()
    const markdownImage = /!\[[^\]]*\]\(\s*([^)\s]+)(?:\s+["'][^"']*["'])?\s*\)/g
    const htmlImage = /<img\b[^>]*\bsrc=["']([^"']+)["'][^>]*>/gi

    for (const match of markdown.matchAll(markdownImage)) {
        if (match[1]) {
            references.add(match[1])
        }
    }

    for (const match of markdown.matchAll(htmlImage)) {
        if (match[1]) {
            references.add(match[1])
        }
    }

    return [...references]
}

export interface SeriesIntegrityPost {
    slug: string
    language: BlogLanguage
    series?: string
    series_order?: number
}

export function validateSeriesCatalog(
    registry: readonly SeriesRegistryEntry[]
): { errors: string[]; warnings: string[] } {
    const errors: string[] = []
    const warnings: string[] = []

    for (const entry of registry) {
        const english =
            typeof entry.name?.en === 'string' ? entry.name.en.trim() : ''
        const indonesian =
            typeof entry.name?.id === 'string' ? entry.name.id.trim() : ''

        if (!english) {
            errors.push(
                `series catalog: series "${entry.id}" is missing its English display name`
            )
        }

        if (!indonesian) {
            errors.push(
                `series catalog: series "${entry.id}" is missing its Indonesian display name`
            )
        }
    }

    errors.sort((left, right) => left.localeCompare(right))

    for (const language of ['en', 'id'] as const) {
        const groups = new Map<string, { names: string[]; ids: string[] }>()

        for (const entry of registry) {
            const raw = entry.name?.[language]
            const name = typeof raw === 'string' ? raw.trim() : ''

            if (!name) {
                continue
            }

            const key = name.toLowerCase()
            const group = groups.get(key)

            if (group) {
                group.ids.push(entry.id)
                group.names.push(name)
            } else {
                groups.set(key, { names: [name], ids: [entry.id] })
            }
        }

        const collisions = [...groups.entries()]
            .filter(([, group]) => group.ids.length > 1)
            .sort(([left], [right]) => left.localeCompare(right))

        for (const [, group] of collisions) {
            const ids = [...group.ids].sort((left, right) =>
                left.localeCompare(right)
            )
            const displayName = group.names.reduce((smallest, name) =>
                name < smallest ? name : smallest
            )

            for (let first = 0; first < ids.length; first += 1) {
                for (
                    let second = first + 1;
                    second < ids.length;
                    second += 1
                ) {
                    warnings.push(
                        `series catalog: series "${ids[first]}" and "${ids[second]}" share the ${seriesLanguageName(language)} display name "${displayName}"`
                    )
                }
            }
        }
    }

    return { errors, warnings }
}

export function validateSeriesMembership(
    posts: readonly SeriesIntegrityPost[],
    registry: readonly SeriesRegistryEntry[]
): { errors: string[]; warnings: string[] } {
    const errors: string[] = []
    const warnings: string[] = []
    const standaloneErrors: string[] = []
    const defined = new Set(registry.map((entry) => entry.id))
    const orders = new Map<
        string,
        {
            series: string
            order: number
            language: BlogLanguage
            slugs: string[]
        }
    >()

    for (const post of posts) {
        if (post.series_order !== undefined && post.series === undefined) {
            standaloneErrors.push(
                `series membership: post "${post.slug}" declares series_order ${post.series_order} without a series`
            )

            continue
        }

        if (post.series === undefined) {
            continue
        }

        if (!defined.has(post.series)) {
            standaloneErrors.push(
                `series membership: post "${post.slug}" references undefined series "${post.series}"`
            )

            continue
        }

        if (post.series_order === undefined) {
            continue
        }

        const key = `${post.series}\u0000${post.language}\u0000${post.series_order}`
        const bucket = orders.get(key)

        if (bucket) {
            bucket.slugs.push(post.slug)
        } else {
            orders.set(key, {
                series: post.series,
                order: post.series_order,
                language: post.language,
                slugs: [post.slug],
            })
        }
    }

    standaloneErrors.sort((left, right) => left.localeCompare(right))
    errors.push(...standaloneErrors)

    for (const [, bucket] of [...orders.entries()].sort(([left], [right]) =>
        left.localeCompare(right)
    )) {
        if (bucket.slugs.length < 2) {
            continue
        }

        const slugs = [...bucket.slugs].sort((left, right) =>
            left.localeCompare(right)
        )

        for (let first = 0; first < slugs.length; first += 1) {
            for (let second = first + 1; second < slugs.length; second += 1) {
                errors.push(
                    `series membership: posts "${slugs[first]}" and "${slugs[second]}" both declare order ${bucket.order} in series "${bucket.series}" (${seriesLanguageName(bucket.language)})`
                )
            }
        }
    }

    const counts = new Map<string, Record<BlogLanguage, number>>()

    for (const entry of registry) {
        counts.set(entry.id, { en: 0, id: 0 })
    }

    for (const post of posts) {
        if (post.series === undefined) {
            continue
        }

        const perLanguage = counts.get(post.series)

        if (perLanguage) {
            perLanguage[post.language] += 1
        }
    }

    for (const [seriesId, perLanguage] of [...counts.entries()].sort(
        ([left], [right]) => left.localeCompare(right)
    )) {
        for (const language of ['en', 'id'] as const) {
            if (perLanguage[language] === 0) {
                warnings.push(
                    `series membership: series "${seriesId}" has no ${seriesLanguageName(language)} members`
                )
            }
        }
    }

    return { errors, warnings }
}

function seriesLanguageName(language: BlogLanguage): string {
    return language === 'en' ? 'English' : 'Indonesian'
}

function isExternal(reference: string): boolean {
    return (
        /^[a-z][a-z0-9+.-]*:/i.test(reference) ||
        reference.startsWith('//') ||
        reference.startsWith('#')
    )
}

async function listImageFilesSafe(dir: string): Promise<string[]> {
    return listImageFiles(dir)
}
