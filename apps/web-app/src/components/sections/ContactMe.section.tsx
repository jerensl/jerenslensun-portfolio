import React from 'react'
import { Grid } from '../Grid'
import { Navigation } from '../links/Navigation'
import { siteMetadata } from '@/constant/seo'

export const ContactMe = (): React.ReactElement => {
    return (
        <Grid as="section">
            <div className="col-span-full overflow-hidden rounded-xl bg-surface-container-low px-6 py-8 md:px-10">
                <div className="flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
                    <div className="max-w-2xl">
                        <p className="text-label-large uppercase tracking-[0.14em] text-primary">
                            For recruiters
                        </p>
                        <h2 className="mt-2 text-display-small font-medium text-on-surface">
                            Let&apos;s talk about the work
                        </h2>
                        <p className="mt-3 text-body-large text-on-surface-variant">
                            I&apos;m interested in browser-engine, web-platform,
                            and developer-tooling opportunities. Email me or
                            take a look at my résumé.
                        </p>
                    </div>
                    <div className="flex shrink-0 flex-wrap gap-3">
                        <Navigation
                            href="mailto:jerensslensun@gmail.com"
                            label="Email me"
                            variant="filled"
                            size="large"
                        />
                        <Navigation
                            href={siteMetadata.resume}
                            label="View résumé"
                            variant="outlined"
                            size="large"
                            isExternal
                        />
                    </div>
                </div>
            </div>
        </Grid>
    )
}
