import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { detectLanguage, type BlogLanguage } from '../links.js'
import { getPaths } from '../paths.js'
import { listPosts } from '../posts.js'
import {
    resolveSeries,
    type SeriesInfo,
    type SeriesPost,
    type SeriesRegistryEntry,
} from '../series-core.js'
import {
    TAG_ALIASES,
    getTagGroups,
    getTagSummary,
    normalizeTag,
    normalizeTags,
} from '../tags-core.js'
import type { PostFile } from '../types.js'

export interface TagSuggestion {
    suggested: string
    reason: 'alias' | 'near-miss'
    usage: number
}

export interface TagPlacement {
    tag: string
    groupId: string
    group: string
    usage: number
    suggestion?: TagSuggestion
}

export interface SeriesPlacement {
    id: string
    name: string
    order?: number
    position: number
    total: number
    prev?: string
    next?: string
}

export interface WhereResult {
    slug: string
    language: 'en' | 'id'
    published: boolean
    series: SeriesPlacement | null
    tags: TagPlacement[]
}

interface GroupPlacement {
    groupId: string
    group: string
}

export async function describePost(slug: string): Promise<WhereResult> {
    const posts = await listPosts('blog')
    const post = posts.find((entry) => entry.slug === slug)

    if (!post) {
        throw new Error(`No blog post named "${slug}"`)
    }

    const registry = await readSeriesRegistry()
    const seriesPosts = posts.map(toSeriesPost)
    const current = seriesPosts.find((entry) => entry.slug === slug)
    const summary = getTagSummary(
        posts.map((entry) => ({ tags: toStringList(entry.data.tags) }))
    )
    const established = new Map(
        summary.map((item) => [item.name, item.count])
    )
    const groupLookup = buildGroupLookup(summary)
    const info = current
        ? resolveSeries(current, registry, seriesPosts)
        : null
    const known = info !== null && registry.some((entry) => entry.id === info.id)

    return {
        slug: post.slug,
        language: languageOf(post),
        published: post.data.isPublished === true,
        series:
            info && current && known
                ? toSeriesPlacement(info, current)
                : null,
        tags: tagPlacements(
            toStringList(post.data.tags),
            established,
            groupLookup
        ),
    }
}

export function suggestTag(
    raw: string,
    established: ReadonlyMap<string, number>
): TagSuggestion | undefined {
    const pre = raw
        .trim()
        .toLowerCase()
        .replace(/[_\s]+/g, '-')
        .replace(/-+/g, '-')
        .replace(/^-|-$/g, '')
    const alias = TAG_ALIASES[pre]

    if (alias !== undefined && alias !== pre) {
        return {
            suggested: alias,
            reason: 'alias',
            usage: established.get(alias) ?? 0,
        }
    }

    const canonical = normalizeTag(raw)

    if ((established.get(canonical) ?? 0) >= 2) {
        return undefined
    }

    let bestTag: string | undefined
    let bestCount = 0

    for (const [candidate, count] of established) {
        if (count < 2 || candidate === canonical) {
            continue
        }

        if (!editDistanceAtMostOne(canonical, candidate)) {
            continue
        }

        if (
            bestTag === undefined ||
            count > bestCount ||
            (count === bestCount && candidate.localeCompare(bestTag) < 0)
        ) {
            bestTag = candidate
            bestCount = count
        }
    }

    if (bestTag === undefined) {
        return undefined
    }

    return { suggested: bestTag, reason: 'near-miss', usage: bestCount }
}

export function editDistanceAtMostOne(a: string, b: string): boolean {
    if (a === b) {
        return true
    }

    if (Math.abs(a.length - b.length) > 1) {
        return false
    }

    if (a.length === b.length) {
        let substitutions = 0

        for (let index = 0; index < a.length; index += 1) {
            if (a[index] !== b[index]) {
                substitutions += 1

                if (substitutions > 1) {
                    return false
                }
            }
        }

        return true
    }

    const shorter = a.length < b.length ? a : b
    const longer = a.length < b.length ? b : a
    let shortIndex = 0
    let longIndex = 0
    let skipped = false

    while (shortIndex < shorter.length && longIndex < longer.length) {
        if (shorter[shortIndex] === longer[longIndex]) {
            shortIndex += 1
            longIndex += 1
            continue
        }

        if (skipped) {
            return false
        }

        skipped = true
        longIndex += 1
    }

    return true
}

async function readSeriesRegistry(): Promise<SeriesRegistryEntry[]> {
    const file = path.join(getPaths().contents, 'series.json')
    const raw = await readFile(file, 'utf8')

    return JSON.parse(raw) as SeriesRegistryEntry[]
}

function toSeriesPost(post: PostFile): SeriesPost {
    return {
        slug: post.slug,
        language: languageOf(post),
        series: optionalString(post.data.series),
        series_order:
            typeof post.data.series_order === 'number'
                ? post.data.series_order
                : undefined,
        isPublished:
            typeof post.data.isPublished === 'boolean'
                ? post.data.isPublished
                : undefined,
        date: optionalString(post.data.date),
        title: optionalString(post.data.title),
    }
}

function toSeriesPlacement(
    info: SeriesInfo,
    post: SeriesPost
): SeriesPlacement {
    return {
        id: info.id,
        name: info.name,
        order: post.series_order,
        position:
            info.siblings.findIndex((sibling) => sibling.slug === post.slug) + 1,
        total: info.siblings.length,
        prev: info.prev?.slug,
        next: info.next?.slug,
    }
}

function tagPlacements(
    rawTags: readonly string[],
    established: ReadonlyMap<string, number>,
    groupLookup: ReadonlyMap<string, GroupPlacement>
): TagPlacement[] {
    const suggestions = new Map<string, TagSuggestion>()

    for (const raw of rawTags) {
        const canonical = normalizeTag(raw)

        if (canonical.length === 0 || suggestions.has(canonical)) {
            continue
        }

        const suggestion = suggestTag(raw, established)

        if (suggestion) {
            suggestions.set(canonical, suggestion)
        }
    }

    return normalizeTags([...rawTags]).map((tag) => {
        const group = groupLookup.get(tag) ?? {
            groupId: 'other',
            group: 'Other',
        }

        return {
            tag,
            groupId: group.groupId,
            group: group.group,
            usage: established.get(tag) ?? 0,
            suggestion: suggestions.get(tag),
        }
    })
}

function buildGroupLookup(
    summaries: ReturnType<typeof getTagSummary>
): Map<string, GroupPlacement> {
    const lookup = new Map<string, GroupPlacement>()

    for (const group of getTagGroups(summaries)) {
        for (const tag of group.tags) {
            lookup.set(tag.name, { groupId: group.id, group: group.label })
        }
    }

    return lookup
}

function languageOf(post: PostFile): BlogLanguage {
    const declared = post.data.language

    return declared === 'en' || declared === 'id'
        ? declared
        : detectLanguage(post.slug)
}

function toStringList(value: unknown): string[] {
    return Array.isArray(value)
        ? value.filter((item): item is string => typeof item === 'string')
        : []
}

function optionalString(value: unknown): string | undefined {
    return typeof value === 'string' && value.trim() !== '' ? value : undefined
}
