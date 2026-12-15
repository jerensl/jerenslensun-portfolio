import React from 'react'
import { BlogLanguage } from '@/types/content'
import { getLanguageLocale } from '@/libs/localization'
import { StandardLink } from './links/StandardLink'

interface SeriesNavProps {
    series?: string
    seriesLabel?: string
    previous?: string
    next?: string
    language: BlogLanguage
}

interface SeriesNavCopy {
    ariaLabel: string
    prefix: string
    previous: string
    next: string
}

const SERIES_NAV_COPY: Record<BlogLanguage, SeriesNavCopy> = {
    en: {
        ariaLabel: 'Series navigation',
        prefix: 'Part of',
        previous: 'Previous article',
        next: 'Next article',
    },
    id: {
        ariaLabel: 'Navigasi seri',
        prefix: 'Bagian dari',
        previous: 'Artikel sebelumnya',
        next: 'Artikel berikutnya',
    },
}

/**
 * Navigation between the adjacent posts of a blog series. The data layer only
 * supplies registry-valid series fields, so a truthy `series` is enough to
 * render; a missing direction is omitted rather than shown disabled (FR-009).
 */
export const SeriesNav = ({
    series,
    seriesLabel,
    previous,
    next,
    language,
}: SeriesNavProps): React.ReactElement | null => {
    if (!series) {
        return null
    }

    const copy = SERIES_NAV_COPY[language]
    const name = seriesLabel ?? series
    const locale = getLanguageLocale(language)
    const hasAdjacent = Boolean(previous || next)

    return (
        <nav
            aria-label={copy.ariaLabel}
            lang={locale}
            className="mx-auto mt-10 w-full max-w-content px-4 sm:px-6 lg:px-8"
        >
            <div className="rounded-xl border border-outline bg-surface-container-low p-4">
                <p className="text-label-large text-on-surface-variant">
                    {copy.prefix}{' '}
                    <span className="font-medium text-on-surface">{name}</span>
                </p>
                {hasAdjacent ? (
                    <div className="mt-3 flex flex-wrap gap-3">
                        {previous ? (
                            <StandardLink
                                href={`/blog/${previous}`}
                                hrefLang={locale}
                                className="md-state-layer inline-flex items-center rounded-xl border border-outline px-3 py-2 text-label-large text-primary"
                            >
                                {copy.previous}
                            </StandardLink>
                        ) : null}
                        {next ? (
                            <StandardLink
                                href={`/blog/${next}`}
                                hrefLang={locale}
                                className="md-state-layer inline-flex items-center rounded-xl border border-outline px-3 py-2 text-label-large text-primary"
                            >
                                {copy.next}
                            </StandardLink>
                        ) : null}
                    </div>
                ) : null}
            </div>
        </nav>
    )
}
