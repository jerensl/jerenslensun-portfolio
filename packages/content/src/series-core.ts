import { detectLanguage, type BlogLanguage } from './links.js'

/**
 * A registry entry as authored in `series.json`.
 * Extra fields are tolerated so future registry additions do not break consumers.
 */
export interface SeriesRegistryEntry {
    id: string
    name: { en: string; id: string }
    description?: { en?: string; id?: string }
}

/**
 * Minimal post metadata needed to resolve series membership and navigation.
 * Only `slug` is required; everything else is optional and extra fields are
 * carried through untouched (the generic parameter preserves the caller's type).
 */
export interface SeriesPost {
    slug: string
    language?: BlogLanguage
    series?: string
    series_order?: number
    isPublished?: boolean
    date?: string
    title?: string
    [key: string]: unknown
}

/** Resolved series context for a single post. */
export interface SeriesInfo<T extends SeriesPost = SeriesPost> {
    /** The series identifier declared on the post. */
    id: string
    /** Localized display label for the post's language. */
    name: string
    /** The language the siblings were resolved for. */
    language: BlogLanguage
    /**
     * Ordered same-language members of the series, in navigation order, and
     * including the post itself. Unpublished members are excluded.
     */
    siblings: T[]
    /** Previous sibling in navigation order, or null when this is the first. */
    prev: T | null
    /** Next sibling in navigation order, or null when this is the last. */
    next: T | null
}

/**
 * Returns the localized series label for a registry entry.
 * Falls back to the English label when the requested language is missing.
 */
export function seriesLabel(
    registry: readonly SeriesRegistryEntry[],
    seriesId: string,
    language: BlogLanguage
): string | undefined {
    const entry = registry.find((item) => item.id === seriesId)

    if (!entry?.name) {
        return undefined
    }

    return entry.name[language] ?? entry.name.en
}

/**
 * Lists the ordered members of a series for a single language.
 *
 * Ordering: members with a `series_order` come first, ascending; ties break by
 * slug. Members without an order follow, sorted by publish date then title (then
 * slug). Unpublished members are excluded because they must not appear in
 * navigation.
 *
 * When a registry is supplied, an unknown series id yields an empty list.
 */
export function seriesMembers<T extends SeriesPost>(
    seriesId: string,
    language: BlogLanguage,
    posts: readonly T[],
    registry?: readonly SeriesRegistryEntry[]
): T[] {
    if (registry && !registry.some((entry) => entry.id === seriesId)) {
        return []
    }

    return posts
        .filter((post) => post.series === seriesId)
        .filter((post) => (post.language ?? detectLanguage(post.slug)) === language)
        .filter((post) => post.isPublished !== false)
        .sort(compareSeriesMembers)
}

/**
 * Resolves a post's series membership, localized label, ordered same-language
 * siblings, and prev/next adjacency. Returns null when the post has no series.
 *
 * Pure: derived entirely from the supplied registry and post list.
 */
export function resolveSeries<T extends SeriesPost>(
    post: T,
    registry: readonly SeriesRegistryEntry[],
    allPosts: readonly T[]
): SeriesInfo<T> | null {
    const seriesId = post.series

    if (!seriesId) {
        return null
    }

    const language = post.language ?? detectLanguage(post.slug)
    const siblings = seriesMembers(seriesId, language, allPosts, registry)
    const index = siblings.findIndex((member) => member.slug === post.slug)

    const prev = index > 0 ? siblings[index - 1] : null
    const next =
        index >= 0 && index < siblings.length - 1 ? siblings[index + 1] : null

    return {
        id: seriesId,
        name: seriesLabel(registry, seriesId, language) ?? seriesId,
        language,
        siblings,
        prev,
        next,
    }
}

function compareSeriesMembers(a: SeriesPost, b: SeriesPost): number {
    const aOrder = a.series_order
    const bOrder = b.series_order

    if (typeof aOrder === 'number' && typeof bOrder === 'number') {
        if (aOrder !== bOrder) {
            return aOrder - bOrder
        }
        return a.slug.localeCompare(b.slug)
    }

    if (typeof aOrder === 'number') {
        return -1
    }

    if (typeof bOrder === 'number') {
        return 1
    }

    const byDate = (a.date ?? '').localeCompare(b.date ?? '')

    if (byDate !== 0) {
        return byDate
    }

    const byTitle = (a.title ?? '').localeCompare(b.title ?? '')

    if (byTitle !== 0) {
        return byTitle
    }

    return a.slug.localeCompare(b.slug)
}
