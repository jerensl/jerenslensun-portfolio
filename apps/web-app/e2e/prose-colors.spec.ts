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

        const paragraph = document.createElement('p')
        const strong = document.createElement('strong')
        strong.setAttribute('data-prose-element', 'strong')
        strong.textContent = 'bold text'
        paragraph.appendChild(strong)
        const link = document.createElement('a')
        link.setAttribute('href', 'https://example.com')
        link.setAttribute('data-prose-element', 'link')
        link.textContent = 'link text'
        paragraph.appendChild(link)
        const code = document.createElement('code')
        code.setAttribute('data-prose-element', 'code')
        code.textContent = 'inline code'
        paragraph.appendChild(code)
        fixture.appendChild(paragraph)

        const blockquote = document.createElement('blockquote')
        blockquote.setAttribute('data-prose-element', 'blockquote')
        blockquote.textContent = 'quoted text'
        fixture.appendChild(blockquote)

        const table = document.createElement('table')
        const thead = document.createElement('thead')
        const headRow = document.createElement('tr')
        const th = document.createElement('th')
        th.setAttribute('data-prose-element', 'th')
        th.textContent = 'column'
        headRow.appendChild(th)
        thead.appendChild(headRow)
        table.appendChild(thead)
        const tbody = document.createElement('tbody')
        const bodyRow = document.createElement('tr')
        const td = document.createElement('td')
        td.textContent = 'cell'
        bodyRow.appendChild(td)
        tbody.appendChild(bodyRow)
        table.appendChild(tbody)
        fixture.appendChild(table)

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
    const viewportWidth =
        page.viewportSize()?.width ??
        (await page.evaluate(() => window.innerWidth))
    if (viewportWidth <= 320) {
        expect(maxWidth).toBe('100%')
    } else {
        expect(maxWidth).toMatch(/^\d+(?:\.\d+)?px$/)
        expect(parseFloat(maxWidth)).toBeGreaterThan(0)
    }
})
