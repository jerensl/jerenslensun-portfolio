import { readFile } from 'node:fs/promises'
import path from 'node:path'
import {
    validateSeriesCatalog,
    validateSeriesMembership,
    type SeriesIntegrityPost,
} from '../check.js'
import { detectLanguage, type BlogLanguage } from '../links.js'
import { getPaths } from '../paths.js'
import { listPosts } from '../posts.js'
import { seriesLabel, type SeriesRegistryEntry } from '../series-core.js'
import type { PostFile } from '../types.js'

export interface SeriesListingEntry {
    id: string
    name: { en: string; id: string }
    counts: { en: number; id: number }
}

export interface SeriesReport {
    series: SeriesListingEntry[]
    errors: string[]
    warnings: string[]
}

/**
 * Lists every defined series in registry order with its localized names and
 * per-language member counts, and surfaces the existing catalog and membership
 * validation problems. Counts include unpublished posts, matching the
 * membership validator that produces the "no members" warnings.
 */
export async function listSeries(): Promise<SeriesReport> {
    const [registry, posts] = await Promise.all([
        readSeriesRegistry(),
        listPosts('blog'),
    ])
    const integrityPosts = posts.map(toSeriesIntegrityPost)
    const catalog = validateSeriesCatalog(registry)
    const membership = validateSeriesMembership(integrityPosts, registry)
    const counts = new Map<string, { en: number; id: number }>()

    for (const entry of registry) {
        counts.set(entry.id, { en: 0, id: 0 })
    }

    for (const post of integrityPosts) {
        if (post.series === undefined) {
            continue
        }

        const perLanguage = counts.get(post.series)

        if (perLanguage) {
            perLanguage[post.language] += 1
        }
    }

    const label = (
        entry: SeriesRegistryEntry,
        language: BlogLanguage
    ): string => {
        const value = seriesLabel(registry, entry.id, language)

        return value && value.trim() ? value : entry.id
    }

    const series = registry.map((entry) => ({
        id: entry.id,
        name: {
            en: label(entry, 'en'),
            id: label(entry, 'id'),
        },
        counts: counts.get(entry.id) ?? { en: 0, id: 0 },
    }))

    return {
        series,
        errors: [...catalog.errors, ...membership.errors],
        warnings: [...catalog.warnings, ...membership.warnings],
    }
}

/** Human-readable rendering of a report. Pure: takes no fs access. */
export function formatSeriesReport(report: SeriesReport): string {
    const lines = ['Series:']

    if (report.series.length === 0) {
        lines.push('  (none)')
    }

    for (const entry of report.series) {
        lines.push(
            `  ${entry.id} (${entry.name.en} / ${entry.name.id}) en: ${entry.counts.en}, id: ${entry.counts.id}`
        )
    }

    if (report.errors.length > 0) {
        lines.push('', 'Errors:')

        for (const error of report.errors) {
            lines.push(`  ${error}`)
        }
    }

    if (report.warnings.length > 0) {
        lines.push('', 'Warnings:')

        for (const warning of report.warnings) {
            lines.push(`  ${warning}`)
        }
    }

    return lines.join('\n')
}

async function readSeriesRegistry(): Promise<SeriesRegistryEntry[]> {
    const file = path.join(getPaths().contents, 'series.json')
    const raw = await readFile(file, 'utf8')

    return JSON.parse(raw) as SeriesRegistryEntry[]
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
