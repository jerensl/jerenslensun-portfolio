import { setFrontmatterValue, writeRaw } from '../frontmatter.js'
import { detectLanguage } from '../links.js'
import { listPosts } from '../posts.js'
import type { PostFile } from '../types.js'

export interface LinkOptions {
    dryRun?: boolean
}

export interface LinkResult {
    source: string
    target: string
    changed: string[]
}

export async function linkPosts(
    source: string,
    target: string,
    options: LinkOptions = {}
): Promise<LinkResult> {
    if (source === target) {
        throw new Error(`Cannot link "${source}" to itself`)
    }

    const posts = await listPosts('blog')
    const bySlug = new Map(posts.map((post) => [post.slug, post]))
    const sourcePost = bySlug.get(source)

    if (!sourcePost) {
        throw new Error(`No blog post named "${source}"`)
    }

    const targetPost = bySlug.get(target)

    if (!targetPost) {
        throw new Error(`No blog post named "${target}"`)
    }

    if (detectLanguage(source) === detectLanguage(target)) {
        throw new Error(`"${source}" and "${target}" share the same language`)
    }

    if (sourcePost.data.translation_standalone === true) {
        throw new Error(
            `"${source}" is marked translation_standalone; run unlink "${source}" first`
        )
    }

    if (targetPost.data.translation_standalone === true) {
        throw new Error(
            `"${target}" is marked translation_standalone; run unlink "${target}" first`
        )
    }

    const sourceDeclared = declaredTranslation(sourcePost)
    const targetDeclared = declaredTranslation(targetPost)

    if (sourceDeclared && sourceDeclared !== target) {
        throw new Error(
            `"${source}" already declares translation "${sourceDeclared}"; run unlink "${source}" first`
        )
    }

    if (targetDeclared && targetDeclared !== source) {
        throw new Error(
            `"${target}" already declares translation "${targetDeclared}"; run unlink "${target}" first`
        )
    }

    const needsSource = sourceDeclared !== target
    const needsTarget = targetDeclared !== source
    const changed: string[] = []

    if (needsSource) {
        changed.push(source)
    }

    if (needsTarget) {
        changed.push(target)
    }

    if (!options.dryRun) {
        if (needsSource) {
            writeRaw(
                sourcePost.file,
                setFrontmatterValue(sourcePost.raw, 'translation', target)
            )
        }

        if (needsTarget) {
            writeRaw(
                targetPost.file,
                setFrontmatterValue(targetPost.raw, 'translation', source)
            )
        }
    }

    return { source, target, changed }
}

function declaredTranslation(post: PostFile): string | undefined {
    const value = post.data.translation

    return typeof value === 'string' && value.trim() !== ''
        ? value.trim()
        : undefined
}
