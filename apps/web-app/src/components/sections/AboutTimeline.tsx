import * as React from 'react'
import { motion, useReducedMotion } from 'motion/react'

const milestones = [
    {
        label: 'Frontend foundations',
        date: 'Aug-Oct 2022',
        title: 'SoftwareSeni',
        description:
            'Started as a ReactJS intern, building frontend features and learning how thoughtful interfaces come together.',
    },
    {
        label: 'Frontend · Open-source Contributor',
        date: 'May-Jul 2024',
        title: 'AsyncApi',
        description:
            'Contributed frontend features and developer tooling to Modelina as an open-source volunteer.',
    },
    {
        label: 'Developer Experience (DevEx) · Linux Foundation Menthorship · CNCF',
        date: 'Sep–Nov 2024',
        title: 'Meshery',
        description:
            'Expanded Playwright end-to-end coverage, improved GitHub Actions reporting, and documented contributor workflows.',
    },
    {
        label: 'Developer Experience (DevEx) · Outreachy internship',
        date: 'Jun-Aug 2025',
        title: 'Servo',
        description:
            'Focused on CI feedback and Python type checking during the three-month internship.',
    },
    {
        label: 'Browser Engineer · Open-source contributor',
        date: 'After Outreachy · ongoing',
        title: 'Continuing with Servo',
        description:
            'Continued as a regular contributor, working on script bindings, the DOM, IndexedDB, and DevTools.',
    },
]

export const AboutTimeline = (): React.ReactElement => {
    const prefersReducedMotion = useReducedMotion()
    const shouldReduceMotion = prefersReducedMotion ?? false

    return (
        <section
            className="col-span-full"
            aria-labelledby="about-timeline-title"
        >
            <div className="mb-6 max-w-2xl">
                <p className="text-label-large uppercase tracking-[0.14em] text-primary">
                    Career path
                </p>
                <h2
                    id="about-timeline-title"
                    className="mt-2 text-headline-small font-medium text-on-surface"
                >
                    How I got here
                </h2>
                <p className="mt-3 text-body-large text-on-surface-variant">
                    From frontend foundations to browser internals, each step
                    widened the scope of what I build.
                </p>
            </div>

            <div className="relative">
                <span
                    aria-hidden="true"
                    className="absolute bottom-5 left-[7px] top-3 w-px bg-outline-variant md:left-[9.25rem]"
                />
                <ol
                    aria-label="Career milestones"
                    className="relative flex flex-col gap-3"
                >
                    {milestones.map((milestone) => (
                        <li
                            key={milestone.title}
                            className="grid grid-cols-[1rem_minmax(0,1fr)] gap-x-3 md:grid-cols-[7.5rem_2rem_minmax(0,1fr)] md:gap-x-3"
                        >
                            <p className="col-start-2 row-start-1 pb-2 text-label-medium uppercase tracking-[0.08em] text-on-surface-variant md:col-start-1 md:row-start-1 md:pt-4 md:pb-0 md:text-right">
                                {milestone.date}
                            </p>
                            <span
                                data-timeline-marker
                                aria-hidden="true"
                                className="z-10 col-start-1 row-start-1 row-span-2 mt-1 size-4 rounded-full border-2 border-primary bg-surface shadow-[0_0_0_4px_rgb(var(--md-sys-color-surface))] md:col-start-2 md:row-span-1 md:mt-5"
                            />
                            <motion.article
                                initial={
                                    shouldReduceMotion
                                        ? false
                                        : { opacity: 0.4, y: 18 }
                                }
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{
                                    once: true,
                                    amount: 0.35,
                                    margin: '0px 0px -160px 0px',
                                }}
                                transition={{
                                    duration: shouldReduceMotion ? 0 : 0.5,
                                    ease: 'easeOut',
                                }}
                                className="col-start-2 row-start-2 rounded-lg bg-surface-container-low p-5 motion-reduce:!opacity-100 motion-reduce:!transform-none md:col-start-3 md:row-start-1"
                            >
                                <p className="text-label-medium uppercase tracking-[0.12em] text-primary">
                                    {milestone.label}
                                </p>
                                <h3 className="mt-1 text-title-large font-medium text-on-surface">
                                    {milestone.title}
                                </h3>
                                <p className="mt-2 text-body-medium text-on-surface-variant">
                                    {milestone.description}
                                </p>
                            </motion.article>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    )
}
