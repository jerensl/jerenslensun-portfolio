import React from 'react'
import { render, screen } from '../../__mocks__/utils/test-providers'
import { SeriesNav } from '../../src/components/SeriesNav'

const useRouter = jest.spyOn(require('next/router'), 'useRouter')

beforeEach(() => {
    useRouter.mockImplementation(() => ({
        pathname: '/blog/[slug]',
        route: '/blog/[slug]',
    }))
})

describe('SeriesNav', () => {
    it('renders the localized indicator and both links in English', () => {
        render(
            <SeriesNav
                series="outreachy"
                seriesLabel="Outreachy"
                previous="en-part-1"
                next="en-part-3"
                language="en"
            />
        )

        const nav = screen.getByRole('navigation', {
            name: 'Series navigation',
        })

        expect(nav).toHaveTextContent('Part of Outreachy')

        const previous = screen.getByRole('link', {
            name: 'Previous article',
        })
        const next = screen.getByRole('link', { name: 'Next article' })

        expect(previous).toHaveAttribute('href', '/blog/en-part-1')
        expect(next).toHaveAttribute('href', '/blog/en-part-3')
    })

    it('renders the localized indicator and both links in Indonesian', () => {
        render(
            <SeriesNav
                series="algorithms"
                seriesLabel="Algoritma"
                previous="id-part-1"
                next="id-part-3"
                language="id"
            />
        )

        const nav = screen.getByRole('navigation', { name: 'Navigasi seri' })

        expect(nav).toHaveTextContent('Bagian dari Algoritma')

        const previous = screen.getByRole('link', {
            name: 'Artikel sebelumnya',
        })
        const next = screen.getByRole('link', { name: 'Artikel berikutnya' })

        expect(previous).toHaveAttribute('href', '/blog/id-part-1')
        expect(next).toHaveAttribute('href', '/blog/id-part-3')
    })

    it('omits the previous link for the first member', () => {
        render(
            <SeriesNav
                series="outreachy"
                seriesLabel="Outreachy"
                next="en-part-2"
                language="en"
            />
        )

        expect(
            screen.queryByRole('link', { name: 'Previous article' })
        ).not.toBeInTheDocument()
        expect(
            screen.getByRole('link', { name: 'Next article' })
        ).toBeInTheDocument()
    })

    it('omits the next link for the last member', () => {
        render(
            <SeriesNav
                series="outreachy"
                seriesLabel="Outreachy"
                previous="en-part-1"
                language="en"
            />
        )

        expect(
            screen.queryByRole('link', { name: 'Next article' })
        ).not.toBeInTheDocument()
        expect(
            screen.getByRole('link', { name: 'Previous article' })
        ).toBeInTheDocument()
    })

    it('shows the indicator with no links for a single-member series', () => {
        render(
            <SeriesNav
                series="go"
                seriesLabel="Go"
                language="en"
            />
        )

        expect(
            screen.getByRole('navigation', { name: 'Series navigation' })
        ).toHaveTextContent('Part of Go')
        expect(screen.queryAllByRole('link')).toHaveLength(0)
    })

    it('renders nothing when the post has no series', () => {
        const { container } = render(<SeriesNav language="en" />)

        expect(container).toBeEmptyDOMElement()
    })

    it('renders nothing when only a label is provided without a series', () => {
        const { container } = render(
            <SeriesNav seriesLabel="Outreachy" language="en" />
        )

        expect(container).toBeEmptyDOMElement()
    })

    it('falls back to the series id when no label is provided', () => {
        render(<SeriesNav series="outreachy" language="en" />)

        expect(
            screen.getByRole('navigation', { name: 'Series navigation' })
        ).toHaveTextContent('Part of outreachy')
    })
})
