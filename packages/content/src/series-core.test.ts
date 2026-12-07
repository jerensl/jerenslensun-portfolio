import assert from 'node:assert/strict'
import test from 'node:test'
import {
    resolveSeries,
    seriesLabel,
    seriesMembers,
    type SeriesPost,
    type SeriesRegistryEntry,
} from './series-core.js'

const registry: SeriesRegistryEntry[] = [
    { id: 'outreachy', name: { en: 'Outreachy', id: 'Outreachy' } },
    { id: 'algorithms', name: { en: 'Algorithms', id: 'Algoritma' } },
    { id: 'go', name: { en: 'Go', id: 'Go' } },
]

const posts: SeriesPost[] = [
    { slug: 'en-part-2', language: 'en', series: 'outreachy', series_order: 2 },
    { slug: 'en-part-1', language: 'en', series: 'outreachy', series_order: 1 },
    { slug: 'en-part-3', language: 'en', series: 'outreachy', series_order: 3 },
    { slug: 'id-part-1', language: 'id', series: 'outreachy', series_order: 1 },
    { slug: 'id-part-2', language: 'id', series: 'outreachy', series_order: 2 },
    { slug: 'en-standalone', language: 'en' },
]

function bySlug(slug: string): SeriesPost {
    const found = posts.find((post) => post.slug === slug)

    assert.ok(found, `missing fixture post ${slug}`)

    return found
}

test('resolves the localized label and ordered siblings', () => {
    const info = resolveSeries(bySlug('en-part-1'), registry, posts)

    assert.ok(info)
    assert.equal(info.id, 'outreachy')
    assert.equal(info.name, 'Outreachy')
    assert.equal(info.language, 'en')
    assert.deepEqual(
        info.siblings.map((sibling) => sibling.slug),
        ['en-part-1', 'en-part-2', 'en-part-3']
    )
})

test('localizes the series label by post language', () => {
    const localized: SeriesPost[] = [
        { slug: 'id-algo', language: 'id', series: 'algorithms', series_order: 1 },
    ]

    const info = resolveSeries(localized[0], registry, localized)

    assert.ok(info)
    assert.equal(info.name, 'Algoritma')
    assert.equal(seriesLabel(registry, 'algorithms', 'en'), 'Algorithms')
})

test('resolves prev/next adjacency, with null at the boundaries', () => {
    const first = resolveSeries(bySlug('en-part-1'), registry, posts)
    const middle = resolveSeries(bySlug('en-part-2'), registry, posts)
    const last = resolveSeries(bySlug('en-part-3'), registry, posts)

    assert.ok(first && middle && last)
    assert.equal(first.prev, null)
    assert.equal(first.next?.slug, 'en-part-2')
    assert.equal(middle.prev?.slug, 'en-part-1')
    assert.equal(middle.next?.slug, 'en-part-3')
    assert.equal(last.prev?.slug, 'en-part-2')
    assert.equal(last.next, null)
})

test('returns null when the post has no series', () => {
    assert.equal(resolveSeries(bySlug('en-standalone'), registry, posts), null)
})

test('does not mix cross-language siblings', () => {
    const info = resolveSeries(bySlug('en-part-2'), registry, posts)

    assert.ok(info)
    assert.ok(info.siblings.every((sibling) => sibling.slug.startsWith('en-')))
    assert.equal(info.next?.slug, 'en-part-3')
    assert.equal(info.prev?.slug, 'en-part-1')
})

test('orders members by series_order and breaks ties by slug', () => {
    const tied: SeriesPost[] = [
        { slug: 'en-b', language: 'en', series: 'go', series_order: 1 },
        { slug: 'en-a', language: 'en', series: 'go', series_order: 1 },
        { slug: 'en-c', language: 'en', series: 'go', series_order: 2 },
    ]

    const members = seriesMembers('go', 'en', tied, registry)

    assert.deepEqual(
        members.map((member) => member.slug),
        ['en-a', 'en-b', 'en-c']
    )
})

test('sorts unordered members after ordered ones', () => {
    const mixed: SeriesPost[] = [
        { slug: 'en-loose', language: 'en', series: 'go', date: '2024-01-01' },
        { slug: 'en-first', language: 'en', series: 'go', series_order: 1 },
    ]

    const members = seriesMembers('go', 'en', mixed, registry)

    assert.deepEqual(
        members.map((member) => member.slug),
        ['en-first', 'en-loose']
    )
})

test('excludes unpublished siblings from navigation', () => {
    const withDraft: SeriesPost[] = [
        { slug: 'en-one', language: 'en', series: 'go', series_order: 1 },
        { slug: 'en-two', language: 'en', series: 'go', series_order: 2, isPublished: false },
    ]

    const info = resolveSeries(withDraft[0], registry, withDraft)

    assert.ok(info)
    assert.deepEqual(
        info.siblings.map((sibling) => sibling.slug),
        ['en-one']
    )
    assert.equal(info.next, null)
})
