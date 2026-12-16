import * as React from 'react'
import { Grid } from '../Grid'
import { SectionHeader } from '../SectionHeader'
import { StandardLink } from '../links/StandardLink'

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
                        I joined through Outreachy in 2025 to improve CI
                        tooling, then continued contributing to browser
                        internals and developer tools.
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
                    How I got here
                </h2>
                <p>
                    I began with frontend development as a ReactJS intern at
                    SoftwareSeni, then contributed to frontend features and
                    developer tooling in AsyncAPI&apos;s Modelina project. In
                    2024, I joined CNCF&apos;s Meshery project as an LFX Mentee,
                    working on Playwright end-to-end tests, GitHub Actions
                    reporting, and contributor documentation.
                </p>
                <p>
                    In 2025, I joined Servo through Outreachy to improve CI
                    feedback and Python type checking. I continued as an
                    open-source contributor, moving into web-platform behavior
                    across script bindings, the DOM, IndexedDB, and DevTools. I
                    want to deepen that work in layout, paint, and rendering.
                </p>
                <p className="text-body-medium">
                    Away from work, I enjoy watching football.
                </p>
                <p className="text-body-medium">
                    In my work, I care about durable design: systems that stay
                    understandable years after they ship.
                </p>
            </div>

            <div className="col-span-full">
                <h2 className="text-headline-small font-medium text-on-surface">
                    Selected work
                </h2>
                <div className="mt-5 grid gap-4 md:grid-cols-2">
                    <article className="rounded-lg bg-surface-container-low p-5">
                        <p className="text-label-medium uppercase tracking-[0.12em] text-primary">
                            Servo · Outreachy 2025, then open source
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
