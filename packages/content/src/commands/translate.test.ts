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

function postFrontmatter(title: string, extra: string[] = []): string {
    return [
        `title: '${title.replaceAll("'", "''")}'`,
        "date: '2026-01-02'",
        'isPublished: true',
        ...extra,
    ].join('\n')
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

test('refuses a translation_pending source', async () => {
    await writePost(
        'en-hello',
        `${sourceFrontmatter}\ntranslation_pending: true`
    )

    await assert.rejects(
        translatePost('en-hello'),
        /is itself a translation-pending placeholder/
    )
})

test('refuses a same-language explicit translation', async () => {
    await writePost('en-hello', `${sourceFrontmatter}\ntranslation: en-other`)

    await assert.rejects(
        translatePost('en-hello'),
        /declares translation "en-other" in the same language/
    )

    await resetBlogDir()
    await writePost('id-hello', `${sourceFrontmatter}\ntranslation: id-other`)

    await assert.rejects(
        translatePost('id-hello'),
        /declares translation "id-other" in the same language/
    )
})

test('refuses a slug with no derivable counterpart', async () => {
    await writePost('en-', sourceFrontmatter)

    await assert.rejects(
        translatePost('en-'),
        /Cannot derive a counterpart slug for "en-"/
    )
})

test('refusals cause no writes', async () => {
    const cases: Array<{
        name: string
        slug: string
        setup?: () => Promise<void>
        pattern: RegExp
        scaffold: string | null
        scaffoldPreexists: boolean
    }> = [
        {
            name: 'unknown slug',
            slug: 'nope',
            pattern: /No blog post named "nope"/,
            scaffold: 'id-nope',
            scaffoldPreexists: false,
        },
        {
            name: 'standalone source',
            slug: 'en-hello',
            setup: async () => {
                await writePost(
                    'en-hello',
                    `${sourceFrontmatter}\ntranslation_standalone: true`
                )
            },
            pattern: /translation_standalone; remove that flag/,
            scaffold: 'id-hello',
            scaffoldPreexists: false,
        },
        {
            name: 'pending source',
            slug: 'en-hello',
            setup: async () => {
                await writePost(
                    'en-hello',
                    `${sourceFrontmatter}\ntranslation_pending: true`
                )
            },
            pattern: /is itself a translation-pending placeholder/,
            scaffold: 'id-hello',
            scaffoldPreexists: false,
        },
        {
            name: 'same-language explicit translation',
            slug: 'en-hello',
            setup: async () => {
                await writePost(
                    'en-hello',
                    `${sourceFrontmatter}\ntranslation: en-other`
                )
            },
            pattern: /declares translation "en-other" in the same language/,
            scaffold: 'en-other',
            scaffoldPreexists: false,
        },
        {
            name: 'existing convention target',
            slug: 'en-hello',
            setup: async () => {
                await writePost('en-hello', sourceFrontmatter)
                await writePost(
                    'id-hello',
                    "title: 'Halo Dunia'\ndate: '2026-01-02'\nisPublished: false"
                )
            },
            pattern: /"en-hello" already has a counterpart: "id-hello"/,
            scaffold: 'id-hello',
            scaffoldPreexists: true,
        },
        {
            name: 'existing explicit target',
            slug: 'en-hello',
            setup: async () => {
                await writePost(
                    'en-hello',
                    `${sourceFrontmatter}\ntranslation: id-existing`
                )
                await writePost(
                    'id-existing',
                    "title: 'Halo'\ndate: '2026-01-02'\nisPublished: true"
                )
            },
            pattern: /"en-hello" already has a counterpart: "id-existing"/,
            scaffold: 'id-existing',
            scaffoldPreexists: true,
        },
        {
            name: 'no derivable target',
            slug: 'en-',
            setup: async () => {
                await writePost('en-', sourceFrontmatter)
            },
            pattern: /Cannot derive a counterpart slug for "en-"/,
            scaffold: null,
            scaffoldPreexists: false,
        },
    ]

    for (const entry of cases) {
        await resetBlogDir()
        await entry.setup?.()

        const before = await snapshotBlog()

        await assert.rejects(translatePost(entry.slug), entry.pattern, entry.name)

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

        if (entry.scaffold !== null) {
            const scaffoldFile = path.join(blogDir(), `${entry.scaffold}.mdx`)
            const exists = await pathExists(scaffoldFile)

            assert.equal(
                exists,
                entry.scaffoldPreexists,
                `${entry.name}: "${entry.scaffold}.mdx" ${entry.scaffoldPreexists ? 'should remain untouched' : 'should not be created'}`
            )
        }
    }
})

test('round-trips titles that need quoting', async () => {
    const titles = [
        { slug: 'en-apostrophe', title: "It's a title" },
        { slug: 'en-colon', title: 'Go: the basics' },
        { slug: 'en-hash', title: 'C# notes' },
        { slug: 'en-padded', title: '  A padded title  ' },
    ]

    for (const { slug, title } of titles) {
        await writePost(slug, postFrontmatter(title))

        const scaffold = readPost((await translatePost(slug)).file)

        assert.equal(scaffold.data.title, title)
        assert.equal(typeof scaffold.data.date, 'string')
        assert.equal(scaffold.data.date, '2026-01-02')
        assert.ok(
            scaffold.content.includes(title),
            `scaffold body should contain the source title "${title}"`
        )
    }

    await writePost(
        'en-tagged',
        postFrontmatter('Tagged title', ["tags: ['it''s', 'go']"])
    )

    const tagged = readPost((await translatePost('en-tagged')).file)

    assert.deepEqual(tagged.data.tags, ["it's", 'go'])
})
