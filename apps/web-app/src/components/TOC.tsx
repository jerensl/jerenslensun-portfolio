import { useOnScrollToc } from '@/hooks/useScrollToc'
import clsx from 'clsx'
import React from 'react'
import { MDXTitleHeadingLevels } from '@/types/content'
import { StandardLink } from './links/StandardLink'

interface TableOfContentProps {
    toc: Array<{ id: string; text: string; level: MDXTitleHeadingLevels }>
}

export default function TableOfContent({ toc }: TableOfContentProps) {
    const { active } = useOnScrollToc({ headers: toc })
    const headingVariants = {
        H2: 'pl-1',
        H3: 'pl-3',
    }

    if (toc.length === 0) return null

    return (
        <details className="rounded-lg bg-surface-container-low">
            <summary className="cursor-pointer rounded-lg px-4 py-3 text-title-small text-on-surface">
                On this page
            </summary>
            <div className="max-h-[60vh] overflow-y-auto border-t border-outline-variant px-4 py-2">
                <nav aria-label="Table of contents">
                    <ul className="flex flex-col">
                        {toc.map(({ id, text, level }) => {
                            const isActive = active === id

                            return (
                                <li key={id} className="w-full">
                                    <StandardLink
                                        href={`#${id}`}
                                        aria-current={
                                            isActive ? 'location' : undefined
                                        }
                                        className={clsx(
                                            'block rounded-sm py-1 pr-2 text-body-small no-underline transition-colors duration-200 ease-standard',
                                            headingVariants[level] ?? 'pl-0',
                                            isActive
                                                ? 'bg-secondary-container font-medium text-on-secondary-container'
                                                : 'text-on-surface-variant hover:text-on-surface'
                                        )}
                                    >
                                        {text}
                                    </StandardLink>
                                </li>
                            )
                        })}
                    </ul>
                </nav>
            </div>
        </details>
    )
}
