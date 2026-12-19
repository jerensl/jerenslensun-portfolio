import { getPageItems, parsePageNumber } from '../../src/libs/pagination'

describe('pagination', () => {
    it('slices items for the requested page', () => {
        const items = Array.from({ length: 10 }, (_, index) => index + 1)

        expect(getPageItems(items, 2)).toEqual([10])
    })

    it.each([
        ['2', 2],
        ['0', 1],
        ['1.5', 1],
        ['not-a-page', 1],
        [['2'], 1],
        [undefined, 1],
    ])('parses page value %p as %p', (value, expected) => {
        expect(parsePageNumber(value)).toBe(expected)
    })
})
