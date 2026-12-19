'use client'

import { useRouter, useSearchParams } from 'next/navigation'

interface CategoryFilterProps {
  slug: string
  states: Array<{
    slug: string
    name: string
    isLaunched: boolean
    _count: { destinations: number }
  }>
}

export function CategoryFilter({ slug, states }: CategoryFilterProps) {
  const router = useRouter()
  const searchParams = useSearchParams()
  const currentState = searchParams.get('state') || ''

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const state = e.target.value
    if (state) {
      router.push(`/explore?category=${slug}&state=${state}`)
    } else {
      router.push(`/category/${slug}`)
    }
  }

  return (
    <div className="bg-white border-b border-gray-100 sticky top-16 z-30">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm text-gray-500">Filter by State:</span>
            <form onSubmit={(e) => e.preventDefault()}>
              <select
                value={currentState}
                onChange={handleChange}
                className="px-4 py-2 rounded-lg border border-gray-200 bg-white text-india-navy focus:outline-none focus:ring-2 focus:ring-india-saffron"
              >
                <option value="">All States</option>
                {states
                  .filter(s => s.isLaunched)
                  .map((state) => (
                    <option key={state.slug} value={state.slug}>
                      {state.name} ({state._count?.destinations || 0})
                    </option>
                  ))}
              </select>
            </form>
          </div>
          <a
            href={`/explore?category=${slug}`}
            className="text-sm text-india-saffron hover:underline font-medium"
          >
            View in Explore with more filters →
          </a>
        </div>
      </div>
    </div>
  )
}