'use client'

import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react'
import { cn } from '@/lib/utils/cn'

interface PaginationProps {
  currentPage: number
  totalPages: number
  onPageChange: (page: number) => void
  className?: string
  showFirstLast?: boolean
  maxVisiblePages?: number
  baseUrl?: string // For SSR/link generation
}

export function Pagination({
  currentPage,
  totalPages,
  onPageChange,
  className,
  showFirstLast = true,
  maxVisiblePages = 5,
}: PaginationProps) {
  if (totalPages <= 1) return null

  const pages = getVisiblePages(currentPage, totalPages, maxVisiblePages)

  return (
    <nav
      className={cn('flex items-center justify-center gap-1', className)}
      aria-label="Pagination"
    >
      {showFirstLast && (
        <>
          <button
            onClick={() => onPageChange(1)}
            disabled={currentPage === 1}
            className={cn(
              'p-2 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors',
              'disabled:opacity-30 disabled:cursor-not-allowed',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-india-saffron'
            )}
            aria-label="Go to first page"
            aria-disabled={currentPage === 1}
          >
            <ChevronsLeft className="w-5 h-5" />
          </button>
          <button
            onClick={() => onPageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className={cn(
              'p-2 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors',
              'disabled:opacity-30 disabled:cursor-not-allowed',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-india-saffron'
            )}
            aria-label="Go to previous page"
            aria-disabled={currentPage === 1}
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        </>
      )}

      <div className="flex items-center gap-1" role="group" aria-label="Page numbers">
        {pages.map((page, index) => {
          if (page === 'ellipsis') {
            return (
              <span
                key={`ellipsis-${index}`}
                className="px-2 text-gray-400"
                aria-hidden="true"
              >
                ...
              </span>
            )
          }
          return (
            <button
              key={page}
              onClick={() => onPageChange(page)}
              className={cn(
                'min-w-[40px] h-10 rounded-lg font-medium transition-all',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-india-saffron',
                page === currentPage
                  ? 'bg-india-saffron text-white shadow-sm'
                  : 'text-gray-600 hover:bg-gray-100'
              )}
              aria-label={`Page ${page}`}
              aria-current={page === currentPage ? 'page' : undefined}
            >
              {page}
            </button>
          )
        })}
      </div>

      {showFirstLast && (
        <>
          <button
            onClick={() => onPageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className={cn(
              'p-2 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors',
              'disabled:opacity-30 disabled:cursor-not-allowed',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-india-saffron'
            )}
            aria-label="Go to next page"
            aria-disabled={currentPage === totalPages}
          >
            <ChevronRight className="w-5 h-5" />
          </button>
          <button
            onClick={() => onPageChange(totalPages)}
            disabled={currentPage === totalPages}
            className={cn(
              'p-2 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors',
              'disabled:opacity-30 disabled:cursor-not-allowed',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-india-saffron'
            )}
            aria-label="Go to last page"
            aria-disabled={currentPage === totalPages}
          >
            <ChevronsRight className="w-5 h-5" />
          </button>
        </>
      )}
    </nav>
  )
}

function getVisiblePages(currentPage: number, totalPages: number, maxVisible: number): (number | 'ellipsis')[] {
  if (totalPages <= maxVisible) {
    return Array.from({ length: totalPages }, (_, i) => i + 1)
  }

  const half = Math.floor(maxVisible / 2)
  let start = Math.max(1, currentPage - half)
  let end = Math.min(totalPages, start + maxVisible - 1)

  if (end - start + 1 < maxVisible) {
    start = Math.max(1, end - maxVisible + 1)
  }

  const pages: (number | 'ellipsis')[] = []

  if (start > 1) {
    pages.push(1)
    if (start > 2) pages.push('ellipsis')
  }

  for (let i = start; i <= end; i++) {
    pages.push(i)
  }

  if (end < totalPages) {
    if (end < totalPages - 1) pages.push('ellipsis')
    pages.push(totalPages)
  }

  return pages
}

interface InfiniteScrollProps {
  children: React.ReactNode
  hasMore: boolean
  isLoading: boolean
  onLoadMore: () => void
  threshold?: number
  className?: string
}

export function InfiniteScroll({
  children,
  hasMore,
  isLoading,
  onLoadMore,
  threshold = 100,
  className,
}: InfiniteScrollProps) {
  const observerRef = React.useRef<IntersectionObserver | null>(null)
  const sentinelRef = React.useRef<HTMLDivElement>(null)

  React.useEffect(() => {
    if (isLoading || !hasMore) return

    observerRef.current = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          onLoadMore()
        }
      },
      { rootMargin: `${threshold}px` }
    )

    if (sentinelRef.current) {
      observerRef.current.observe(sentinelRef.current)
    }

    return () => observerRef.current?.disconnect()
  }, [hasMore, isLoading, onLoadMore, threshold])

  return (
    <div className={className}>
      {children}
      <div ref={sentinelRef} className="h-4" aria-hidden="true">
        {hasMore && isLoading && (
          <div className="flex justify-center items-center py-8">
            <div className="flex items-center gap-2 text-gray-500">
              <svg className="animate-spin h-6 w-6 text-india-saffron" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              <span>Loading more...</span>
            </div>
          </div>
        )}
        {hasMore && !isLoading && (
          <div className="text-center py-8 text-gray-400">
            Scroll for more
          </div>
        )}
        {!hasMore && (
          <div className="text-center py-8 text-gray-400">
            You've reached the end
          </div>
        )}
      </div>
    </div>
  )
}

import React from 'react'