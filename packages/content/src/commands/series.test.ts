import assert from 'node:assert/strict'
import { mkdir, mkdtemp, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, test } from 'node:test'
import {
    validateSeriesCatalog,
    validateSeriesMembership,
    type SeriesIntegrityPost,
} from '../check.js'
import type { SeriesRegistryEntry } from '../series-core.js'
import { formatSeriesReport, listSeries } from './series.js'

const originalRoot = process.env.CONTENT_REPO_ROOT
const registry: SeriesRegistryEntry[] = [
    { id: 'algorithms', name: { en: 'Algorithms', id: 'Algoritma' } },
    { id: 'go', name: { en: 'Go', id: 'Go' } },
]

let root = ''

beforeEach(async () => {
    root = await mkdtemp(path.join(tmpdir(), 'content-series-'))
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

async function writeRegistry(entries: unknown = registry): Promise<void> {
    await writeFile(
        path.join(contentsDir(), 'series.json'),
        JSON.stringify(entries, null, 2),
        'utf8'
    )
}

async function writePost(
    slug: string,
    extra: string[] = [],
    isPublished = true
): Promise<void> {
    const lines = [
        `title: '${slug}'`,
        "date: '2026-01-02'",
        `isPublished: ${isPublished}`,
        ...extra,
    ]

    await writeFile(
        path.join(blogDir(), `${slug}.mdx`),
        `---\n${lines.join('\n')}\n---\n\nBody\n`,
        'utf8'
    )
}

test('lists every registry entry in order, including zero-member series', async () => {
    await writeRegistry()
    await writePost('en-algo-1', ['language: en', 'series: algorithms', 'series_order: 1'])
    await writePost('id-algo-1', ['language: id', 'series: algorithms', 'series_order: 1'])

    const report = await listSeries()

    assert.deepEqual(
        report.series.map((entry) => entry.id),
        ['algorithms', 'go']
    )

    const algorithms = report.series[0]
    assert.deepEqual(algorithms.name, { en: 'Algorithms', id: 'Algoritma' })

    const go = report.series[1]
    assert.deepEqual(go.name, { en: 'Go', id: 'Go' })
    assert.deepEqual(go.counts, { en: 0, id: 0 })
})

test('counts members per language, including unpublished posts', async () => {
    await writeRegistry()
    await writePost('en-algo-1', ['language: en', 'series: algorithms', 'series_order: 1'])
    await writePost(
        'en-algo-2',
        ['language: en', 'series: algorithms', 'series_order: 2'],
        false
    )
    await writePost('id-algo-1', ['language: id', 'series: algorithms', 'series_order: 1'])

    const report = await listSeries()
    const algorithms = report.series.find((entry) => entry.id === 'algorithms')

    assert.ok(algorithms)
    assert.deepEqual(algorithms.counts, { en: 2, id: 1 })
})

test('surfaces the membership error for an undefined series id', async () => {
    await writeRegistry()

    const ghost: SeriesIntegrityPost = {
        slug: 'en-ghost',
        language: 'en',
        series: 'ghost',
        series_order: 1,
    }
    const expected = validateSeriesMembership([ghost], registry)

    await writePost('en-ghost', ['language: en', 'series: ghost', 'series_order: 1'])

    const report = await listSeries()

    assert.deepEqual(report.errors, expected.errors)
})

test('surfaces the catalog error for a registry entry missing its Indonesian name', async () => {
    const broken: SeriesRegistryEntry[] = [
        { id: 'broken', name: { en: 'Broken', id: '   ' } },
    ]
    const expected = validateSeriesCatalog(broken)

    await writeRegistry(broken)

    const report = await listSeries()

    assert.deepEqual(report.errors, expected.errors)
})

test('formatSeriesReport renders an entry id, both names and both counts', () => {
    const output = formatSeriesReport({
        series: [
            {
                id: 'algorithms',
                name: { en: 'Algorithms', id: 'Algoritma' },
                counts: { en: 12, id: 7 },
            },
        ],
        errors: [],
        warnings: [],
    })

    assert.ok(output.includes('algorithms'))
    assert.ok(output.includes('(Algorithms / Algoritma)'))
    assert.ok(output.includes('en: 12'))
    assert.ok(output.includes('id: 7'))
})

test('reports errors for an unknown series id and none for a clean catalog', async () => {
    await writeRegistry()
    await writePost('en-ghost', ['language: en', 'series: ghost', 'series_order: 1'])

    const dirty = await listSeries()

    assert.ok(dirty.errors.length > 0)

    await rm(path.join(blogDir(), 'en-ghost.mdx'), { force: true })

    const clean = await listSeries()

    assert.deepEqual(clean.errors, [])
})
