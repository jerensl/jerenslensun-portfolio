import assert from 'node:assert/strict'
import {
    mkdir,
    mkdtemp,
    readdir,
    readFile,
    rm,
    writeFile,
} from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, test } from 'node:test'
import { readPost } from '../frontmatter.js'
import { blogFrontmatterSchema } from '../schema.js'
import { linkPosts } from './link.js'
import { unlinkPost } from './unlink.js'

const originalRoot = process.env.CONTENT_REPO_ROOT

let root = ''

beforeEach(async () => {
    root = await mkdtemp(path.join(tmpdir(), 'content-link-'))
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
    extra: string[] = [],
    body = 'Body text\n'
): Promise<string> {
    const file = path.join(blogDir(), `${slug}.mdx`)
    const frontmatter = [
        "title: 'Topic'",
        "date: '2026-01-02'",
        'isPublished: true',
        'description: A description',
        ...extra,
    ].join('\n')

    await writeFile(file, `---\n${frontmatter}\n---\n\n${body}`, 'utf8')

    return file
}

function withoutTranslationLines(raw: string): string {
    return raw
        .split('\n')
        .filter((line) => !/^translation\s*:/.test(line))
        .join('\n')
}

async function resetBlogDir(): Promise<void> {
    await rm(blogDir(), { recursive: true, force: true })
    await mkdir(blogDir(), { recursive: true })
}

async function snapshotBlog(): Promise<{
    entries: string[]
    files: Record<string, string>
}> {
    const entries = await readdir(blogDir())
    const files: Record<string, string> = {}

    for (const entry of entries) {
        files[entry] = await readFile(path.join(blogDir(), entry), 'utf8')
    }

    return { entries: [...entries].sort(), files }
}

interface RefusalCase {
    name: string
    setup: () => Promise<void>
    run: () => Promise<unknown>
    pattern: RegExp
}

async function assertRefusalsCauseNoWrites(
    cases: readonly RefusalCase[]
): Promise<void> {
    for (const entry of cases) {
        await resetBlogDir()
        await entry.setup()

        const before = await snapshotBlog()

        await assert.rejects(entry.run(), entry.pattern, entry.name)

        const after = await snapshotBlog()

        assert.deepEqual(
            after.entries,
            before.entries,
            `${entry.name}: no files were added or removed`
        )
        assert.deepEqual(
            after.files,
            before.files,
            `${entry.name}: no file contents changed`
        )
    }
}

test('links two posts reciprocally and preserves other frontmatter lines', async () => {
    const enFile = await writePost('en-topic', ['series: demo', 'series_order: 2'])
    const idFile = await writePost('id-topic', [], 'Indonesian body\n')
    const enBefore = await readFile(enFile, 'utf8')
    const idBefore = await readFile(idFile, 'utf8')

    const result = await linkPosts('en-topic', 'id-topic')

    assert.equal(result.source, 'en-topic')
    assert.equal(result.target, 'id-topic')
    assert.deepEqual([...result.changed].sort(), ['en-topic', 'id-topic'])

    const en = readPost(enFile)
    const id = readPost(idFile)

    assert.equal(en.data.translation, 'id-topic')
    assert.equal(id.data.translation, 'en-topic')
    assert.equal(blogFrontmatterSchema.safeParse(en.data).success, true)
    assert.equal(blogFrontmatterSchema.safeParse(id.data).success, true)

    const enAfter = await readFile(enFile, 'utf8')
    const idAfter = await readFile(idFile, 'utf8')

    assert.equal(withoutTranslationLines(enAfter), enBefore)
    assert.equal(withoutTranslationLines(idAfter), idBefore)
    assert.match(enAfter, /^series: demo$/m)
    assert.match(enAfter, /^series_order: 2$/m)
    assert.ok(enAfter.endsWith('Body text\n'))
    assert.ok(idAfter.endsWith('Indonesian body\n'))
})

test('refuses self links, unknown posts and same-language pairs', async () => {
    await writePost('en-one')
    await writePost('en-two')
    await writePost('id-one')

    await assert.rejects(
        linkPosts('en-one', 'en-one'),
        /Cannot link "en-one" to itself/
    )
    await assert.rejects(linkPosts('nope', 'en-one'), /No blog post named "nope"/)
    await assert.rejects(linkPosts('en-one', 'nope'), /No blog post named "nope"/)
    await assert.rejects(
        linkPosts('en-one', 'en-two'),
        /"en-one" and "en-two" share the same language/
    )

    assert.equal('translation' in readPost(path.join(blogDir(), 'en-one.mdx')).data, false)
})

test('refuses when a participant is translation_standalone', async () => {
    await writePost('en-a', ['translation_standalone: true'])
    await writePost('id-a')
    await writePost('en-b')
    await writePost('id-b', ['translation_standalone: true'])

    await assert.rejects(
        linkPosts('en-a', 'id-a'),
        /"en-a" is marked translation_standalone; run unlink "en-a" first/
    )
    await assert.rejects(
        linkPosts('en-b', 'id-b'),
        /"id-b" is marked translation_standalone; run unlink "id-b" first/
    )
})

test('refuses when a participant already declares a different link', async () => {
    await writePost('en-one', ['translation: id-other'])
    await writePost('id-other')
    await writePost('id-one')

    await assert.rejects(
        linkPosts('en-one', 'id-one'),
        /"en-one" already declares translation "id-other"; run unlink "en-one" first/
    )

    await writePost('en-two')
    await writePost('id-two', ['translation: en-other'])
    await writePost('en-other')

    await assert.rejects(
        linkPosts('en-two', 'id-two'),
        /"id-two" already declares translation "en-other"; run unlink "id-two" first/
    )
})

test('is idempotent when the pair is already linked', async () => {
    const enFile = await writePost('en-topic', ['translation: id-topic'])
    const idFile = await writePost('id-topic', ['translation: en-topic'])
    const enBefore = await readFile(enFile, 'utf8')
    const idBefore = await readFile(idFile, 'utf8')

    const result = await linkPosts('en-topic', 'id-topic')

    assert.deepEqual(result.changed, [])
    assert.equal(await readFile(enFile, 'utf8'), enBefore)
    assert.equal(await readFile(idFile, 'utf8'), idBefore)
})

test('dryRun writes nothing and reports both slugs in changed', async () => {
    const enFile = await writePost('en-topic')
    const idFile = await writePost('id-topic')
    const enBefore = await readFile(enFile, 'utf8')
    const idBefore = await readFile(idFile, 'utf8')

    const result = await linkPosts('en-topic', 'id-topic', { dryRun: true })

    assert.deepEqual([...result.changed].sort(), ['en-topic', 'id-topic'])
    assert.equal(await readFile(enFile, 'utf8'), enBefore)
    assert.equal(await readFile(idFile, 'utf8'), idBefore)
    assert.equal('translation' in readPost(enFile).data, false)
    assert.equal('translation' in readPost(idFile).data, false)
})

test('unlink removes both directions and preserves unrelated lines', async () => {
    const enFile = await writePost('en-topic', [
        'translation: id-topic',
        'series: demo',
    ])
    const idFile = await writePost('id-topic', ['translation: en-topic'])
    const enBefore = withoutTranslationLines(await readFile(enFile, 'utf8'))
    const idBefore = withoutTranslationLines(await readFile(idFile, 'utf8'))

    const result = await unlinkPost('en-topic')

    assert.equal(result.slug, 'en-topic')
    assert.equal(result.counterpart, 'id-topic')
    assert.deepEqual([...result.removed].sort(), ['en-topic', 'id-topic'])
    assert.equal(result.standalone, false)
    assert.equal(result.derived, 'id-topic')

    const enAfter = await readFile(enFile, 'utf8')
    const idAfter = await readFile(idFile, 'utf8')

    assert.equal(withoutTranslationLines(enAfter), enBefore)
    assert.equal(withoutTranslationLines(idAfter), idBefore)
    assert.equal('translation' in readPost(enFile).data, false)
    assert.equal('translation' in readPost(idFile).data, false)
    assert.match(enAfter, /^series: demo$/m)
    assert.ok(enAfter.endsWith('Body text\n'))
})

test('unlink --standalone removes both directions and marks the post', async () => {
    const enFile = await writePost('en-topic', ['translation: id-topic'])
    const idFile = await writePost('id-topic', ['translation: en-topic'])

    const result = await unlinkPost('en-topic', { standalone: true })

    assert.equal(result.standalone, true)
    assert.deepEqual([...result.removed].sort(), ['en-topic', 'id-topic'])
    assert.equal(result.derived, undefined)

    const en = readPost(enFile)
    const id = readPost(idFile)

    assert.equal('translation' in en.data, false)
    assert.equal('translation' in id.data, false)
    assert.equal(en.data.translation_standalone, true)
})

test('unlink reports the convention-derived link and --standalone suppresses it', async () => {
    const enFile = await writePost('en-topic')
    await writePost('id-topic')

    const result = await unlinkPost('en-topic')

    assert.deepEqual(result.removed, [])
    assert.equal(result.counterpart, 'id-topic')
    assert.equal(result.derived, 'id-topic')
    assert.equal(result.standalone, false)

    const standaloneResult = await unlinkPost('en-topic', { standalone: true })

    assert.deepEqual(standaloneResult.removed, ['en-topic'])
    assert.equal(standaloneResult.derived, undefined)
    assert.equal(standaloneResult.standalone, true)
    assert.equal(readPost(enFile).data.translation_standalone, true)
})

test('unlink dryRun writes nothing', async () => {
    const enFile = await writePost('en-topic', ['translation: id-topic'])
    const idFile = await writePost('id-topic', ['translation: en-topic'])
    const enBefore = await readFile(enFile, 'utf8')
    const idBefore = await readFile(idFile, 'utf8')

    const result = await unlinkPost('en-topic', { dryRun: true })

    assert.deepEqual([...result.removed].sort(), ['en-topic', 'id-topic'])
    assert.equal(await readFile(enFile, 'utf8'), enBefore)
    assert.equal(await readFile(idFile, 'utf8'), idBefore)
    assert.equal(readPost(enFile).data.translation, 'id-topic')
    assert.equal(readPost(idFile).data.translation, 'en-topic')
})

test('link refusals cause no writes', async () => {
    await assertRefusalsCauseNoWrites([
        {
            name: 'unknown source',
            setup: async () => {
                await writePost('en-one')
            },
            run: () => linkPosts('nope', 'en-one'),
            pattern: /No blog post named "nope"/,
        },
        {
            name: 'unknown target',
            setup: async () => {
                await writePost('en-one')
            },
            run: () => linkPosts('en-one', 'nope'),
            pattern: /No blog post named "nope"/,
        },
        {
            name: 'source is translation_standalone',
            setup: async () => {
                await writePost('en-a', ['translation_standalone: true'])
                await writePost('id-a')
            },
            run: () => linkPosts('en-a', 'id-a'),
            pattern:
                /"en-a" is marked translation_standalone; run unlink "en-a" first/,
        },
        {
            name: 'target is translation_standalone',
            setup: async () => {
                await writePost('en-b')
                await writePost('id-b', ['translation_standalone: true'])
            },
            run: () => linkPosts('en-b', 'id-b'),
            pattern:
                /"id-b" is marked translation_standalone; run unlink "id-b" first/,
        },
        {
            name: 'source already declares a different translation',
            setup: async () => {
                await writePost('en-one', ['translation: id-other'])
                await writePost('id-other')
                await writePost('id-one')
            },
            run: () => linkPosts('en-one', 'id-one'),
            pattern:
                /"en-one" already declares translation "id-other"; run unlink "en-one" first/,
        },
        {
            name: 'target already declares a different translation',
            setup: async () => {
                await writePost('en-two')
                await writePost('id-two', ['translation: en-other'])
                await writePost('en-other')
            },
            run: () => linkPosts('en-two', 'id-two'),
            pattern:
                /"id-two" already declares translation "en-other"; run unlink "id-two" first/,
        },
    ])
})

test('unlink refusals cause no writes', async () => {
    await assertRefusalsCauseNoWrites([
        {
            name: 'unknown slug',
            setup: async () => {
                await writePost('en-one', ['translation: id-one'])
                await writePost('id-one', ['translation: en-one'])
            },
            run: () => unlinkPost('nope'),
            pattern: /No blog post named "nope"/,
        },
        {
            name: 'unknown slug with --standalone',
            setup: async () => {
                await writePost('en-one', ['translation: id-one'])
                await writePost('id-one', ['translation: en-one'])
            },
            run: () => unlinkPost('nope', { standalone: true }),
            pattern: /No blog post named "nope"/,
        },
    ])
})
