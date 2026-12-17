import assert from 'node:assert/strict'
import { mkdir, mkdtemp, readFile, rm, stat, writeFile } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, test } from 'node:test'
import { syncAll } from './sync.js'

const originalRoot = process.env.CONTENT_REPO_ROOT

let root = ''

beforeEach(async () => {
    root = await mkdtemp(path.join(tmpdir(), 'content-sync-'))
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
