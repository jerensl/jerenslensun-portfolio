import * as React from 'react'
import { Grid } from '../Grid'
import { SectionHeader } from '../SectionHeader'
import { StandardLink } from '../links/StandardLink'
import { AboutTimeline } from './AboutTimeline'
import { AboutConferenceCarousel } from './AboutConferenceCarousel'

export const AboutSection = (): React.ReactElement => {
    return (
        <Grid as="section" className="gap-x-12 gap-y-12 lg:gap-x-16">
            <div className="col-span-full lg:col-span-5">
                <SectionHeader
                    eyebrow="About"
                    title="From tooling to browser internals"
                    titleAs="h1"
                    description="My path from improving developer workflows to implementing web-platform behavior in a browser engine."
                />

                <div className="mt-8 rounded-lg bg-surface-container-low p-5">
                    <p className="text-label-medium uppercase tracking-[0.14em] text-on-surface-variant">
                        Current focus
                    </p>
                    <p className="mt-1 text-title-medium text-on-surface">
                        Open-source contributor to Servo
                    </p>
                    <p className="mt-2 text-body-medium text-on-surface-variant">
                        I completed a three-month Outreachy internship in 2025
                        focused on CI tooling, then continued with Servo as a
                        regular open-source contributor.
                    </p>
                    <p className="mt-4 text-label-medium uppercase tracking-[0.12em] text-on-surface-variant">
                        Part-time study
                    </p>
                    <p className="mt-1 text-body-medium text-on-surface-variant">
                        Online evening classes on weekdays and full-day
                        in-person classes on Saturdays.
                    </p>
                </div>
            </div>

            <div className="col-span-full flex flex-col gap-4 text-body-large text-on-surface-variant lg:col-span-7">
                <h2 className="text-title-large font-medium text-on-surface">
                    Beyond the milestones
                </h2>
                <p className="text-body-medium">
                    Away from work, I enjoy watching Manchester United.
                </p>
                <p className="text-body-medium">
                    In my work, I care about durable design: systems that stay
                    understandable years after they ship.
                </p>
            </div>

            <AboutTimeline />

            <AboutConferenceCarousel />

            <div className="col-span-full">
                <h2 className="text-headline-small font-medium text-on-surface">
                    Selected work
                </h2>
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                    <article className="rounded-lg bg-surface-container-low p-5">
                        <p className="text-label-medium uppercase tracking-[0.12em] text-primary">
                            Servo · 3-month Outreachy internship, then open
                            source
                        </p>
                        <h3 className="mt-2 text-title-large font-medium text-on-surface">
                            From CI tooling to browser features
                        </h3>
                        <p className="mt-2 text-body-medium text-on-surface-variant">
                            Work spanning contributor tooling, Web IDL bindings,
                            IndexedDB, DOM infrastructure, and DevTools.
                        </p>
                        <StandardLink
                            href="/project/servo/"
                            className="mt-4 inline-flex text-label-large font-medium text-primary underline"
                        >
                            Read the Servo case study
                        </StandardLink>
                    </article>
                    <article className="rounded-lg bg-surface-container-low p-5">
                        <p className="text-label-medium uppercase tracking-[0.12em] text-primary">
                            Meshery · LFX Mentorship, Sep–Nov 2024
                        </p>
                        <h3 className="mt-2 text-title-large font-medium text-on-surface">
                            Playwright testing and CI reporting
                        </h3>
                        <p className="mt-2 text-body-medium text-on-surface-variant">
                            Expanding end-to-end coverage, making test reports
                            actionable in GitHub Actions, and documenting the
                            contributor workflow.
                        </p>
                        <StandardLink
                            href="/project/meshery/"
                            className="mt-4 inline-flex text-label-large font-medium text-primary underline"
                        >
                            Read the Meshery case study
                        </StandardLink>
                    </article>
                </div>
            </div>
        </Grid>
    )
}
