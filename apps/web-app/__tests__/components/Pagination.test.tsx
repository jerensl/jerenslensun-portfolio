import React from 'react'
import { fireEvent, render, screen } from '@testing-library/react'
import { Pagination } from '../../src/components/Pagination'

describe('Pagination', () => {
    it('shows the current page and changes pages from the controls', () => {
        const onPageChange = jest.fn()

        render(
            <Pagination
                currentPage={2}
                totalPages={3}
                onPageChange={onPageChange}
            />
        )

        expect(screen.getByRole('button', { name: 'Page 2' })).toHaveAttribute(
            'aria-current',
            'page'
        )

        fireEvent.click(screen.getByRole('button', { name: 'Page 3' }))
        expect(onPageChange).toHaveBeenCalledWith(3)

        fireEvent.click(screen.getByRole('button', { name: 'Previous' }))
        expect(onPageChange).toHaveBeenCalledWith(1)
    })

    it('does not render when there is only one page', () => {
        const { container } = render(
            <Pagination
                currentPage={1}
                totalPages={1}
                onPageChange={jest.fn()}
            />
        )

        expect(container).toBeEmptyDOMElement()
    })
})
