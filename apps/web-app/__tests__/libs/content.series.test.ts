import {
    resolveContentEnrichment,
    type ContentEnrichmentInput,
} from '../../src/libs/content'
import type { SeriesRegistryEntry } from '@jerensl/content/series'

jest.mock('mdx-bundler', () => ({ bundleMDX: jest.fn() }))
jest.mock('@jerensl/content-data', () => ({
    contentDir: '/tmp/jerensl-content-data',
}))
jest.mock('remark-math', () => jest.fn())
jest.mock('remark-gfm', () => jest.fn())
jest.mock('rehype-katex', () => jest.fn())
jest.mock('unist-util-visit', () => jest.fn())
jest.mock('hast-util-to-string', () => jest.fn())
jest.mock('refractor', () => jest.fn())
jest.mock('hast-util-to-html', () => jest.fn())
jest.mock('unified', () => jest.fn())
jest.mock('rehype-parse', () => jest.fn())

const registry: SeriesRegistryEntry[] = [
    { id: 'outreachy', name: { en: 'Outreachy', id: 'Outreachy' } },
    { id: 'algorithms', name: { en: 'Algorithms', id: 'Algoritma' } },
    { id: 'go', name: { en: 'Go', id: 'Go' } },
]

function makePost(
    overrides: Partial<ContentEnrichmentInput> & { slug: string }
): ContentEnrichmentInput {
    return { isPublished: true, ...overrides }
}

function bySlug(
    posts: ContentEnrichmentInput[],
    slug: string
): ContentEnrichmentInput {
    const found = posts.find((post) => post.slug === slug)

    if (!found) {
        throw new Error(`missing fixture post ${slug}`)
    }

    return found
}

describe('resolveContentEnrichment series', () => {
    it('resolves the localized label for each post language', () => {
        const posts = [
            makePost({
                slug: 'en-algo-1',
                language: 'en',
                series: 'algorithms',
                seriesOrder: 1,
            }),
            makePost({
                slug: 'id-algo-1',
                language: 'id',
                series: 'algorithms',
                seriesOrder: 1,
            }),
        ]

        expect(
            resolveContentEnrichment(posts[0], posts, registry).seriesLabel
        ).toBe('Algorithms')
        expect(
            resolveContentEnrichment(posts[1], posts, registry).seriesLabel
        ).toBe('Algoritma')
    })

    it('orders siblings by series_order and breaks ties by slug', () => {
        const posts = [
            makePost({
                slug: 'en-part-3',
                language: 'en',
                series: 'outreachy',
                seriesOrder: 3,
            }),
            makePost({
                slug: 'en-part-1',
                language: 'en',
                series: 'outreachy',
                seriesOrder: 1,
            }),
            makePost({
                slug: 'en-part-2',
                language: 'en',
                series: 'outreachy',
                seriesOrder: 2,
            }),
        ]

        const middle = resolveContentEnrichment(
            bySlug(posts, 'en-part-2'),
            posts,
            registry
        )

        expect(middle.seriesPrevious).toBe('en-part-1')
        expect(middle.seriesNext).toBe('en-part-3')
    })

    it('sorts members without an order after ordered members', () => {
        const posts = [
            makePost({
                slug: 'en-loose',
                language: 'en',
                series: 'outreachy',
                date: '2024-01-01',
            }),
            makePost({
                slug: 'en-first',
                language: 'en',
                series: 'outreachy',
                seriesOrder: 1,
            }),
        ]

        const first = resolveContentEnrichment(
            bySlug(posts, 'en-first'),
            posts,
            registry
        )

        expect(first.seriesNext).toBe('en-loose')
        expect(first.seriesPrevious).toBeUndefined()
    })

    it('omits previous on the first member and next on the last', () => {
        const posts = [
            makePost({
                slug: 'en-part-1',
                language: 'en',
                series: 'outreachy',
                seriesOrder: 1,
            }),
            makePost({
                slug: 'en-part-2',
                language: 'en',
                series: 'outreachy',
                seriesOrder: 2,
            }),
        ]

        const first = resolveContentEnrichment(
            bySlug(posts, 'en-part-1'),
            posts,
            registry
        )
        const last = resolveContentEnrichment(
            bySlug(posts, 'en-part-2'),
            posts,
            registry
        )

        expect(first.seriesPrevious).toBeUndefined()
        expect(first.seriesNext).toBe('en-part-2')
        expect(last.seriesNext).toBeUndefined()
        expect(last.seriesPrevious).toBe('en-part-1')
    })

    it('shows the label with no links for a single-member series', () => {
        const posts = [
            makePost({
                slug: 'en-only',
                language: 'en',
                series: 'go',
                seriesOrder: 1,
            }),
        ]

        const enrichment = resolveContentEnrichment(posts[0], posts, registry)

        expect(enrichment.seriesLabel).toBe('Go')
        expect(enrichment.seriesPrevious).toBeUndefined()
        expect(enrichment.seriesNext).toBeUndefined()
    })

    it('adds no series fields when the post has no series', () => {
        const posts = [
            makePost({ slug: 'en-notes', language: 'en' }),
            makePost({
                slug: 'en-go-1',
                language: 'en',
                series: 'go',
                seriesOrder: 1,
            }),
        ]

        const withoutSeries = resolveContentEnrichment(
            bySlug(posts, 'en-notes'),
            posts,
            registry
        )
        const member = resolveContentEnrichment(
            bySlug(posts, 'en-go-1'),
            posts,
            registry
        )

        expect(withoutSeries).toEqual({})
        expect(member.seriesLabel).toBe('Go')
    })

    it('suppresses navigation for a declared but unknown series', () => {
        const posts = [
            makePost({
                slug: 'en-ghost',
                language: 'en',
                series: 'ghost',
                seriesOrder: 1,
            }),
        ]

        expect(resolveContentEnrichment(posts[0], posts, registry)).toEqual({})
    })

    it('emits no order for a post that has no series', () => {
        const posts = [
            makePost({ slug: 'en-order-only', language: 'en', seriesOrder: 2 }),
        ]

        expect(resolveContentEnrichment(posts[0], posts, registry)).toEqual({})
    })

    it('skips unpublished siblings when linking adjacent posts', () => {
        const posts = [
            makePost({
                slug: 'en-part-1',
                language: 'en',
                series: 'outreachy',
                seriesOrder: 1,
            }),
            makePost({
                slug: 'en-part-2',
                language: 'en',
                series: 'outreachy',
                seriesOrder: 2,
                isPublished: false,
            }),
            makePost({
                slug: 'en-part-3',
                language: 'en',
                series: 'outreachy',
                seriesOrder: 3,
            }),
        ]

        const first = resolveContentEnrichment(
            bySlug(posts, 'en-part-1'),
            posts,
            registry
        )

        expect(first.seriesNext).toBe('en-part-3')
        expect(first.seriesPrevious).toBeUndefined()
    })
})

describe('resolveContentEnrichment effective translation', () => {
    it('prefers an explicit translation over the filename convention', () => {
        const posts = [
            makePost({
                slug: 'en-topic',
                language: 'en',
                translation: 'id-alternate',
            }),
            makePost({ slug: 'id-topic', language: 'id' }),
            makePost({ slug: 'id-alternate', language: 'id' }),
        ]

        const enrichment = resolveContentEnrichment(
            bySlug(posts, 'en-topic'),
            posts,
            registry
        )

        expect(enrichment.effectiveTranslation).toBe('id-alternate')
    })

    it('still resolves a convention-only pairing', () => {
        const posts = [
            makePost({ slug: 'en-convention', language: 'en' }),
            makePost({ slug: 'id-convention', language: 'id' }),
        ]

        const enrichment = resolveContentEnrichment(
            bySlug(posts, 'en-convention'),
            posts,
            registry
        )

        expect(enrichment.effectiveTranslation).toBe('id-convention')
    })

    it('leaves the counterpart unset when no pairing exists', () => {
        const posts = [makePost({ slug: 'en-alone-convention', language: 'en' })]

        const enrichment = resolveContentEnrichment(
            posts[0],
            posts,
            registry
        )

        expect(enrichment.effectiveTranslation).toBeUndefined()
    })

    it('suppresses a convention pairing when the post is standalone', () => {
        const posts = [
            makePost({
                slug: 'en-solo',
                language: 'en',
                translationStandalone: true,
            }),
            makePost({ slug: 'id-solo', language: 'id' }),
        ]

        const enrichment = resolveContentEnrichment(
            bySlug(posts, 'en-solo'),
            posts,
            registry
        )

        expect(enrichment.effectiveTranslation).toBeUndefined()
    })

    it('suppresses a convention pairing when the counterpart is standalone', () => {
        const posts = [
            makePost({ slug: 'en-solo-peer', language: 'en' }),
            makePost({
                slug: 'id-solo-peer',
                language: 'id',
                translationStandalone: true,
            }),
        ]

        const enrichment = resolveContentEnrichment(
            bySlug(posts, 'en-solo-peer'),
            posts,
            registry
        )

        expect(enrichment.effectiveTranslation).toBeUndefined()
    })

    it('links a normal pair (positive control)', () => {
        const posts = [
            makePost({ slug: 'en-normal', language: 'en' }),
            makePost({ slug: 'id-normal', language: 'id' }),
        ]

        const enrichment = resolveContentEnrichment(
            bySlug(posts, 'en-normal'),
            posts,
            registry
        )

        expect(enrichment.effectiveTranslation).toBe('id-normal')
    })

    it('excludes an unpublished counterpart from the effective link', () => {
        const posts = [
            makePost({ slug: 'en-draft-pair', language: 'en' }),
            makePost({
                slug: 'id-draft-pair',
                language: 'id',
                isPublished: false,
            }),
        ]

        const enrichment = resolveContentEnrichment(
            bySlug(posts, 'en-draft-pair'),
            posts,
            registry
        )

        expect(enrichment.effectiveTranslation).toBeUndefined()
    })

    it('excludes an explicit translation that points at an unpublished post', () => {
        const posts = [
            makePost({
                slug: 'en-explicit-draft',
                language: 'en',
                translation: 'id-hidden',
            }),
            makePost({
                slug: 'id-hidden',
                language: 'id',
                isPublished: false,
            }),
        ]

        const enrichment = resolveContentEnrichment(
            bySlug(posts, 'en-explicit-draft'),
            posts,
            registry
        )

        expect(enrichment.effectiveTranslation).toBeUndefined()
    })
})
