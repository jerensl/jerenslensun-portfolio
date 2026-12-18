import assert from 'node:assert/strict'
import { mkdir, mkdtemp, readFile, readdir, rm } from 'node:fs/promises'
import { tmpdir } from 'node:os'
import path from 'node:path'
import { afterEach, beforeEach, test } from 'node:test'
import { readPost } from '../frontmatter.js'
import { projectFrontmatterSchema } from '../schema.js'
import { scaffoldProject } from './scaffold-project.js'

const originalRoot = process.env.CONTENT_REPO_ROOT
let root = ''

beforeEach(async () => {
    root = await mkdtemp(path.join(tmpdir(), 'content-project-'))
    await mkdir(projectDir(), { recursive: true })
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

function projectDir(): string {
    return path.join(
        root,
        'packages',
        'content-data',
        'contents',
        'project'
    )
}

test('creates an unpublished project case-study scaffold', async () => {
    const result = await scaffoldProject('new-project')
    const post = readPost(result.file)

    assert.equal(result.slug, 'new-project')
    assert.equal(result.title, 'New Project')
    assert.deepEqual(
        projectFrontmatterSchema.parse(post.data),
        {
            title: 'New Project',
            isPublished: false,
            description: '',
        }
    )
    assert.match(post.content, /## Context and challenge/)
    assert.match(post.content, /## Engagement and scope/)
    assert.match(post.content, /## Decisions and trade-offs/)
    assert.match(post.content, /## Feedback and iteration/)
    assert.match(post.content, /## Selected pull requests/)
    assert.match(post.content, /## Outcome and evidence/)
    assert.match(post.content, /## Further reading/)
})

test('uses supplied metadata and safely quotes YAML values', async () => {
    const result = await scaffoldProject('api-project', {
        title: "Jerens' API: a project",
        description: "An API for readers' updates",
        role: 'Project Owner',
        status: 'In Progress',
        repoUrl: 'https://github.com/example/api-project',
    })
    const post = readPost(result.file)

    assert.equal(post.data.title, "Jerens' API: a project")
    assert.equal(post.data.description, "An API for readers' updates")
    assert.equal(post.data.role, 'Project Owner')
    assert.equal(post.data.status, 'In Progress')
    assert.equal(post.data.repo_url, 'https://github.com/example/api-project')
    assert.match(post.content, /Project repository/)
})

test('rejects unsafe slugs and existing projects without writing', async () => {
    await assert.rejects(
        scaffoldProject('../outside'),
        /Invalid project slug/
    )
    await scaffoldProject('existing-project')

    await assert.rejects(
        scaffoldProject('existing-project'),
        /already exists/
    )
    assert.deepEqual(await readdir(projectDir()), ['existing-project.mdx'])
})

test('dry run reports the destination without creating a file', async () => {
    const result = await scaffoldProject('dry-run-project', { dryRun: true })

    assert.equal(result.file, path.join(projectDir(), 'dry-run-project.mdx'))
    await assert.rejects(readFile(result.file), { code: 'ENOENT' })
})

test('rejects invalid repository URLs', async () => {
    await assert.rejects(
        scaffoldProject('invalid-repo', { repoUrl: 'javascript:alert(1)' }),
        /must use http or https/
    )
})

test('rejects unsafe and unknown project template names', async () => {
    await assert.rejects(
        scaffoldProject('invalid-template', { templateName: '../project' }),
        /Invalid project template/
    )
    await assert.rejects(
        scaffoldProject('unknown-template', { templateName: 'unknown' }),
        /Project template "unknown" was not found/
    )
})
