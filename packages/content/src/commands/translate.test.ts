import assert from 'node:assert/strict'
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, test } from 'node:test'
import { readPost } from '../frontmatter.js'
import { pathExists } from '../posts.js'
import { blogFrontmatterSchema } from '../schema.js'
import { translatePost } from './translate.js'

const originalRoot = process.env.CONTENT_REPO_ROOT

const sourceFrontmatter = [
    "title: 'Hello World'",
    "date: '2026-01-02'",
    'cover: cover.webp',
    'isPublished: true',
    'description: A greeting',
    "tags: ['intro', 'go']",
    'series: go',
    'series_order: 1',
].join('\n')

let root = ''

beforeEach(async () => {
    root = await mkdtemp(path.join(tmpdir(), 'content-translate-'))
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

function blogDir(): string {
    return path.join(root, 'packages', 'content-data', 'contents', 'blog')
}

async function writePost(
    slug: string,
    frontmatter: string,
    body = 'Source body\n'
): Promise<string> {
    const file = path.join(blogDir(), `${slug}.mdx`)

    await writeFile(file, `---\n${frontmatter}\n---\n\n${body}`, 'utf8')

    return file
}

test('scaffolds the counterpart with shared metadata and a reciprocal link', async () => {
    const sourceFile = await writePost('en-hello', sourceFrontmatter)

    const result = await translatePost('en-hello')

    assert.equal(result.source, 'en-hello')
    assert.equal(result.scaffold, 'id-hello')
    assert.equal(result.file, path.join(blogDir(), 'id-hello.mdx'))

    const scaffold = readPost(result.file)

    assert.equal(scaffold.data.title, 'Hello World')
    assert.equal(scaffold.data.date, '2026-01-02')
    assert.equal(scaffold.data.cover, 'cover.webp')
    assert.equal(scaffold.data.isPublished, false)
    assert.equal(scaffold.data.description, 'A greeting')
    assert.deepEqual(scaffold.data.tags, ['intro', 'go'])
    assert.equal(scaffold.data.series, 'go')
    assert.equal(scaffold.data.series_order, 1)
    assert.equal(scaffold.data.language, 'id')
    assert.equal(scaffold.data.translation, 'en-hello')
    assert.equal(scaffold.data.translation_pending, true)
    assert.match(scaffold.content, /translation-pending: replace this body/)

    const source = readPost(sourceFile)
    const sourceRaw = await readFile(sourceFile, 'utf8')

    assert.equal(source.data.translation, 'id-hello')
    assert.match(sourceRaw, /^title: 'Hello World'$/m)
    assert.match(sourceRaw, /^series_order: 1$/m)
})

test('refuses when the convention counterpart already exists', async () => {
    await writePost('en-hello', sourceFrontmatter)
    await writePost(
        'id-hello',
        "title: 'Halo Dunia'\ndate: '2026-01-02'\nisPublished: false"
    )

    await assert.rejects(
        translatePost('en-hello'),
        /"en-hello" already has a counterpart: "id-hello"/
    )
})

test('refuses when the explicit link points to an existing post', async () => {
    await writePost('en-hello', `${sourceFrontmatter}\ntranslation: id-existing`)
    await writePost(
        'id-existing',
        "title: 'Halo'\ndate: '2026-01-02'\nisPublished: true"
    )

    await assert.rejects(
        translatePost('en-hello'),
        /"en-hello" already has a counterpart: "id-existing"/
    )
})

test('scaffolds at an explicit target and leaves the source untouched', async () => {
    const sourceFile = await writePost(
        'en-hello',
        `${sourceFrontmatter}\ntranslation: id-custom`
    )
    const before = await readFile(sourceFile, 'utf8')

    const result = await translatePost('en-hello')

    assert.equal(result.scaffold, 'id-custom')
    assert.equal(readPost(result.file).data.translation, 'en-hello')
    assert.equal(await readFile(sourceFile, 'utf8'), before)
})

test('refuses a translation_standalone source', async () => {
    await writePost(
        'en-hello',
        `${sourceFrontmatter}\ntranslation_standalone: true`
    )

    await assert.rejects(
        translatePost('en-hello'),
        /translation_standalone; remove that flag/
    )
})

test('refuses an unknown slug', async () => {
    await assert.rejects(translatePost('nope'), /No blog post named "nope"/)
})

test('dryRun creates no file and leaves the source untouched', async () => {
    const sourceFile = await writePost('en-hello', sourceFrontmatter)
    const before = await readFile(sourceFile, 'utf8')

    const result = await translatePost('en-hello', { dryRun: true })

    assert.equal(result.scaffold, 'id-hello')
    assert.equal(await pathExists(result.file), false)
    assert.equal(await readFile(sourceFile, 'utf8'), before)
})

test('omits absent optional keys and parses as valid frontmatter', async () => {
    await writePost(
        'en-minimal',
        "title: Minimal\ndate: '2026-02-03'\nisPublished: true"
    )

    const result = await translatePost('en-minimal')
    const scaffold = readPost(result.file)

    assert.equal('series' in scaffold.data, false)
    assert.equal('series_order' in scaffold.data, false)
    assert.equal('cover' in scaffold.data, false)
    assert.equal('description' in scaffold.data, false)
    assert.equal('tags' in scaffold.data, false)
    assert.equal(blogFrontmatterSchema.safeParse(scaffold.data).success, true)
})
