import React from 'react'
import { fireEvent, render, screen } from '../../__mocks__/utils/test-providers'
import TableOfContent from '../../src/components/TOC'
import { useOnScrollToc } from '../../src/hooks/useScrollToc'

jest.mock('../../src/hooks/useScrollToc', () => ({
    useOnScrollToc: jest.fn(),
}))

const useOnScrollTocMock = useOnScrollToc as jest.Mock

const useRouter = jest.spyOn(require('next/router'), 'useRouter')

const toc = [
    { id: 'h2-heading', text: 'Second level heading', level: 'H2' as const },
    { id: 'h3-heading', text: 'Third level heading', level: 'H3' as const },
]

const renderWithActive = (active: string) => {
    useOnScrollTocMock.mockReturnValue({ active })
    return render(<TableOfContent toc={toc} />)
}

const getPaddingToken = (element: HTMLElement) => {
    const paddingToken = element.className
        .split(/\s+/)
        .find((token) => token.startsWith('pl-'))

    expect(paddingToken).toBeDefined()

    return paddingToken
}

describe('TableOfContent item padding', () => {
    beforeEach(() => {
        useRouter.mockImplementation(() => ({
            route: '/blog/[slug]',
            pathname: '/blog/[slug]',
        }))
    })

    it.each([
        { id: 'h2-heading', text: 'Second level heading' },
        { id: 'h3-heading', text: 'Third level heading' },
    ])(
        'keeps the $text pl-* padding when the entry becomes active',
        ({ id, text }) => {
            const { unmount } = renderWithActive('')
            const inactivePadding = getPaddingToken(
                screen.getByRole('link', { name: text })
            )
            unmount()

            renderWithActive(id)
            const activeLink = screen.getByRole('link', { name: text })

            expect(activeLink.className).toContain('bg-secondary-container')
            expect(getPaddingToken(activeLink)).toBe(inactivePadding)
        }
    )
})

describe('TableOfContent disclosure', () => {
    beforeEach(() => {
        useRouter.mockImplementation(() => ({
            route: '/blog/[slug]',
            pathname: '/blog/[slug]',
        }))
    })

    it('keeps heading links collapsed until the table is opened', () => {
        renderWithActive('')

        const disclosure = screen
            .getByText('On this page')
            .closest('details')

        expect(disclosure?.open).toBe(false)

        fireEvent.click(screen.getByText('On this page'))

        expect(disclosure?.open).toBe(true)
    })
})
