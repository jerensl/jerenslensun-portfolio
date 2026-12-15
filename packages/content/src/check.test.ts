import assert from 'node:assert/strict'
import test from 'node:test'
import {
    resolveTranslationLinks,
    validateSeriesCatalog,
    validateSeriesMembership,
    validateTranslationPairs,
    type SeriesIntegrityPost,
    type TranslationPost,
} from './check.js'
import type { SeriesRegistryEntry } from './series-core.js'

const goSeries: SeriesRegistryEntry = {
    id: 'go',
    name: { en: 'Go', id: 'Go' },
}

test('validateSeriesCatalog reports a missing English display name', () => {
    const result = validateSeriesCatalog([
        { id: 'broken', name: { en: '   ', id: 'Rusak' } },
    ])

    assert.equal(result.errors.length, 1)
    assert.match(
        result.errors[0],
        /series "broken" is missing its English display name/
    )
    assert.equal(result.warnings.length, 0)
})

test('validateSeriesCatalog reports a missing Indonesian display name', () => {
    const result = validateSeriesCatalog([
        { id: 'broken', name: { en: 'Broken', id: '' } },
    ])

    assert.equal(result.errors.length, 1)
    assert.match(
        result.errors[0],
        /series "broken" is missing its Indonesian display name/
    )
    assert.equal(result.warnings.length, 0)
})

test('validateSeriesCatalog warns on duplicate English names', () => {
    const result = validateSeriesCatalog([
        { id: 'zeta', name: { en: 'Algorithms', id: 'Algoritma' } },
        { id: 'alpha', name: { en: ' algorithms ', id: 'Algoritma Dua' } },
    ])

    assert.equal(result.errors.length, 0)
    assert.equal(result.warnings.length, 1)
    assert.match(
        result.warnings[0],
        /series "alpha" and "zeta" share the English display name "Algorithms"/
    )
})

test('validateSeriesCatalog warns on duplicate Indonesian names', () => {
    const result = validateSeriesCatalog([
        goSeries,
        { id: 'golang', name: { en: 'Golang', id: 'go' } },
    ])

    assert.equal(result.errors.length, 0)
    assert.equal(result.warnings.length, 1)
    assert.match(
        result.warnings[0],
        /series "go" and "golang" share the Indonesian display name "Go"/
    )
})

test('validateSeriesCatalog reports nothing for a clean catalog', () => {
    const result = validateSeriesCatalog([
        { id: 'outreachy', name: { en: 'Outreachy', id: 'Outreachy' } },
        { id: 'algorithms', name: { en: 'Algorithms', id: 'Algoritma' } },
    ])

    assert.deepEqual(result, { errors: [], warnings: [] })
})

test('validateSeriesMembership rejects an order declared without a series', () => {
    const result = validateSeriesMembership(
        [{ slug: 'en-orphan-order', language: 'en', series_order: 2 }],
        []
    )

    assert.equal(result.errors.length, 1)
    assert.match(
        result.errors[0],
        /post "en-orphan-order" declares series_order 2 without a series/
    )
    assert.equal(result.warnings.length, 0)
})

test('validateSeriesMembership rejects an undefined series identifier', () => {
    const result = validateSeriesMembership(
        [{ slug: 'en-ghost', language: 'en', series: 'ghost', series_order: 1 }],
        []
    )

    assert.equal(result.errors.length, 1)
    assert.match(
        result.errors[0],
        /post "en-ghost" references undefined series "ghost"/
    )
    assert.equal(result.warnings.length, 0)
})

test('validateSeriesMembership rejects duplicate orders in the same series and language', () => {
    const result = validateSeriesMembership(
        [
            { slug: 'en-second', language: 'en', series: 'go', series_order: 1 },
            { slug: 'en-first', language: 'en', series: 'go', series_order: 1 },
        ],
        [goSeries]
    )

    assert.equal(result.errors.length, 1)
    assert.match(
        result.errors[0],
        /posts "en-first" and "en-second" both declare order 1 in series "go" \(English\)/
    )
    assert.equal(result.warnings.length, 1)
    assert.match(
        result.warnings[0],
        /series "go" has no Indonesian members/
    )
})

test('validateSeriesMembership allows the same order across languages', () => {
    const posts: SeriesIntegrityPost[] = [
        { slug: 'en-one', language: 'en', series: 'go', series_order: 1 },
        { slug: 'id-one', language: 'id', series: 'go', series_order: 1 },
    ]

    const result = validateSeriesMembership(posts, [goSeries])

    assert.deepEqual(result, { errors: [], warnings: [] })
})

test('validateSeriesMembership allows the same order across different series', () => {
    const registry: SeriesRegistryEntry[] = [
        goSeries,
        { id: 'algorithms', name: { en: 'Algorithms', id: 'Algoritma' } },
    ]

    const result = validateSeriesMembership(
        [
            { slug: 'en-go', language: 'en', series: 'go', series_order: 1 },
            {
                slug: 'en-algorithms',
                language: 'en',
                series: 'algorithms',
                series_order: 1,
            },
        ],
        registry
    )

    assert.equal(result.errors.length, 0)
    assert.equal(result.warnings.length, 2)
})

test('validateSeriesMembership warns when a series has no members in one language', () => {
    const result = validateSeriesMembership(
        [{ slug: 'en-one', language: 'en', series: 'go', series_order: 1 }],
        [goSeries]
    )

    assert.equal(result.errors.length, 0)
    assert.equal(result.warnings.length, 1)
    assert.match(
        result.warnings[0],
        /series "go" has no Indonesian members/
    )
})

test('validateSeriesMembership warns once per language for a series with no members', () => {
    const result = validateSeriesMembership([], [goSeries])

    assert.equal(result.errors.length, 0)
    assert.equal(result.warnings.length, 2)
    assert.match(result.warnings[0], /series "go" has no English members/)
    assert.match(result.warnings[1], /series "go" has no Indonesian members/)
})

test('validateSeriesMembership reports nothing for clean membership', () => {
    const posts: SeriesIntegrityPost[] = [
        { slug: 'en-one', language: 'en', series: 'go', series_order: 1 },
        { slug: 'id-one', language: 'id', series: 'go', series_order: 1 },
    ]

    const result = validateSeriesMembership(posts, [goSeries])

    assert.deepEqual(result, { errors: [], warnings: [] })
})

function translationPost(
    overrides: Partial<TranslationPost> & { slug: string }
): TranslationPost {
    return {
        slug: overrides.slug,
        language:
            overrides.language ??
            (overrides.slug.startsWith('id-') ? 'id' : 'en'),
        isPublished: overrides.isPublished ?? true,
        tags: overrides.tags ?? [],
        cover: overrides.cover,
        date: overrides.date,
        description: overrides.description,
        series: overrides.series,
        series_order: overrides.series_order,
        translation_pending: overrides.translation_pending,
        translation_standalone: overrides.translation_standalone,
        title: overrides.title,
        body: overrides.body,
    }
}

function reciprocalLinks(left: string, right: string): Map<string, string> {
    return new Map([
        [left, right],
        [right, left],
    ])
}

test('validateTranslationPairs warns when the translation cover drifts', () => {
    const result = validateTranslationPairs(
        [
            translationPost({ slug: 'en-cover', cover: 'cover-a.webp' }),
            translationPost({ slug: 'id-cover', cover: 'cover-b.webp' }),
        ],
        reciprocalLinks('en-cover', 'id-cover')
    )

    assert.equal(result.warnings.length, 1)
    assert.match(
        result.warnings[0],
        /blog\/en-cover: translation parity: cover differs \("cover-a.webp" vs "cover-b.webp"\)/
    )
})

test('validateTranslationPairs ignores tag alias, case and order differences', () => {
    // normalizeTags maps `menthorship` -> `mentorship` and lower-cases tags, so
    // this pair is canonically identical even though the frontmatter differs.
    const result = validateTranslationPairs(
        [
            translationPost({
                slug: 'en-tags',
                tags: ['menthorship', 'Golang'],
            }),
            translationPost({
                slug: 'id-tags',
                tags: ['golang', 'mentorship'],
            }),
        ],
        reciprocalLinks('en-tags', 'id-tags')
    )

    assert.deepEqual(result, { warnings: [] })
})

test('validateTranslationPairs reports tag drift as a parity warning', () => {
    const result = validateTranslationPairs(
        [
            translationPost({
                slug: 'en-tags',
                cover: 'cover.webp',
                tags: ['algorithm'],
                date: '2026-01-02T10:00:00Z',
                series: 'go',
                series_order: 1,
                description: 'A post',
            }),
            translationPost({
                slug: 'id-tags',
                cover: 'cover.webp',
                tags: ['algoritma'],
                date: '2026-01-02T21:00:00Z',
                series: 'go',
                series_order: 1,
                description: 'A post',
            }),
        ],
        reciprocalLinks('en-tags', 'id-tags')
    )

    assert.equal(result.warnings.length, 1)
    assert.match(
        result.warnings[0],
        /translation parity: tags differ \(\[algorithm\] vs \[algoritma\]\)/
    )
})

test('validateTranslationPairs compares dates by calendar day', () => {
    const sameDay = validateTranslationPairs(
        [
            translationPost({
                slug: 'en-date',
                date: '2026-01-02T08:00:00Z',
            }),
            translationPost({
                slug: 'id-date',
                date: '2026-01-02T23:30:00Z',
            }),
        ],
        reciprocalLinks('en-date', 'id-date')
    )

    assert.deepEqual(sameDay, { warnings: [] })

    const drifted = validateTranslationPairs(
        [
            translationPost({
                slug: 'en-date',
                date: '2026-01-02T23:59:00Z',
            }),
            translationPost({
                slug: 'id-date',
                date: '2026-01-03T00:00:00Z',
            }),
        ],
        reciprocalLinks('en-date', 'id-date')
    )

    assert.equal(drifted.warnings.length, 1)
    assert.match(
        drifted.warnings[0],
        /blog\/en-date: translation parity: date differs \("2026-01-02" vs "2026-01-03"\)/
    )
})

test('validateTranslationPairs warns when series membership drifts', () => {
    const result = validateTranslationPairs(
        [
            translationPost({ slug: 'en-series', series: 'go' }),
            translationPost({ slug: 'id-series', series: 'rust' }),
        ],
        reciprocalLinks('en-series', 'id-series')
    )

    assert.equal(result.warnings.length, 1)
    assert.match(
        result.warnings[0],
        /blog\/en-series: translation parity: series differs \("go" vs "rust"\)/
    )
})

test('validateTranslationPairs warns when series order drifts', () => {
    const result = validateTranslationPairs(
        [
            translationPost({
                slug: 'en-order',
                series: 'go',
                series_order: 1,
            }),
            translationPost({
                slug: 'id-order',
                series: 'go',
                series_order: 2,
            }),
        ],
        reciprocalLinks('en-order', 'id-order')
    )

    assert.equal(result.warnings.length, 1)
    assert.match(
        result.warnings[0],
        /blog\/en-order: translation parity: series_order differs \(1 vs 2\)/
    )
})

test('validateTranslationPairs warns when a description exists on only one side', () => {
    const result = validateTranslationPairs(
        [
            translationPost({ slug: 'en-desc', description: 'A real summary' }),
            translationPost({ slug: 'id-desc' }),
        ],
        reciprocalLinks('en-desc', 'id-desc')
    )

    assert.equal(result.warnings.length, 1)
    assert.match(
        result.warnings[0],
        /blog\/en-desc: translation parity: description is present on only one side/
    )
})

test('validateTranslationPairs treats empty descriptions as missing on both sides', () => {
    const result = validateTranslationPairs(
        [
            translationPost({ slug: 'en-desc', description: '   ' }),
            translationPost({ slug: 'id-desc', description: '' }),
        ],
        reciprocalLinks('en-desc', 'id-desc')
    )

    assert.deepEqual(result, { warnings: [] })
})

test('validateTranslationPairs skips parity when the counterpart is unpublished', () => {
    const result = validateTranslationPairs(
        [
            translationPost({ slug: 'en-draft', cover: 'cover-a.webp' }),
            translationPost({
                slug: 'id-draft',
                cover: 'cover-b.webp',
                isPublished: false,
            }),
        ],
        reciprocalLinks('en-draft', 'id-draft')
    )

    assert.equal(result.warnings.length, 1)
    assert.match(
        result.warnings[0],
        /blog\/en-draft: translation not yet available \(counterpart "id-draft" is unpublished\)/
    )
})

test('validateTranslationPairs reports a published post without a counterpart', () => {
    const result = validateTranslationPairs(
        [translationPost({ slug: 'en-solo' })],
        new Map()
    )

    assert.deepEqual(result, {
        warnings: ['blog/en-solo: translation not yet available'],
    })
})

test('validateTranslationPairs reports only translation-pending for a pending post', () => {
    const result = validateTranslationPairs(
        [
            translationPost({
                slug: 'en-pending',
                translation_pending: true,
                cover: 'cover-a.webp',
            }),
            translationPost({ slug: 'id-pending', cover: 'cover-b.webp' }),
        ],
        reciprocalLinks('en-pending', 'id-pending')
    )

    assert.equal(result.warnings.length, 1)
    assert.match(
        result.warnings[0],
        /blog\/en-pending: translation-pending \(placeholder body; publish the real translation when ready\)/
    )
})

test('resolveTranslationLinks never links a standalone pair and stays warning-free', () => {
    const links = resolveTranslationLinks([
        { slug: 'en-standalone', translation_standalone: true },
        { slug: 'id-standalone' },
    ])

    assert.equal(links.size, 0)

    // The convention counterpart exists only as an unpublished draft, so it is
    // not reported as not-yet-available and no parity check runs.
    const result = validateTranslationPairs(
        [
            translationPost({
                slug: 'en-standalone',
                translation_standalone: true,
                cover: 'cover-a.webp',
            }),
            translationPost({
                slug: 'id-standalone',
                isPublished: false,
                cover: 'cover-b.webp',
            }),
        ],
        links
    )

    assert.deepEqual(result, { warnings: [] })
})

test('validateTranslationPairs reports nothing for a clean reciprocal pair', () => {
    const links = resolveTranslationLinks([
        { slug: 'en-clean' },
        { slug: 'id-clean' },
    ])

    assert.equal(links.get('en-clean'), 'id-clean')
    assert.equal(links.get('id-clean'), 'en-clean')

    const result = validateTranslationPairs(
        [
            translationPost({
                slug: 'en-clean',
                cover: 'cover.webp',
                tags: ['golang'],
                date: '2026-01-02T10:00:00Z',
                series: 'go',
                series_order: 1,
                description: 'A post',
            }),
            translationPost({
                slug: 'id-clean',
                cover: 'cover.webp',
                tags: ['golang'],
                date: '2026-01-02T21:00:00Z',
                series: 'go',
                series_order: 1,
                description: 'Sebuah tulisan',
            }),
        ],
        links
    )

    assert.deepEqual(result, { warnings: [] })
})
