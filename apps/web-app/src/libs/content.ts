import fs from 'fs'
import path from 'path'
import { bundleMDX } from 'mdx-bundler'
import remarkGfm from 'remark-gfm'
import remarkMath from 'remark-math'
import rehypeKatex from 'rehype-katex'
import rehypeHighlightCode from './mdx-plugins/rehype-highlight-code'
import rehypeMetaAttribute from './mdx-plugins/rehype-meta-attribute'
import rehypeTOC from './mdx-plugins/rehype-toc'
import matter from 'gray-matter'
import { IBlogMetadata } from '@/types/blog'
import { BlogLanguage, ContentType, IMetadata } from '@/types/content'
import { contentDir } from '@jerensl/content-data'
import {
    resolveSeries,
    type SeriesPost,
    type SeriesRegistryEntry,
} from '@jerensl/content/series'
import { resolveTranslation } from '@jerensl/content/links'
import { getPostLanguage } from './localization'
import { getReadingTime } from './reading'
import { normalizeTags } from './tags'
import { resolveCover } from './media'
import remarkLocalImages from './mdx-plugins/remark-local-images'

export const getFiles = (dir: string): string[] => {
    const fileDirectory = path.join(contentDir, dir)

    if (!fs.existsSync(fileDirectory)) {
        throw new Error('You are using the empty directory')
    }

    const readFolderDirectory = fs.readdirSync(fileDirectory)

    return readFolderDirectory
        .filter((file) => file.endsWith('.mdx'))
        .map((file) => file.replace(/\.mdx/, ''))
}

const asContentType = (directory: string): ContentType =>
    directory === 'project' ? 'project' : 'blog'

const getFileByName = (dir: string, fileName: string): string => {
    const sourceFile = path.join(contentDir, dir, fileName)

    if (!fs.existsSync(sourceFile)) {
        throw new Error('File cannot be found')
    }

    const readFileDirectory = fs.readFileSync(sourceFile, 'utf8')

    return readFileDirectory
}

export const getContentByName = async (type: string, slug: string) => {
    const contentType = asContentType(type)
    const remarkPlugins = [
        remarkGfm,
        [remarkLocalImages, { type: contentType, slug }],
        remarkMath,
    ]
    const rehypePlugins = [
        rehypeMetaAttribute,
        rehypeHighlightCode,
        rehypeKatex,
        rehypeTOC,
    ]

    const source = getFileByName(type, slug)

    if (process.platform === 'win32') {
        process.env.ESBUILD_BINARY_PATH = path.join(
            process.cwd(),
            'node_modules',
            'esbuild',
            'esbuild.exe'
        )
    } else {
        process.env.ESBUILD_BINARY_PATH = path.join(
            process.cwd(),
            'node_modules',
            'esbuild',
            'bin',
            'esbuild'
        )
    }

    const { code, frontmatter } = await bundleMDX({
        source: source,
        mdxOptions(options) {
            options.remarkPlugins = [
                ...(options.remarkPlugins ?? []),
                ...remarkPlugins,
            ]
            options.rehypePlugins = [
                ...(options.rehypePlugins ?? []),
                ...rehypePlugins,
            ]

            return options
        },
    })

    return {
        code,
        frontmatter,
    }
}

export interface ContentEnrichmentInput {
    slug: string
    language?: BlogLanguage
    isPublished?: boolean
    series?: string
    seriesOrder?: number
    translation?: string
    translationStandalone?: boolean
    date?: string
    title?: string
}

export interface ContentEnrichment {
    series?: string
    seriesLabel?: string
    seriesOrder?: number
    seriesPrevious?: string
    seriesNext?: string
    effectiveTranslation?: string
}

let seriesRegistryCache: SeriesRegistryEntry[] | null = null

function getSeriesRegistry(): SeriesRegistryEntry[] {
    if (seriesRegistryCache) {
        return seriesRegistryCache
    }

    const source = fs.readFileSync(path.join(contentDir, 'series.json'), 'utf8')
    const parsed: unknown = JSON.parse(source)

    seriesRegistryCache = Array.isArray(parsed)
        ? (parsed as SeriesRegistryEntry[])
        : []

    return seriesRegistryCache
}

function toSeriesPost(post: ContentEnrichmentInput): SeriesPost {
    return {
        slug: post.slug,
        language: post.language,
        series: post.series,
        series_order: post.seriesOrder,
        isPublished: post.isPublished,
        date: post.date,
        title: post.title,
    }
}

/**
 * Resolves the series navigation and the effective translation counterpart for
 * a single post.
 *
 * Siblings and translation targets are restricted to published posts so drafts
 * never leak onto the site. This is pure: it derives everything from the
 * supplied posts and registry without touching the filesystem, which keeps it
 * unit testable without real MDX on disk.
 */
export function resolveContentEnrichment(
    post: ContentEnrichmentInput,
    posts: readonly ContentEnrichmentInput[],
    registry: readonly SeriesRegistryEntry[]
): ContentEnrichment {
    const enrichment: ContentEnrichment = {}

    // A declared series only produces navigation when the registry defines it.
    // Validation reports an unknown series id as an error, so the site must
    // never render navigation (or a stray order) for one (FR-009).
    const seriesId = post.series
    const seriesIsDefined =
        seriesId !== undefined &&
        registry.some((entry) => entry.id === seriesId)

    if (seriesIsDefined) {
        if (typeof post.seriesOrder === 'number') {
            enrichment.seriesOrder = post.seriesOrder
        }

        const seriesInfo = resolveSeries(
            toSeriesPost(post),
            registry,
            posts.map(toSeriesPost)
        )

        if (seriesInfo) {
            enrichment.series = seriesInfo.id
            enrichment.seriesLabel = seriesInfo.name

            if (seriesInfo.prev) {
                enrichment.seriesPrevious = seriesInfo.prev.slug
            }

            if (seriesInfo.next) {
                enrichment.seriesNext = seriesInfo.next.slug
            }
        }
    }

    const published = new Set(
        posts.filter((entry) => entry.isPublished).map((entry) => entry.slug)
    )
    const standalone = new Set(
        posts
            .filter((entry) => entry.translationStandalone)
            .map((entry) => entry.slug)
    )
    const translation = resolveTranslation(post.slug, post.translation, {
        available: published,
        standalone,
    })

    if (
        translation.target !== undefined &&
        translation.error === undefined &&
        published.has(translation.target)
    ) {
        enrichment.effectiveTranslation = translation.target
    }

    return enrichment
}

function summarizeFrontmatter(
    slug: string,
    data: Record<string, unknown>
): ContentEnrichmentInput {
    return {
        slug,
        language: getPostLanguage({
            slug,
            language:
                typeof data.language === 'string' ? data.language : undefined,
        }),
        isPublished: data.isPublished === true,
        series: typeof data.series === 'string' ? data.series : undefined,
        seriesOrder:
            typeof data.series_order === 'number'
                ? data.series_order
                : undefined,
        translation:
            typeof data.translation === 'string'
                ? data.translation
                : undefined,
        translationStandalone: data.translation_standalone === true,
        date: typeof data.date === 'string' ? data.date : undefined,
        title: typeof data.title === 'string' ? data.title : undefined,
    }
}

function getContentSummaries(directory: string): ContentEnrichmentInput[] {
    return getFiles(directory).map((fileName) => {
        const source = getFileByName(directory, `${fileName}.mdx`)
        const { data } = matter(source)

        return summarizeFrontmatter(fileName, data)
    })
}

async function getContents<T extends IMetadata>(
    directory: string
): Promise<Array<T>> {
    const files = getFiles(directory)
    const registry = getSeriesRegistry()

    const built = await Promise.all(
        files.map(async (fileName) => {
            const source = getFileByName(directory, `${fileName}.mdx`)
            const { data, content } = matter(source)

            const metadata = {
                ...data,
                ...(Array.isArray(data.tags)
                    ? { tags: normalizeTags(data.tags as string[]) }
                    : {}),
                language: getPostLanguage({
                    slug: fileName,
                    language: data.language,
                }),
                readTime: getReadingTime(content),
            }

            const contentType = asContentType(directory)
            const cover = resolveCover(
                contentType,
                fileName,
                typeof data.cover === 'string' ? data.cover : undefined
            )

            return {
                metadata: {
                    ...metadata,
                    cover: cover.src,
                    slug: fileName,
                    ...(cover.blurDataURL
                        ? { blurDataURL: cover.blurDataURL }
                        : {}),
                } as T,
                summary: summarizeFrontmatter(fileName, data),
            }
        })
    )

    const summaries = built.map((entry) => entry.summary)

    return built
        .map(
            ({ metadata, summary }) =>
                ({
                    ...metadata,
                    ...resolveContentEnrichment(summary, summaries, registry),
                }) as T
        )
        .filter((data) => {
            return data.isPublished === true
        })
        .sort((a, b) => {
            const aTime = Date.parse(a.date)
            const bTime = Date.parse(b.date)

            if (Number.isNaN(aTime) && Number.isNaN(bTime)) {
                return 0
            }

            if (Number.isNaN(aTime)) {
                return 1
            }

            if (Number.isNaN(bTime)) {
                return -1
            }

            return bTime - aTime
        })
}

export const getContent = async (
    directory: string,
    fileName: string | string[] | undefined
) => {
    const file = `${fileName}.mdx`
    const contentType = asContentType(directory)
    const slug =
        typeof fileName === 'string'
            ? fileName
            : (fileName?.find(Boolean) ?? undefined)

    const source = getFileByName(directory, file)
    const { content: sourceContent } = matter(source)

    const remarkPlugins = [
        remarkGfm,
        [remarkLocalImages, { type: contentType, slug: slug ?? '' }],
        remarkMath,
    ]
    const rehypePlugins = [
        rehypeMetaAttribute,
        rehypeHighlightCode,
        rehypeKatex,
        rehypeTOC,
    ]

    if (process.platform === 'win32') {
        process.env.ESBUILD_BINARY_PATH = path.join(
            process.cwd(),
            'node_modules',
            'esbuild',
            'esbuild.exe'
        )
    } else {
        process.env.ESBUILD_BINARY_PATH = path.join(
            process.cwd(),
            'node_modules',
            'esbuild',
            'bin',
            'esbuild'
        )
    }

    const { code, frontmatter } = await bundleMDX({
        source: source,
        mdxOptions(options) {
            options.remarkPlugins = [
                ...(options.remarkPlugins ?? []),
                ...remarkPlugins,
            ]
            options.rehypePlugins = [
                ...(options.rehypePlugins ?? []),
                ...rehypePlugins,
            ]

            return options
        },
    })

    const cover = resolveCover(
        contentType,
        slug ?? '',
        typeof frontmatter.cover === 'string' ? frontmatter.cover : undefined
    )

    const metadata = {
        ...frontmatter,
        cover: cover.src,
        ...(Array.isArray(frontmatter.tags)
            ? { tags: normalizeTags(frontmatter.tags as string[]) }
            : {}),
        language: getPostLanguage({
            slug,
            language: frontmatter.language,
        }),
        readTime: getReadingTime(sourceContent),
        ...resolveContentEnrichment(
            summarizeFrontmatter(slug ?? '', frontmatter),
            getContentSummaries(directory),
            getSeriesRegistry()
        ),
    }

    return {
        code,
        frontmatter: metadata,
        metadata: {
            slug: fileName,
            fileName: file,
            blurDataURL: cover.blurDataURL || null,
        },
    }
}

function getTags(contents: Array<IBlogMetadata>) {
    const tags = new Set<string>()
    for (const post of contents) {
        for (const tag of normalizeTags(post?.tags)) {
            tags.add(tag)
        }
    }

    return Array.from(tags).sort()
}

export { getTags, getContents }
