import assert from 'node:assert/strict'
import test from 'node:test'
import {
    checkReciprocity,
    counterpartSlug,
    detectLanguage,
    resolveTranslation,
    stripLanguagePrefix,
} from './links.js'

test('detects language from the filename prefix', () => {
    assert.equal(detectLanguage('en-foo'), 'en')
    assert.equal(detectLanguage('id-foo'), 'id')
    assert.equal(detectLanguage('foo'), 'en')
})

test('strips the language prefix', () => {
    assert.equal(stripLanguagePrefix('en-foo'), 'foo')
    assert.equal(stripLanguagePrefix('id-foo'), 'foo')
    assert.equal(stripLanguagePrefix('foo'), 'foo')
})

test('builds the counterpart slug', () => {
    assert.equal(counterpartSlug('en-foo'), 'id-foo')
    assert.equal(counterpartSlug('id-foo'), 'en-foo')
})

test('derives translation when the counterpart exists', () => {
    const result = resolveTranslation('en-foo', undefined, {
        available: new Set(['en-foo', 'id-foo']),
    })

    assert.equal(result.target, 'id-foo')
    assert.equal(result.error, undefined)
})

test('skips translation when the counterpart is missing', () => {
    const result = resolveTranslation('en-foo', undefined, {
        available: new Set(['en-foo']),
    })

    assert.equal(result.target, undefined)
})

test('rejects explicit translations that do not exist', () => {
    const result = resolveTranslation('en-foo', 'id-missing', {
        available: new Set(['en-foo']),
    })

    assert.match(result.error ?? '', /does not exist/)
})

test('rejects explicit translations in the same language', () => {
    const result = resolveTranslation('en-foo', 'en-bar', {
        available: new Set(['en-foo', 'en-bar']),
    })

    assert.match(result.error ?? '', /same language/)
})

test('suppresses the convention link when the post is standalone', () => {
    const result = resolveTranslation('en-foo', undefined, {
        available: new Set(['en-foo', 'id-foo']),
        standalone: new Set(['en-foo']),
    })

    assert.equal(result.target, undefined)
    assert.equal(result.standalone, true)
})

test('suppresses the convention link when the counterpart is standalone', () => {
    const result = resolveTranslation('en-foo', undefined, {
        available: new Set(['en-foo', 'id-foo']),
        standalone: new Set(['id-foo']),
    })

    assert.equal(result.target, undefined)
    assert.equal(result.standalone, true)
})

test('lets an explicit link win on a standalone post', () => {
    const result = resolveTranslation('en-foo', 'id-bar', {
        available: new Set(['en-foo', 'id-bar']),
        standalone: new Set(['en-foo', 'id-bar']),
    })

    assert.equal(result.target, 'id-bar')
    assert.equal(result.error, undefined)
})

test('ignores a blank explicit declaration and falls back to the convention', () => {
    const result = resolveTranslation('en-foo', '   ', {
        available: new Set(['en-foo', 'id-foo']),
    })

    assert.equal(result.target, 'id-foo')
})

test('detects one-way translation links', () => {
    assert.match(
        checkReciprocity('en-foo', 'id-foo', { derived: 'en-bar' }) ?? '',
        /instead/
    )
    assert.equal(
        checkReciprocity('en-foo', 'id-foo', { derived: 'en-foo' }),
        undefined
    )
    assert.equal(
        checkReciprocity('en-foo', 'id-foo', {
            explicit: 'en-foo',
            derived: 'en-foo',
        }),
        undefined
    )
})

test('allows a one-way link to a standalone counterpart', () => {
    assert.equal(
        checkReciprocity('en-foo', 'id-foo', { standalone: true }),
        undefined
    )
})
