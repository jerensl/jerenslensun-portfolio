import assert from 'node:assert/strict'
import test from 'node:test'
import { blogFrontmatterKeys, blogFrontmatterSchema } from './schema.js'

const minimal = { title: 't', date: '2024-01-01', isPublished: true }

test('parses minimal frontmatter with new fields absent', () => {
    const result = blogFrontmatterSchema.safeParse(minimal)

    assert.equal(result.success, true)
    assert.equal(result.data?.series, undefined)
    assert.equal(result.data?.series_order, undefined)
    assert.equal(result.data?.translation_standalone, undefined)
    assert.equal(result.data?.translation_pending, undefined)
})

test('parses the four new optional fields', () => {
    const result = blogFrontmatterSchema.safeParse({
        ...minimal,
        series: 'go',
        series_order: 2,
        translation_standalone: true,
        translation_pending: true,
    })

    assert.equal(result.success, true)
    assert.equal(result.data?.series, 'go')
    assert.equal(result.data?.series_order, 2)
    assert.equal(result.data?.translation_standalone, true)
    assert.equal(result.data?.translation_pending, true)
})

test('rejects non-positive series_order values', () => {
    assert.equal(
        blogFrontmatterSchema.safeParse({ ...minimal, series_order: 0 }).success,
        false,
    )
    assert.equal(
        blogFrontmatterSchema.safeParse({ ...minimal, series_order: -1 }).success,
        false,
    )
})

test('rejects non-integer series_order values', () => {
    assert.equal(
        blogFrontmatterSchema.safeParse({ ...minimal, series_order: 1.5 }).success,
        false,
    )
})

test('registers the four new keys in blogFrontmatterKeys', () => {
    assert.equal(blogFrontmatterKeys.has('series'), true)
    assert.equal(blogFrontmatterKeys.has('series_order'), true)
    assert.equal(blogFrontmatterKeys.has('translation_standalone'), true)
    assert.equal(blogFrontmatterKeys.has('translation_pending'), true)
})
