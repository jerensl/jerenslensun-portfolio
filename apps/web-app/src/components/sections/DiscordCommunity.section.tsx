import React from 'react'
import { Grid } from '../Grid'
import { Navigation } from '../links/Navigation'

export const DiscordCommunity = (): React.ReactElement => {
    return (
        <Grid as="section">
            <div className="col-span-full flex flex-col gap-5 rounded-xl bg-surface-container-low px-6 py-6 md:flex-row md:items-center md:justify-between md:px-8">
                <div className="max-w-2xl">
                    <p className="text-label-large uppercase tracking-[0.14em] text-primary">
                        Community
                    </p>
                    <h2 className="mt-2 text-title-large font-medium text-on-surface">
                        Prefer a community conversation?
                    </h2>
                    <p className="mt-2 text-body-medium text-on-surface-variant">
                        Join developers interested in open source, the web
                        platform, and casual conversation.
                    </p>
                </div>
                <div className="flex shrink-0 flex-col items-start gap-2">
                    <Navigation
                        href="https://discord.gg/fJfwVrgRa"
                        label="Join the Discord"
                        variant="outlined"
                        size="base"
                        isExternal
                    />
                    <span className="text-label-medium text-on-surface-variant">
                        Free to join · No spam
                    </span>
                </div>
            </div>
        </Grid>
    )
}

export default DiscordCommunity
