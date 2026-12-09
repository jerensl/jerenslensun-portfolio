import assert from 'node:assert/strict'
import test from 'node:test'
import {
    validateSeriesCatalog,
    validateSeriesMembership,
    type SeriesIntegrityPost,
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
