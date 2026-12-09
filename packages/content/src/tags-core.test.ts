import assert from 'node:assert/strict'
import test from 'node:test'
import {
    TAG_GROUP_DEFINITIONS,
    getTagGroups,
    getTagSummary,
    normalizeTag,
    normalizeTags,
} from './tags-core.js'

test('normalizeTag trims, lower-cases and replaces separators', () => {
    assert.equal(normalizeTag('  Open   Source '), 'open-source')
    assert.equal(normalizeTag('DATA_STRUCTURES'), 'data-structures')
    assert.equal(normalizeTag('data__structures'), 'data-structures')
    assert.equal(normalizeTag('--edge--case--'), 'edge-case')
    assert.equal(normalizeTag('   '), '')
})

test('normalizeTag resolves historical spelling aliases', () => {
    assert.equal(normalizeTag('menthorship'), 'mentorship')
    assert.equal(normalizeTag('menthorsip'), 'mentorship')
    assert.equal(normalizeTag('ossummit'), 'oss-summit')
    assert.equal(normalizeTag('open_source'), 'open-source')
})

test('normalizeTags de-duplicates after normalization and drops empties', () => {
    assert.deepEqual(
        normalizeTags([
            'menthorship',
            'Outreachy',
            'mentorship',
            ' open-source ',
            '',
            '   ',
        ]),
        ['mentorship', 'outreachy', 'open-source']
    )
})

test('normalizeTags treats undefined as an empty list', () => {
    assert.deepEqual(normalizeTags(undefined), [])
})

test('getTagSummary counts normalized tags, sorted by count then name', () => {
    const summary = getTagSummary([
        { tags: ['menthorship', 'outreachy'] },
        { tags: ['mentorship', 'golang'] },
        { tags: ['menthorsip', 'outreachy'] },
        { tags: ['outreachy', 'golang'] },
        { tags: ['algorithm'] },
        { tags: ['zeta'] },
    ])

    assert.deepEqual(summary, [
        { name: 'mentorship', count: 3 },
        { name: 'outreachy', count: 3 },
        { name: 'golang', count: 2 },
        { name: 'algorithm', count: 1 },
        { name: 'zeta', count: 1 },
    ])
})

test('getTagGroups emits predefined groups in definition order', () => {
    const groups = getTagGroups([
        { name: 'golang', count: 4 },
        { name: 'algorithm', count: 3 },
        { name: 'outreachy', count: 2 },
        { name: 'life', count: 1 },
        { name: 'brand-new-tag', count: 1 },
    ])

    assert.deepEqual(
        groups.map((group) => group.id),
        ['open-source', 'engineering', 'algorithms', 'career', 'other']
    )
    assert.deepEqual(
        groups.map((group) => ({
            id: group.id,
            label: group.label,
            tags: group.tags.map((tag) => tag.name),
        })),
        [
            {
                id: 'open-source',
                label: 'Open Source & Community',
                tags: ['outreachy'],
            },
            {
                id: 'engineering',
                label: 'Engineering & Tooling',
                tags: ['golang'],
            },
            {
                id: 'algorithms',
                label: 'Algorithms & Data',
                tags: ['algorithm'],
            },
            {
                id: 'career',
                label: 'Career & Life',
                tags: ['life'],
            },
            {
                id: 'other',
                label: 'Other',
                tags: ['brand-new-tag'],
            },
        ]
    )
})

test('getTagGroups omits groups without matching tags', () => {
    const groups = getTagGroups([{ name: 'golang', count: 1 }])

    assert.deepEqual(
        groups.map((group) => group.id),
        ['engineering']
    )
})

test('alias tags normalize into their predefined groups', () => {
    const summary = getTagSummary([
        { tags: ['menthorship', 'ossummit'] },
        { tags: ['mentorship', 'open_source'] },
    ])

    const groups = getTagGroups(summary)
    const groupOf = (tag: string) =>
        groups.find((group) => group.tags.some((item) => item.name === tag))?.id

    assert.equal(groupOf('mentorship'), 'open-source')
    assert.equal(groupOf('oss-summit'), 'events')
    assert.equal(groupOf('open-source'), 'open-source')
    assert.deepEqual(
        groups.find((group) => group.id === 'open-source')?.tags,
        [
            { name: 'mentorship', count: 2 },
            { name: 'open-source', count: 1 },
        ]
    )
})

test('TAG_GROUP_DEFINITIONS holds the five taxonomy groups', () => {
    assert.deepEqual(
        TAG_GROUP_DEFINITIONS.map((definition) => definition.id),
        ['open-source', 'engineering', 'algorithms', 'career', 'events']
    )
})
