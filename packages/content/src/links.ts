export type BlogLanguage = 'en' | 'id'

export function detectLanguage(slug: string): BlogLanguage {
    return slug.startsWith('id-') ? 'id' : 'en'
}

export function oppositeLanguage(language: BlogLanguage): BlogLanguage {
    return language === 'en' ? 'id' : 'en'
}

export function stripLanguagePrefix(slug: string): string {
    return slug.replace(/^(en|id)-/, '')
}

export function counterpartSlug(slug: string): string | null {
    const base = stripLanguagePrefix(slug)

    if (!base) {
        return null
    }

    return `${oppositeLanguage(detectLanguage(slug))}-${base}`
}

export interface TranslationResolution {
    target?: string
    /** Explicit frontmatter value, when present. */
    explicit?: string
    derived?: string
    /** True when the post declares `translation_standalone` or its convention counterpart does. */
    standalone?: boolean
    error?: string
    warning?: string
}

export interface TranslationContext {
    /** Slugs that may be linked to. */
    available: ReadonlySet<string>
    /** Slugs marked `translation_standalone`. */
    standalone?: ReadonlySet<string>
}

export interface TranslationCounterpart {
    explicit?: string
    derived?: string
    standalone?: boolean
}

export function resolveTranslation(
    slug: string,
    explicit: string | undefined,
    context: TranslationContext
): TranslationResolution {
    const derived = counterpartSlug(slug) ?? undefined
    const declared = explicit?.trim()

    if (declared) {
        if (!context.available.has(declared)) {
            return {
                target: declared,
                explicit: declared,
                derived,
                error: `translation "${declared}" does not exist`,
            }
        }

        if (detectLanguage(declared) === detectLanguage(slug)) {
            return {
                target: declared,
                explicit: declared,
                derived,
                error: `translation "${declared}" has the same language prefix`,
            }
        }

        return { target: declared, explicit: declared, derived }
    }

    const counterpart = counterpartSlug(slug)

    if (
        context.standalone?.has(slug) ||
        (counterpart !== null && context.standalone?.has(counterpart))
    ) {
        return { standalone: true }
    }

    if (derived && context.available.has(derived)) {
        return { target: derived, derived }
    }

    return { derived }
}

/**
 * Returns a translation path when the pair is reciprocal. A one-way link is a
 * configuration error, because the language switch would disappear on one side.
 * A deliberate link to a standalone post is never an error.
 */
export function checkReciprocity(
    slug: string,
    target: string,
    counterpart: TranslationCounterpart
): string | undefined {
    if (counterpart.standalone) {
        return undefined
    }

    const back = counterpart.explicit ?? counterpart.derived

    if (back !== slug) {
        return `"${target}" points back to "${back ?? 'nothing'}" instead of "${slug}"`
    }

    return undefined
}
