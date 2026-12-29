/**
 */
import React from 'react'
import { fireEvent, waitFor, within } from '@testing-library/react'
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

    it('shows the career milestones in an accessible timeline', () => {
        const { getByRole } = render(<About />)
        const timeline = getByRole('list', { name: 'Career milestones' })

        expect(within(timeline).getAllByRole('listitem')).toHaveLength(5)
        expect(
            within(timeline).getByRole('heading', {
                name: 'Servo',
            })
        ).toBeInTheDocument()
        expect(
            within(timeline).getByRole('heading', {
                name: 'Continuing with Servo',
            })
        ).toBeInTheDocument()
        expect(
            within(timeline).getByText(
                /Contributed frontend features and developer tooling to Modelina as an open-source volunteer/i
            )
        ).toBeInTheDocument()
    })

    it('shows a navigable conference photo carousel', async () => {
        const { getByRole, getByText, queryByRole } = render(<About />)
        const carousel = getByRole('region', { name: 'Conference photos' })

        expect(
            getByRole('heading', { name: 'Open source, in person' })
        ).toBeInTheDocument()
        expect(getByText('Open Source Summit Japan 2025')).toBeInTheDocument()
        expect(
            getByText('Toranomon Hills Mori Tower · Tokyo, Japan')
        ).toBeInTheDocument()
        const photoButtons = carousel.querySelectorAll<HTMLButtonElement>(
            'button[aria-label^="Open photo"]'
        )

        expect(photoButtons).toHaveLength(7)
        expect(photoButtons[0]).toBeEnabled()
        expect(photoButtons[1]).toBeDisabled()
        expect(
            within(carousel).getAllByRole('button', {
                name: /^(Open|Show) photo/,
            })
        ).toHaveLength(1)
        expect(
            within(carousel).getByRole('button', {
                name: /Open photo 1 of 7 full screen: Beast Kingdom Iron Man/,
            })
        ).toHaveAttribute('aria-current', 'true')

        fireEvent.click(photoButtons[1])

        expect(queryByRole('dialog')).not.toBeInTheDocument()

        fireEvent.click(getByRole('button', { name: 'Next photo' }))

        expect(
            getByRole('heading', { name: 'Tokyo after dark' })
        ).toBeInTheDocument()
        expect(
            within(carousel).getByRole('button', {
                name: /Open photo 2 of 7 full screen: Tokyo after dark/,
            })
        ).toHaveAttribute('aria-current', 'true')

        fireEvent.click(
            within(carousel).getByRole('button', {
                name: /Open photo 2 of 7 full screen: Tokyo after dark/,
            })
        )

        expect(
            getByRole('dialog', { name: 'Full screen photo: Tokyo after dark' })
        ).toBeInTheDocument()
        expect(
            getByRole('img', {
                name: /A Tokyo street at night between illuminated office towers/,
            })
        ).toBeInTheDocument()

        fireEvent.keyDown(document, { key: 'Escape' })

        await waitFor(() => {
            expect(queryByRole('dialog')).not.toBeInTheDocument()
        })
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
        const footballInterest = getByText(
            'Away from work, I enjoy watching Manchester United.'
        )
        const engineeringValue = getByText(
            /In my work, I care about durable design/
        )

        expect(footballInterest).toBeInTheDocument()
        expect(engineeringValue).toBeInTheDocument()
        expect(footballInterest).not.toBe(engineeringValue)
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
