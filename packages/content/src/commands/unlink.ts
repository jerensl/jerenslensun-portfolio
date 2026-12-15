import {
    removeFrontmatterValue,
    setFrontmatterValue,
    writeRaw,
} from '../frontmatter.js'
import { counterpartSlug } from '../links.js'
import { listPosts } from '../posts.js'
import type { PostFile } from '../types.js'

export interface UnlinkOptions {
    dryRun?: boolean
    standalone?: boolean
}

export interface UnlinkResult {
    slug: string
    counterpart?: string
    removed: string[]
    standalone: boolean
    derived?: string
}

export async function unlinkPost(
    slug: string,
    options: UnlinkOptions = {}
): Promise<UnlinkResult> {
    const posts = await listPosts('blog')
    const bySlug = new Map(posts.map((post) => [post.slug, post]))
    const post = bySlug.get(slug)

    if (!post) {
        throw new Error(`No blog post named "${slug}"`)
    }

    const convention = counterpartSlug(slug) ?? undefined
    const explicit = declaredTranslation(post)
    const counterpart =
        explicit && bySlug.has(explicit)
            ? explicit
            : convention && bySlug.has(convention)
              ? convention
              : undefined
    const counterpartPost =
        counterpart && counterpart !== slug
            ? bySlug.get(counterpart)
            : undefined

    let slugRaw = removeFrontmatterValue(post.raw, 'translation')

    if (options.standalone && post.data.translation_standalone !== true) {
        slugRaw = setFrontmatterValue(slugRaw, 'translation_standalone', 'true')
    }

    let counterpartRaw = counterpartPost?.raw ?? ''
    let counterpartChanged = false

    if (
        counterpartPost &&
        declaredTranslation(counterpartPost) === slug
    ) {
        counterpartRaw = removeFrontmatterValue(
            counterpartPost.raw,
            'translation'
        )
        counterpartChanged = counterpartRaw !== counterpartPost.raw
    }

    const slugChanged = slugRaw !== post.raw
    const removed: string[] = []

    if (slugChanged) {
        removed.push(slug)
    }

    if (counterpartChanged && counterpartPost) {
        removed.push(counterpartPost.slug)
    }

    if (!options.dryRun) {
        if (slugChanged) {
            writeRaw(post.file, slugRaw)
        }

        if (counterpartChanged && counterpartPost) {
            writeRaw(counterpartPost.file, counterpartRaw)
        }
    }

    const standalone =
        options.standalone === true
            ? true
            : post.data.translation_standalone === true
    const conventionPost = convention ? bySlug.get(convention) : undefined
    const derived =
        !options.standalone &&
        convention &&
        conventionPost &&
        post.data.translation_standalone !== true &&
        conventionPost.data.translation_standalone !== true
            ? convention
            : undefined

    return { slug, counterpart, removed, standalone, derived }
}

function declaredTranslation(post: PostFile): string | undefined {
    const value = post.data.translation

    return typeof value === 'string' && value.trim() !== ''
        ? value.trim()
        : undefined
}
