import React from 'react'

interface PaginationProps {
    currentPage: number
    totalPages: number
    onPageChange: (page: number) => void
    className?: string
}

export const Pagination: React.FC<PaginationProps> = ({
    currentPage,
    totalPages,
    onPageChange,
    className,
}) => {
    if (totalPages <= 1) return null

    return (
        <nav
            aria-label="Pagination"
            className={[
                'flex flex-wrap items-center justify-center gap-2',
                className,
            ]
                .filter(Boolean)
                .join(' ')}
        >
            <button
                type="button"
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="md-state-layer h-10 rounded-full border border-outline px-4 text-label-large text-primary disabled:cursor-not-allowed disabled:opacity-50"
            >
                Previous
            </button>
            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
                (page) => (
                    <button
                        key={page}
                        type="button"
                        onClick={() => onPageChange(page)}
                        aria-label={`Page ${page}`}
                        aria-current={currentPage === page ? 'page' : undefined}
                        className={[
                            'md-state-layer size-10 rounded-full text-label-large',
                            currentPage === page
                                ? 'bg-primary text-on-primary'
                                : 'text-on-surface-variant hover:bg-surface-container-high',
                        ].join(' ')}
                    >
                        {page}
                    </button>
                )
            )}
            <button
                type="button"
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="md-state-layer h-10 rounded-full border border-outline px-4 text-label-large text-primary disabled:cursor-not-allowed disabled:opacity-50"
            >
                Next
            </button>
        </nav>
    )
}
