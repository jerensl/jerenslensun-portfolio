import { GetStaticProps, InferGetStaticPropsType } from 'next'
import { getContents } from '@/libs/content'
import { Footer } from '@/components/Footer'
import { HeadComponent } from '@/components/Seo'
import { IProjectMetadata } from '@/types/project'
import { Grid } from '@/components/Grid'
import { ContentCard } from '@/components/cards/Content'
import { SectionHeader } from '@/components/SectionHeader'
import { Pagination } from '@/components/Pagination'
import {
    CONTENT_PAGE_SIZE,
    getPageItems,
    parsePageNumber,
} from '@/libs/pagination'
import { useRouter } from 'next/router'
import React from 'react'
import { useEffect, useMemo, useRef, useState } from 'react'

export const getStaticProps: GetStaticProps = async () => {
    const projects = await getContents<IProjectMetadata>('project')
    const getCurrentYear = new Date().getFullYear()

    return {
        props: { projects, currentYear: getCurrentYear },
    }
}

export default function Project({
    projects,
    currentYear,
}: InferGetStaticPropsType<typeof getStaticProps>): React.ReactElement {
    const router = useRouter()
    const [currentPage, setCurrentPage] = useState<number>(1)
    const [isUrlReady, setIsUrlReady] = useState<boolean>(false)
    const initializedFromUrl = useRef(false)
    const totalPages = Math.ceil(projects.length / CONTENT_PAGE_SIZE)
    const safeCurrentPage = Math.min(currentPage, Math.max(totalPages, 1))
    const visibleProjects = useMemo(
        () => getPageItems<IProjectMetadata>(projects, safeCurrentPage),
        [projects, safeCurrentPage]
    )

    useEffect(() => {
        if (initializedFromUrl.current || !router.isReady) return

        initializedFromUrl.current = true
        setCurrentPage(parsePageNumber(router.query?.page))
        setIsUrlReady(true)
    }, [router])

    useEffect(() => {
        if (!isUrlReady || typeof router.replace !== 'function') return

        const nextPage = safeCurrentPage > 1 ? String(safeCurrentPage) : ''
        const currentPageQuery =
            typeof router.query?.page === 'string' ? router.query.page : ''

        if (currentPageQuery === nextPage) return

        const nextUrlQuery: Record<string, string> = {}
        if (nextPage) nextUrlQuery.page = nextPage

        void router.replace(
            {
                pathname: router.pathname || '/project',
                query: nextUrlQuery,
            },
            undefined,
            { shallow: true, scroll: false }
        )
    }, [isUrlReady, router, safeCurrentPage])

    useEffect(() => {
        if (currentPage !== safeCurrentPage) setCurrentPage(safeCurrentPage)
    }, [currentPage, safeCurrentPage])

    return (
        <>
            <HeadComponent
                path="/project"
                title="Project"
                description="Projects by Jerens Lensun, including browser-engine work in Servo, Playwright E2E testing at CNCF’s Meshery project, open-source tooling, APIs, and web applications, with documentation on the decisions behind them."
            />
            <main className="mx-auto flex w-full max-w-content flex-col gap-10 px-4 pb-4 pt-24 sm:px-6 md:pt-28 lg:px-8">
                <SectionHeader
                    eyebrow="Selected work"
                    title="Projects"
                    titleAs="h1"
                    description="Case studies on browser-engine work, testing infrastructure, and the tooling that keeps open-source projects maintainable."
                />
                <Grid as="section" rowGap>
                    {projects?.length ? null : (
                        <p className="col-span-full rounded-lg bg-surface-container-low p-8 text-center text-body-large text-on-surface-variant">
                            No project available.
                        </p>
                    )}
                    {visibleProjects.map(
                        ({
                            slug,
                            title,
                            role,
                            status,
                            programming_languange,
                            description,
                            cover,
                            blurDataURL,
                        }: IProjectMetadata) => {
                            return (
                                <ContentCard
                                    variant="outlined"
                                    className="col-span-full md:col-span-4"
                                    key={slug}
                                    title={title}
                                    role={role}
                                    subtitle={status}
                                    tags={programming_languange}
                                    description={description}
                                    slug={`project/${slug}`}
                                    imageURL={cover}
                                    blurDataURL={blurDataURL}
                                />
                            )
                        }
                    )}
                    <Pagination
                        className="col-span-full"
                        currentPage={safeCurrentPage}
                        totalPages={totalPages}
                        onPageChange={setCurrentPage}
                    />
                </Grid>
            </main>
            <div className="h-20 lg:h-32" />
            <Footer currentYear={currentYear} />
        </>
    )
}
