import { expect, test } from '@playwright/test'

test.use({ offline: false })

const ARTICLE_URL = '/blog/en-open-source-summit-japan-2025/'

/* Dark values from src/styles/tokens.css (.dark): on-surface and primary. */
const DARK_ON_SURFACE = 'rgb(249, 220, 216)'
const DARK_PRIMARY = 'rgb(255, 180, 170)'

test('article prose colors and width use M3 tokens in dark mode', async ({
    page,
}) => {
    await page.emulateMedia({ colorScheme: 'dark' })
    await page.addInitScript(() => {
        window.localStorage.setItem('theme', 'dark')
    })

    await page.goto(ARTICLE_URL)

    await expect(page.locator('html')).toHaveClass(/(^|\s)dark(\s|$)/)
    const prose = page.locator('#mdx.prose')
    await expect(prose).toBeVisible()

    await page.evaluate(() => {
        const mdx = document.querySelector('#mdx.prose')
        if (!mdx) {
            throw new Error('Rendered article prose container not found')
        }

        const fixture = document.createElement('div')
        fixture.innerHTML = `
            <p>
                <strong data-prose-element="strong">bold text</strong>
                <a href="https://example.com" data-prose-element="link">link text</a>
                <code data-prose-element="code">inline code</code>
            </p>
            <blockquote data-prose-element="blockquote">quoted text</blockquote>
            <table>
                <thead>
                    <tr><th data-prose-element="th">column</th></tr>
                </thead>
                <tbody>
                    <tr><td>cell</td></tr>
                </tbody>
            </table>
        `
        mdx.appendChild(fixture)
    })

    const injected = (name: string) =>
        page.locator(`[data-prose-element="${name}"]`)

    await expect(injected('strong')).toHaveCSS('color', DARK_ON_SURFACE)
    await expect(injected('link')).toHaveCSS('color', DARK_PRIMARY)
    await expect(injected('code')).toHaveCSS('color', DARK_ON_SURFACE)
    await expect(injected('blockquote')).toHaveCSS('color', DARK_ON_SURFACE)
    await expect(injected('th')).toHaveCSS('color', DARK_ON_SURFACE)

    const maxWidth = await prose.evaluate(
        (node) => window.getComputedStyle(node).maxWidth
    )
    expect(maxWidth).toMatch(/^\d+(?:\.\d+)?px$/)
    expect(parseFloat(maxWidth)).toBeGreaterThan(0)
})
