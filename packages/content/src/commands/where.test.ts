import assert from 'node:assert/strict'
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, test } from 'node:test'
import {
    describePost,
    editDistanceAtMostOne,
    suggestTag,
} from './where.js'

const originalRoot = process.env.CONTENT_REPO_ROOT
const registry = [
    { id: 'algorithms', name: { en: 'Algorithms', id: 'Algoritma' } },
    { id: 'go', name: { en: 'Go', id: 'Go' } },
]

let root = ''

beforeEach(async () => {
    root = await mkdtemp(path.join(tmpdir(), 'content-where-'))
    await mkdir(blogDir(), { recursive: true })
    process.env.CONTENT_REPO_ROOT = root
})

afterEach(async () => {
    if (originalRoot === undefined) {
        delete process.env.CONTENT_REPO_ROOT
    } else {
        process.env.CONTENT_REPO_ROOT = originalRoot
    }

    if (root) {
        await rm(root, { recursive: true, force: true })
        root = ''
    }
})

function contentsDir(): string {
    return path.join(root, 'packages', 'content-data', 'contents')
}

function blogDir(): string {
    return path.join(contentsDir(), 'blog')
}

async function writeRegistry(): Promise<void> {
    await writeFile(
        path.join(contentsDir(), 'series.json'),
        JSON.stringify(registry, null, 2),
        'utf8'
    )
}

async function writePost(slug: string, extra: string[] = []): Promise<void> {
    const lines = [
        `title: '${slug}'`,
        "date: '2026-01-02'",
        'isPublished: true',
        ...extra,
    ]

    await writeFile(
        path.join(blogDir(), `${slug}.mdx`),
        `---\n${lines.join('\n')}\n---\n\nBody\n`,
        'utf8'
    )
}

test('resolves a middle series member with localized name and neighbours', async () => {
    await writeRegistry()
    await writePost('id-algo-1', [
        'language: id',
        'series: algorithms',
        'series_order: 1',
    ])
    await writePost('id-algo-2', [
        'language: id',
        'series: algorithms',
        'series_order: 2',
    ])
    await writePost('id-algo-3', [
        'language: id',
        'series: algorithms',
        'series_order: 3',
    ])
    await writePost('en-algo-2', [
        'language: en',
        'series: algorithms',
        'series_order: 2',
    ])

    const result = await describePost('id-algo-2')

    assert.equal(result.language, 'id')
    assert.ok(result.series)
    assert.equal(result.series.id, 'algorithms')
    assert.equal(result.series.name, 'Algoritma')
    assert.equal(result.series.order, 2)
    assert.equal(result.series.position, 2)
    assert.equal(result.series.total, 3)
    assert.equal(result.series.prev, 'id-algo-1')
    assert.equal(result.series.next, 'id-algo-3')
})

test('returns a null series for a post outside any series', async () => {
    await writeRegistry()
    await writePost('en-solo', ["tags: ['go']"])

    const result = await describePost('en-solo')

    assert.equal(result.series, null)
})

test('flags an alias tag with the established usage count', async () => {
    await writeRegistry()
    await writePost('en-mentor-1', ["tags: ['mentorship']"])
    await writePost('en-mentor-2', ["tags: ['mentorship']"])
    await writePost('en-alias', ["tags: ['menthorship']"])

    const result = await describePost('en-alias')
    const [tag] = result.tags

    assert.equal(tag.tag, 'mentorship')
    assert.equal(tag.groupId, 'open-source')
    assert.equal(tag.group, 'Open Source & Community')
    assert.equal(tag.usage, 3)
    assert.deepEqual(tag.suggestion, {
        suggested: 'mentorship',
        reason: 'alias',
        usage: 3,
    })
})

test('flags a one-edit near-miss of a tag used by two or more posts', async () => {
    await writeRegistry()
    await writePost('en-golang-1', ["tags: ['golang']"])
    await writePost('en-golang-2', ["tags: ['golang']"])
    await writePost('en-near', ["tags: ['golangx']"])

    const result = await describePost('en-near')
    const [tag] = result.tags

    assert.equal(tag.tag, 'golangx')
    assert.equal(tag.usage, 1)
    assert.deepEqual(tag.suggestion, {
        suggested: 'golang',
        reason: 'near-miss',
        usage: 2,
    })
})

test('does not flag a genuinely new tag used once', async () => {
    await writeRegistry()
    await writePost('en-new', ["tags: ['quantum-leap']"])

    const result = await describePost('en-new')
    const [tag] = result.tags

    assert.equal(tag.tag, 'quantum-leap')
    assert.equal(tag.usage, 1)
    assert.equal(tag.suggestion, undefined)
})

test('does not flag an established tag that is used by two or more posts', async () => {
    await writeRegistry()
    await writePost('en-golang-1', ["tags: ['golang']"])
    await writePost('en-golang-2', ["tags: ['golang']"])

    const result = await describePost('en-golang-2')
    const [tag] = result.tags

    assert.equal(tag.tag, 'golang')
    assert.equal(tag.usage, 2)
    assert.equal(tag.suggestion, undefined)
})

test('editDistanceAtMostOne accepts one edit and rejects more than one', () => {
    assert.equal(editDistanceAtMostOne('golang', 'golang'), true)
    assert.equal(editDistanceAtMostOne('golang', 'golxng'), true)
    assert.equal(editDistanceAtMostOne('golang', 'golangs'), true)
    assert.equal(editDistanceAtMostOne('golang', 'golng'), true)
    assert.equal(editDistanceAtMostOne('golang', 'gxlxng'), false)
    assert.equal(editDistanceAtMostOne('abcdef', 'cdabef'), false)
})

test('suggestTag does not flag an established tag toward a one-edit established neighbour', () => {
    const established = new Map([
        ['golang', 3],
        ['golng', 2],
        ['mentorship', 3],
    ])

    assert.equal(suggestTag('golang', established), undefined)
    assert.deepEqual(suggestTag('menthorship', established), {
        suggested: 'mentorship',
        reason: 'alias',
        usage: 3,
    })
})

test('suggestTag keeps flagging a once-used tag near an established one', () => {
    assert.deepEqual(suggestTag('golng', new Map([['golang', 3]])), {
        suggested: 'golang',
        reason: 'near-miss',
        usage: 3,
    })
})

test('suggestTag ignores a neighbour used by a single post', () => {
    assert.equal(suggestTag('golng', new Map([['golang', 1]])), undefined)
    assert.deepEqual(suggestTag('golng', new Map([['golang', 2]])), {
        suggested: 'golang',
        reason: 'near-miss',
        usage: 2,
    })
})

test('suggestTag requires a single edit from an established tag', () => {
    assert.equal(suggestTag('goln', new Map([['golang', 3]])), undefined)
    assert.equal(suggestTag('algoritma', new Map([['algorithms', 3]])), undefined)
    assert.deepEqual(
        suggestTag('algorithns', new Map([['algorithms', 3]])),
        {
            suggested: 'algorithms',
            reason: 'near-miss',
            usage: 3,
        }
    )
})

test('editDistanceAtMostOne handles empty and boundary inputs', () => {
    assert.equal(editDistanceAtMostOne('', ''), true)
    assert.equal(editDistanceAtMostOne('a', ''), true)
    assert.equal(editDistanceAtMostOne('', 'a'), true)
    assert.equal(editDistanceAtMostOne('golang', 'xgolang'), true)
    assert.equal(editDistanceAtMostOne('ab', 'ba'), false)
    assert.equal(editDistanceAtMostOne('cats', 'cogs'), false)
    assert.equal(editDistanceAtMostOne('cats', 'cots'), true)
})

test('describePost reports no series for an unregistered series id', async () => {
    await writeRegistry()
    await writePost('en-ghost', [
        'language: en',
        'series: ghost',
        'series_order: 1',
    ])

    const result = await describePost('en-ghost')

    assert.equal(result.series, null)
})

test('throws for an unknown slug', async () => {
    await writeRegistry()

    await assert.rejects(describePost('nope'), /No blog post named "nope"/)
})
