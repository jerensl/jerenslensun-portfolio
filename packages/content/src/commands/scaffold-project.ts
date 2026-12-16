import fs from 'node:fs/promises'
import path from 'node:path'
import { getPaths } from '../paths.js'
import { pathExists } from '../posts.js'

export interface ScaffoldProjectOptions {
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

    const raw = renderProject(title, options)

    if (!options.dryRun) {
        await fs.mkdir(paths.project, { recursive: true })
        await fs.writeFile(file, raw, { encoding: 'utf8', flag: 'wx' })
    }

    return { slug, title, file }
}

function renderProject(
    title: string,
    options: ScaffoldProjectOptions
): string {
    const frontmatter = [
        '---',
        `title: ${quoteYaml(title)}`,
        ...(options.role ? [`role: ${quoteYaml(options.role)}`] : []),
        ...(options.status ? [`status: ${quoteYaml(options.status)}`] : []),
        `description: ${quoteYaml(options.description ?? '')}`,
        'isPublished: false',
        ...(options.repoUrl ? [`repo_url: ${quoteYaml(options.repoUrl)}`] : []),
        '---',
    ]

    return `${frontmatter.join('\n')}

## Context and challenge

<!-- What is the project, who is it for, and what problem or opportunity motivated the work? -->

## Engagement and scope

<!-- Optional: remove this section when it does not apply. Distinguish your role and project scope from other contributors' work. -->

- **Engagement:** [Program, team, organization, collaboration, or independent]
- **Type:** [Mentorship, internship, employment, contract, volunteer, or independent]
- **Period:** [Dates]
- **My responsibility:** [What you owned]
- **Mentor or supervisor:** [Optional; name only when public or with consent]
- **Compensation:** [Optional; include only when confirmed and comfortable sharing]
- **Recognition or evidence:** [Public program page, certificate, or other verifiable source]

## What success meant

<!-- What should improve, ship, or become possible? Note important constraints or success criteria. -->

## How I approached it

<!-- Explain the work in phases or outcomes. For long-running work, separate the original scope from later contributions. -->

### [Workstream or phase]

<!-- What was difficult? What did you do, why, and what changed? Link evidence close to the claim. -->

## Decisions and trade-offs

<!-- Optional: include significant decisions, alternatives, rationale, and consequences. Link a full ADR if one exists. -->

## Feedback and iteration

<!-- Optional: describe feedback that materially changed the proposal or implementation. Link an RFC or public discussion if one exists. -->

## Selected pull requests

<!-- Include representative PRs, not an exhaustive activity log. -->

| Pull request | Contribution | Outcome or evidence |
|---|---|---|
| [PR title and number](URL) | [Your contribution] | [What changed; link tests, release, or related evidence] |

## Outcome and evidence

<!-- What shipped, improved, or was learned? Link PRs, tests, releases, demos, or other evidence. Do not imply impact was measured when it was not. -->

## What I learned

<!-- What did the work teach you about the technical problem, the project, or collaboration? -->

## Further reading

<!-- Link only useful supporting material, such as a tutorial, how-to guide, reference, or architecture explanation. -->

- [Project repository](${options.repoUrl ? options.repoUrl : 'URL'})

## What’s next

<!-- Optional: for ongoing work, describe current status and the next milestone; otherwise remove this section. -->
`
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
