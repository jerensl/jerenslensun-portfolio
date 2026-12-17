import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { mkdir, mkdtemp, readFile, rm, stat, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, test } from 'node:test'
import sharp from 'sharp'
import { syncAll } from './sync.js'

const originalRoot = process.env.CONTENT_REPO_ROOT
const originalImageKitKey = process.env.IMAGEKIT_PRIVATE_KEY
const originalFetch = globalThis.fetch

const IMAGEKIT_UPLOAD_URL = 'https://upload.imagekit.io/api/v1/files/upload'
const TEST_PRIVATE_KEY = 'test-private-key'
const MISSING_KEY_WARNING =
    'Upload requested but IMAGEKIT_PRIVATE_KEY is not set; assets are served locally.'

interface RecordedFetch {
    url: string
    init: RequestInit
}

let root = ''
let fetchCalls: RecordedFetch[] = []

beforeEach(async () => {
    root = await mkdtemp(path.join(tmpdir(), 'content-sync-'))
    process.env.CONTENT_REPO_ROOT = root
    // Every test starts without credentials unless it opts in explicitly.
    delete process.env.IMAGEKIT_PRIVATE_KEY
    // Stub fetch for all tests so nothing can ever reach the network; upload
    // tests inspect fetchCalls, the rest simply never trigger a call.
    fetchCalls = []
    globalThis.fetch = async (input: unknown, init?: RequestInit) => {
        const body = (init?.body ?? null) as FormData | null
        const fileName =
            typeof body?.get('fileName') === 'string'
                ? (body.get('fileName') as string)
                : ''

        fetchCalls.push({ url: String(input), init: init ?? {} })

        return new Response(
            JSON.stringify({
                filePath: `/${fileName}`,
                url: `https://ik.imagekit.io/jerensl/${fileName}`,
                fileId: `file-${fileName}`,
                name: fileName,
            }),
            { status: 200, headers: { 'content-type': 'application/json' } }
        )
    }
})

afterEach(async () => {
    globalThis.fetch = originalFetch

    if (originalImageKitKey === undefined) {
        delete process.env.IMAGEKIT_PRIVATE_KEY
    } else {
        process.env.IMAGEKIT_PRIVATE_KEY = originalImageKitKey
    }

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

function imagesDir(): string {
    return path.join(root, 'packages', 'content-data', 'contents', 'images')
}

function mediaDir(): string {
    return path.join(root, 'apps', 'web-app', 'public', 'media')
}

async function writeImage(relative: string, bytes: Buffer): Promise<void> {
    const target = path.join(imagesDir(), relative)

    await mkdir(path.dirname(target), { recursive: true })
    await writeFile(target, bytes)
}

function uploadedFileNames(): string[] {
    return fetchCalls.map((call) => {
        const body = call.init.body as FormData

        return String(body.get('fileName'))
    })
}

const IMAGE_BYTES = Buffer.from('top-level-image-payload')

test('copies a top-level image file into public/media with identical bytes when not a dry run', async () => {
    await writeImage('illustration-landing-page.webp', IMAGE_BYTES)

    const summary = await syncAll({ upload: false, offline: true, dryRun: false })

    const mirrored = await readFile(
        path.join(mediaDir(), 'illustration-landing-page.webp')
    )

    assert.equal(Buffer.compare(mirrored, IMAGE_BYTES), 0)
    // The root-asset mirror must not touch the sync summary.
    assert.deepEqual(summary, {
        posts: 0,
        assets: 0,
        uploaded: 0,
        local: 0,
        changed: 0,
        warnings: [],
    })
})

test('does not create the public/media mirror during a dry run', async () => {
    await writeImage('illustration-landing-page.webp', IMAGE_BYTES)

    const summary = await syncAll({ upload: false, offline: true, dryRun: true })

    await assert.rejects(
        readFile(path.join(mediaDir(), 'illustration-landing-page.webp')),
        { code: 'ENOENT' }
    )
    assert.deepEqual(summary, {
        posts: 0,
        assets: 0,
        uploaded: 0,
        local: 0,
        changed: 0,
        warnings: [],
    })
})

test('mirrors only top-level image files, skipping nested and non-image entries', async () => {
    await writeImage('keep.webp', IMAGE_BYTES)
    await writeImage(path.join('nested', 'deep.webp'), IMAGE_BYTES)
    await writeFile(path.join(imagesDir(), 'notes.txt'), 'not an image')

    await syncAll({ upload: false, offline: true, dryRun: false })

    const mirrored = await readFile(path.join(mediaDir(), 'keep.webp'))

    assert.equal(Buffer.compare(mirrored, IMAGE_BYTES), 0)

    await assert.rejects(stat(path.join(mediaDir(), 'notes.txt')), {
        code: 'ENOENT',
    })
    await assert.rejects(stat(path.join(mediaDir(), 'nested')), {
        code: 'ENOENT',
    })
})

test('succeeds with an unchanged summary when contents/images is absent', async () => {
    const summary = await syncAll({ upload: false, offline: true, dryRun: false })

    assert.deepEqual(summary, {
        posts: 0,
        assets: 0,
        uploaded: 0,
        local: 0,
        changed: 0,
        warnings: [],
    })
    await assert.rejects(stat(mediaDir()), { code: 'ENOENT' })
})

test('uploads each top-level image to ImageKit when upload is enabled with a key', async () => {
    await writeImage('illustration-landing-page.webp', IMAGE_BYTES)
    process.env.IMAGEKIT_PRIVATE_KEY = TEST_PRIVATE_KEY

    const summary = await syncAll({ upload: true, offline: false, dryRun: false })

    // Exactly one root upload, straight to the ImageKit endpoint.
    assert.equal(fetchCalls.length, 1)
    assert.equal(fetchCalls[0].url, IMAGEKIT_UPLOAD_URL)

    const body = fetchCalls[0].init.body as FormData
    assert.equal(body.get('fileName'), 'illustration-landing-page.webp')
    assert.equal(body.get('folder'), '/')
    assert.equal(body.get('useUniqueFileName'), 'false')
    assert.equal(body.get('overwriteFile'), 'true')
    const fileEntry = body.get('file')
    assert.equal(
        fileEntry && typeof fileEntry !== 'string' ? fileEntry.type : '',
        'image/webp'
    )

    // Only `uploaded` moves; the root mirror is not a sync target.
    assert.deepEqual(summary, {
        posts: 0,
        assets: 0,
        uploaded: 1,
        local: 0,
        changed: 0,
        warnings: [],
    })

    const mirrored = await readFile(
        path.join(mediaDir(), 'illustration-landing-page.webp')
    )

    assert.equal(Buffer.compare(mirrored, IMAGE_BYTES), 0)
})

test('does not upload during a dry run even when a key is set', async () => {
    await writeImage('illustration-landing-page.webp', IMAGE_BYTES)
    process.env.IMAGEKIT_PRIVATE_KEY = TEST_PRIVATE_KEY

    const summary = await syncAll({ upload: true, offline: false, dryRun: true })

    assert.equal(fetchCalls.length, 0)
    assert.deepEqual(summary, {
        posts: 0,
        assets: 0,
        uploaded: 0,
        local: 0,
        changed: 0,
        warnings: [],
    })
    await assert.rejects(
        readFile(path.join(mediaDir(), 'illustration-landing-page.webp')),
        { code: 'ENOENT' }
    )
})

test('does not upload while offline even when a key is set', async () => {
    await writeImage('illustration-landing-page.webp', IMAGE_BYTES)
    process.env.IMAGEKIT_PRIVATE_KEY = TEST_PRIVATE_KEY

    const summary = await syncAll({ upload: true, offline: true, dryRun: false })

    assert.equal(fetchCalls.length, 0)
    assert.deepEqual(summary, {
        posts: 0,
        assets: 0,
        uploaded: 0,
        local: 0,
        changed: 0,
        warnings: [],
    })

    // Offline still mirrors locally so assets keep resolving.
    const mirrored = await readFile(
        path.join(mediaDir(), 'illustration-landing-page.webp')
    )

    assert.equal(Buffer.compare(mirrored, IMAGE_BYTES), 0)
})

test('warns exactly once and keeps serving locally when the key is missing', async () => {
    await writeImage('illustration-landing-page.webp', IMAGE_BYTES)
    delete process.env.IMAGEKIT_PRIVATE_KEY

    const summary = await syncAll({ upload: true, offline: false, dryRun: false })

    assert.equal(fetchCalls.length, 0)
    assert.deepEqual(summary, {
        posts: 0,
        assets: 0,
        uploaded: 0,
        local: 0,
        changed: 0,
        warnings: [MISSING_KEY_WARNING],
    })

    const mirrored = await readFile(
        path.join(mediaDir(), 'illustration-landing-page.webp')
    )

    assert.equal(Buffer.compare(mirrored, IMAGE_BYTES), 0)
})

test('uploads only the top-level image set, skipping non-image and nested entries', async () => {
    await writeImage('keep.webp', IMAGE_BYTES)
    await writeFile(path.join(imagesDir(), 'notes.txt'), 'not an image')

    // The nested shared/ directory is owned by syncTarget, not by the root
    // upload loop. An up-to-date ImageKit manifest makes syncTarget reuse the
    // existing remote asset instead of re-uploading, so every fetch observed
    // in this test can only come from the root loop over top-level images.
    const sharedBytes = await sharp({
        create: {
            width: 4,
            height: 4,
            channels: 3,
            background: { r: 255, g: 0, b: 0 },
        },
    })
        .webp()
        .toBuffer()
    await writeImage(path.join('shared', 'foo.webp'), sharedBytes)
    await writeFile(
        path.join(imagesDir(), 'shared', 'meta.json'),
        JSON.stringify({
            version: 1,
            type: 'shared',
            slug: 'shared',
            assets: {
                'foo.webp': {
                    file: 'foo.webp',
                    sha256: createHash('sha256').update(sharedBytes).digest('hex'),
                    width: 4,
                    height: 4,
                    blurDataURL: '',
                    remotePath: 'shared/abcdef123456-foo.webp',
                    provider: 'imagekit',
                    bytes: sharedBytes.byteLength,
                },
            },
        })
    )
    process.env.IMAGEKIT_PRIVATE_KEY = TEST_PRIVATE_KEY

    const summary = await syncAll({ upload: true, offline: false, dryRun: false })

    // One upload only: the top-level image. Neither notes.txt nor the nested
    // shared/foo.webp may reach the root upload loop.
    assert.equal(fetchCalls.length, 1)
    assert.equal(fetchCalls[0].url, IMAGEKIT_UPLOAD_URL)
    assert.deepEqual(uploadedFileNames(), ['keep.webp'])
    assert.deepEqual(
        (fetchCalls[0].init.body as FormData).get('folder'),
        '/'
    )
    assert.deepEqual(summary, {
        posts: 1,
        assets: 1,
        uploaded: 1,
        local: 0,
        changed: 0,
        warnings: [],
    })
})
