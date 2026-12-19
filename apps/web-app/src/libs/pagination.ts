export const CONTENT_PAGE_SIZE = 9

export function parsePageNumber(value: unknown): number {
    if (typeof value !== 'string') return 1

    const page = Number(value)

    return Number.isSafeInteger(page) && page > 0 ? page : 1
}

export function getPageItems<T>(
    items: Array<T>,
    page: number,
    pageSize = CONTENT_PAGE_SIZE
): Array<T> {
    const start = (page - 1) * pageSize

    return items.slice(start, start + pageSize)
}
