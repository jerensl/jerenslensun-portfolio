import fs from 'node:fs/promises'
import path from 'node:path'
import { setFrontmatterValue } from '../frontmatter.js'
import {
    counterpartSlug,
    detectLanguage,
    oppositeLanguage,
    type BlogLanguage,
} from '../links.js'
import { getPaths } from '../paths.js'
import { listPosts, pathExists } from '../posts.js'

export interface TranslateOptions {
    dryRun?: boolean
}

export interface TranslateResult {
    source: string
    scaffold: string
    file: string
}

const PENDING_MARKER =
    '<!-- translation-pending: replace this body with the real translation, then remove translation_pending and publish. -->'

export async function translatePost(
    slug: string,
    options: TranslateOptions = {}
): Promise<TranslateResult> {
    const paths = getPaths()
    const posts = await listPosts('blog')
    const source = posts.find((entry) => entry.slug === slug)

    if (!source) {
        throw new Error(`No blog post named "${slug}"`)
    }

    const data = source.data

    if (data.translation_standalone === true) {
        throw new Error(
            `"${slug}" is marked translation_standalone; remove that flag before scaffolding a counterpart`
        )
    }

    if (data.translation_pending === true) {
        throw new Error(
            `"${slug}" is itself a translation-pending placeholder; translate the original post instead`
        )
    }

    const explicit =
        typeof data.translation === 'string' ? data.translation.trim() : ''

    if (explicit && detectLanguage(explicit) === detectLanguage(slug)) {
        throw new Error(
            `"${slug}" declares translation "${explicit}" in the same language`
        )
    }

    const target = explicit || counterpartSlug(slug)

    if (!target) {
        throw new Error(`Cannot derive a counterpart slug for "${slug}"`)
    }

    const file = path.join(paths.blog, `${target}.mdx`)

    if (await pathExists(file)) {
        throw new Error(`"${slug}" already has a counterpart: "${target}"`)
    }

    const language = oppositeLanguage(sourceLanguage(slug, data))
    const raw = renderScaffold(slug, data, language)

    if (!options.dryRun) {
        await fs.writeFile(file, raw, 'utf8')

        if (explicit !== target) {
            const updated = setFrontmatterValue(
                source.raw,
                'translation',
                target
            )

            await fs.writeFile(source.file, updated, 'utf8')
        }
    }

    return { source: slug, scaffold: target, file }
}

function sourceLanguage(
    slug: string,
    data: Record<string, unknown>
): BlogLanguage {
    return data.language === 'en' || data.language === 'id'
        ? data.language
        : detectLanguage(slug)
}

function renderScaffold(
    sourceSlug: string,
    data: Record<string, unknown>,
    language: BlogLanguage
): string {
    const title = requiredString(data.title, 'title')
    const date = requiredString(data.date, 'date')
    const cover = optionalString(data.cover)
    const description = optionalString(data.description)
    const series = optionalString(data.series)
    const tags = Array.isArray(data.tags)
        ? data.tags.filter((tag): tag is string => typeof tag === 'string')
        : []
    const seriesOrder =
        typeof data.series_order === 'number' ? data.series_order : undefined
    const lines = ['---']

    lines.push(`title: ${serializeScalar(title)}`)
    lines.push(`date: ${serializeDate(date)}`)

    if (cover !== undefined) {
        lines.push(`cover: ${serializeScalar(cover)}`)
    }

    lines.push('isPublished: false')

    if (description !== undefined) {
        lines.push(`description: ${serializeScalar(description)}`)
    }

    if (tags.length > 0) {
        lines.push(`tags: ${serializeTags(tags)}`)
    }

    lines.push(`language: ${language}`)
    lines.push(`translation: ${serializeScalar(sourceSlug)}`)

    if (series !== undefined) {
        lines.push(`series: ${serializeScalar(series)}`)
    }

    if (seriesOrder !== undefined) {
        lines.push(`series_order: ${seriesOrder}`)
    }

    lines.push('translation_pending: true')
    lines.push('---')
    lines.push('')
    lines.push(`Translation of "${title}" is not ready yet.`)
    lines.push('')
    lines.push(PENDING_MARKER)
    lines.push('')

    return lines.join('\n')
}

function requiredString(value: unknown, field: string): string {
    if (typeof value !== 'string' || value.trim() === '') {
        throw new Error(`source frontmatter is missing "${field}"`)
    }

    return value
}

function optionalString(value: unknown): string | undefined {
    return typeof value === 'string' && value.trim() !== '' ? value : undefined
}

function serializeScalar(value: string): string {
    if (
        /^[A-Za-z0-9 _./-]+$/.test(value) &&
        value === value.trim() &&
        !value.includes(':') &&
        !value.includes('#')
    ) {
        return value
    }

    return quoteString(value)
}

function serializeDate(value: string): string {
    // js-yaml resolves a bare `YYYY-MM-DD` to a Date, so quote it to keep the
    // value a string after the frontmatter is parsed again.
    return quoteString(value)
}

function serializeTags(tags: string[]): string {
    return `[${tags.map((tag) => quoteString(tag)).join(', ')}]`
}

function quoteString(value: string): string {
    return `'${value.replaceAll("'", "''")}'`
}
