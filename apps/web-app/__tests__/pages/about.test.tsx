/**
 */
import React from 'react'
import { render } from '../../__mocks__/utils/test-providers'
import About from '@/pages/about'

const useRouter = jest.spyOn(require('next/router'), 'useRouter')

useRouter.mockImplementation(() => ({
    route: '/',
    pathname: '/',
}))

describe('About', () => {
    it('shows a focused introduction and selected work', () => {
        const { getByRole } = render(<About />)

        expect(
            getByRole('heading', {
                name: /From tooling to browser internals/i,
            })
        ).toBeInTheDocument()
        expect(
            getByRole('link', { name: /Read the Servo case study/i })
        ).toHaveAttribute('href', '/project/servo')
        expect(
            getByRole('link', { name: /Read the Meshery case study/i })
        ).toHaveAttribute('href', '/project/meshery')
    })

    it('offers recruiter-focused email and resume links', () => {
        const { getByRole } = render(<About />)

        expect(getByRole('link', { name: 'Email me' })).toHaveAttribute(
            'href',
            'mailto:jerensslensun@gmail.com'
        )
        expect(getByRole('link', { name: 'View résumé' })).toHaveAttribute(
            'href',
            'https://drive.google.com/file/d/17cKewjUgjQomJ32VMxaWo1oigN-v1eqe/view?usp=sharing'
        )
    })

    it('shows the current part-time study schedule and football interest', () => {
        const { getByText } = render(<About />)

        expect(
            getByText(
                'Online evening classes on weekdays and full-day in-person classes on Saturdays.'
            )
        ).toBeInTheDocument()
        expect(getByText(/enjoy watching football/)).toBeInTheDocument()
    })

    it('keeps the community invitation secondary to contact links', () => {
        const { getByRole } = render(<About />)

        expect(
            getByRole('heading', { name: /Prefer a community conversation/i })
        ).toBeInTheDocument()
        expect(
            getByRole('link', { name: /Join the Discord/i })
        ).toHaveAttribute('href', 'https://discord.gg/fJfwVrgRa')
    })
})
