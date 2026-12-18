import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { getPaths } from '../paths.js'
import { pathExists } from '../posts.js'

export interface ScaffoldProjectOptions {
    templateName?: string
    title?: string
    description?: string
    role?: string
    status?: string
    repoUrl?: string
    dryRun?: boolean
}

export interface ScaffoldProjectResult {
    slug: string
    title: string
    file: string
}

export async function scaffoldProject(
    slug: string,
    options: ScaffoldProjectOptions = {}
): Promise<ScaffoldProjectResult> {
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
        throw new Error(
            `Invalid project slug "${slug}"; use lowercase letters, numbers, and single hyphens`
        )
    }

    const templateName = options.templateName ?? 'project'

    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(templateName)) {
        throw new Error(
            `Invalid project template "${templateName}"; use lowercase letters, numbers, and single hyphens`
        )
    }

    const title = options.title ?? titleFromSlug(slug)

    if (title.trim() === '') {
        throw new Error('Project title must not be empty')
    }

    if (options.repoUrl) {
        let url: URL

        try {
            url = new URL(options.repoUrl)
        } catch {
            throw new Error(`Invalid repository URL "${options.repoUrl}"`)
        }

        if (url.protocol !== 'http:' && url.protocol !== 'https:') {
            throw new Error('Repository URL must use http or https')
        }
    }

    const paths = getPaths()
    const file = path.join(paths.project, `${slug}.mdx`)

    if (await pathExists(file)) {
        throw new Error(`Project "${slug}" already exists`)
    }

    const raw = await renderProject(title, options, templateName)

    if (!options.dryRun) {
        await fs.mkdir(paths.project, { recursive: true })
        await fs.writeFile(file, raw, { encoding: 'utf8', flag: 'wx' })
    }

    return { slug, title, file }
}

async function renderProject(
    title: string,
    options: ScaffoldProjectOptions,
    templateName: string
): Promise<string> {
    const templateFile = path.resolve(
        path.dirname(fileURLToPath(import.meta.url)),
        '../../templates',
        `${templateName}.md`
    )
    let template: string

    try {
        template = await fs.readFile(templateFile, 'utf8')
    } catch (error) {
        if ((error as NodeJS.ErrnoException).code === 'ENOENT') {
            throw new Error(`Project template "${templateName}" was not found`)
        }

        throw error
    }

    const replacements: Record<string, string> = {
        title: quoteYaml(title),
        description: quoteYaml(options.description ?? ''),
        role: options.role ? `role: ${quoteYaml(options.role)}` : '',
        status: options.status ? `status: ${quoteYaml(options.status)}` : '',
        repo_url: options.repoUrl
            ? `repo_url: ${quoteYaml(options.repoUrl)}`
            : '',
        repository_url: options.repoUrl ?? 'URL',
    }

    return template.replace(/\{\{(\w+)\}\}/g, (placeholder, key: string) => {
        if (!Object.hasOwn(replacements, key)) {
            throw new Error(`Unknown project template placeholder "${placeholder}"`)
        }

        return replacements[key]
    })
}

function titleFromSlug(slug: string): string {
    return slug
        .split('-')
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ')
}

function quoteYaml(value: string): string {
    return `'${value.replaceAll("'", "''")}'`
}
