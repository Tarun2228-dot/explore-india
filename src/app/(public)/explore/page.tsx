'use client'

import { useState, useEffect, useCallback } from 'react'
import { useSearchParams } from 'next/navigation'
import { MapPin, Filter, X, ChevronDown, Map, List, Loader2, ArrowLeft, ArrowRight, Building2, Waves, TreePine, Mountain, Sparkles } from 'lucide-react'
import { DestinationCard } from '@/components/destinations/DestinationCard'
import dynamic from 'next/dynamic'
const DestinationMap = dynamic(() => import('@/components/maps/DestinationMap').then(mod => mod.DestinationMap), { ssr: false })
import { Button } from '@/components/ui/Button'
import { Dropdown, DropdownOption } from '@/components/ui/Dropdown'
import { cn } from '@/lib/utils/cn'
import { destinationCategoryLabels } from '@/lib/utils/destination'

const categoryOptions: DropdownOption[] = [
  { value: '', label: 'All Categories', icon: <Sparkles className="w-4 h-4" /> },
  { value: 'TEMPLE', label: 'Temples', icon: <Building2 className="w-4 h-4" /> },
  { value: 'HISTORICAL_MONUMENT', label: 'Historical Monuments', icon: <Building2 className="w-4 h-4" /> },
  { value: 'FORT', label: 'Forts', icon: <Building2 className="w-4 h-4" /> },
  { value: 'PALACE', label: 'Palaces', icon: <Building2 className="w-4 h-4" /> },
  { value: 'WATERFALL', label: 'Waterfalls', icon: <Waves className="w-4 h-4" /> },
  { value: 'LAKE', label: 'Lakes', icon: <Waves className="w-4 h-4" /> },
  { value: 'BEACH', label: 'Beaches', icon: <Waves className="w-4 h-4" /> },
  { value: 'MOUNTAIN_HILL', label: 'Mountains & Hills', icon: <Mountain className="w-4 h-4" /> },
  { value: 'FOREST_WILDLIFE', label: 'Wildlife & Forests', icon: <TreePine className="w-4 h-4" /> },
  { value: 'CULTURAL_HERITAGE', label: 'Cultural Heritage', icon: <Building2 className="w-4 h-4" /> },
  { value: 'ADVENTURE', label: 'Adventure', icon: <Mountain className="w-4 h-4" /> },
  { value: 'FOOD_EXPERIENCE', label: 'Food Experiences', icon: <Sparkles className="w-4 h-4" /> },
  { value: 'HIDDEN_GEM', label: 'Hidden Gems', icon: <Sparkles className="w-4 h-4" /> },
  { value: 'RELIGIOUS_OTHER', label: 'Religious Sites', icon: <Building2 className="w-4 h-4" /> },
  { value: 'MUSEUM', label: 'Museums', icon: <Building2 className="w-4 h-4" /> },
  { value: 'CAVE', label: 'Caves', icon: <Mountain className="w-4 h-4" /> },
  { value: 'ISLAND', label: 'Islands', icon: <Waves className="w-4 h-4" /> },
  { value: 'RIVER', label: 'Rivers', icon: <Waves className="w-4 h-4" /> },
  { value: 'DAM_RESERVOIR', label: 'Dams & Reservoirs', icon: <Waves className="w-4 h-4" /> },
  { value: 'VIEWPOINT', label: 'Viewpoints', icon: <Mountain className="w-4 h-4" /> },
  { value: 'PARK_GARDEN', label: 'Parks & Gardens', icon: <TreePine className="w-4 h-4" /> },
]

const stateOptions: DropdownOption[] = [
  { value: '', label: 'All States' },
  { value: 'telangana', label: 'Telangana (Launched)' },
  { value: 'andhra-pradesh', label: 'Andhra Pradesh (Coming Soon)', disabled: true },
  { value: 'karnataka', label: 'Karnataka (Coming Soon)', disabled: true },
  { value: 'tamil-nadu', label: 'Tamil Nadu (Coming Soon)', disabled: true },
  { value: 'maharashtra', label: 'Maharashtra (Coming Soon)', disabled: true },
  { value: 'kerala', label: 'Kerala (Coming Soon)', disabled: true },
]

const sortOptions = [
  { value: 'popular', label: 'Most Popular' },
  { value: 'name', label: 'Name (A-Z)' },
  { value: 'recent', label: 'Recently Added' },
  { value: 'distance', label: 'Nearest First' },
]

interface Destination {
  id: string
  name: string
  slug: string
  category: string
  subCategory: string | null
  shortDescription: string
  state: { name: string; slug: string }
  district: { name: string; slug: string }
  city: { name: string; slug: string } | null
  images: { url: string; altText: string; isPrimary: boolean }[]
  isFeatured: boolean
  isHiddenGem: boolean
  verificationStatus: string
  viewCount: number
  saveCount: number
  _count: { favorites: number }
  latitude: number
  longitude: number
}

interface ApiResponse {
  destinations: Destination[]
  pagination: {
    page: number
    limit: number
    total: number
    totalPages: number
  }
}

export default function ExplorePage() {
  const searchParams = useSearchParams()
  
  const [destinations, setDestinations] = useState<Destination[]>([])
  const [pagination, setPagination] = useState({ page: 1, limit: 20, total: 0, totalPages: 0 })
  const [loading, setLoading] = useState(false)
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid')
  const [filtersOpen, setFiltersOpen] = useState(false)
  
  // Filter states
  const [selectedState, setSelectedState] = useState(searchParams.get('state') || '')
  const [selectedDistrict, setSelectedDistrict] = useState(searchParams.get('district') || '')
  const [selectedCategory, setSelectedCategory] = useState(searchParams.get('category') || '')
  const [searchQuery, setSearchQuery] = useState(searchParams.get('q') || '')
  const [sortBy, setSortBy] = useState(searchParams.get('sort') || 'popular')
  const [familyFriendly, setFamilyFriendly] = useState(searchParams.get('familyFriendly') === 'true')
  const [adventure, setAdventure] = useState(searchParams.get('adventure') === 'true')
  const [religious, setReligious] = useState(searchParams.get('religious') === 'true')
  const [nature, setNature] = useState(searchParams.get('nature') === 'true')

  const buildQueryString = useCallback((overrides: Record<string, string | number | boolean> = {}) => {
    const params = new URLSearchParams()
    
    const values = {
      q: searchQuery,
      state: selectedState,
      district: selectedDistrict,
      category: selectedCategory,
      sort: sortBy,
      familyFriendly,
      adventure,
      religious,
      nature,
      page: 1,
      ...overrides,
    }
    
    Object.entries(values).forEach(([key, value]) => {
      if (value !== '' && value !== false && value !== null && value !== undefined) {
        params.set(key, String(value))
      }
    })
    
    return params.toString()
  }, [searchQuery, selectedState, selectedDistrict, selectedCategory, sortBy, familyFriendly, adventure, religious, nature])

  const fetchDestinations = useCallback(async (page = 1) => {
    setLoading(true)
    try {
      const queryString = buildQueryString({ page })
      const response = await fetch(`/api/destinations?${queryString}`)
      if (!response.ok) throw new Error('Failed to fetch')
      const data: ApiResponse = await response.json()
      setDestinations(data.destinations)
      setPagination(data.pagination)
    } catch (error) {
      console.error('Error fetching destinations:', error)
      setDestinations([])
      setPagination({ page: 1, limit: 20, total: 0, totalPages: 0 })
    } finally {
      setLoading(false)
    }
  }, [buildQueryString])

  useEffect(() => {
    fetchDestinations(1)
  }, [fetchDestinations])

  const handleFilterChange = () => {
    fetchDestinations(1)
    setFiltersOpen(false)
  }

  const clearFilters = () => {
    setSearchQuery('')
    setSelectedState('')
    setSelectedDistrict('')
    setSelectedCategory('')
    setFamilyFriendly(false)
    setAdventure(false)
    setReligious(false)
    setNature(false)
    setSortBy('popular')
    handleFilterChange()
  }

  const hasActiveFilters = searchQuery || selectedState || selectedDistrict || selectedCategory || familyFriendly || adventure || religious || nature

  const mapMarkers = destinations.map(dest => ({
    id: dest.id,
    position: [dest.latitude, dest.longitude] as [number, number],
    name: dest.name,
    category: dest.category,
    slug: dest.slug,
    image: dest.images[0]?.url,
  }))

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header with Search & Filters */}
      <header className="sticky top-16 z-30 bg-white border-b border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="py-4">
            {/* Search Bar */}
            <div className="relative max-w-2xl mx-auto mb-4">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleFilterChange()}
                placeholder="Search destinations, states, temples, forts..."
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 bg-white text-india-navy placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-india-saffron focus:border-transparent text-base"
                autoFocus
              />
              {searchQuery && (
                <button
                  onClick={() => { setSearchQuery(''); handleFilterChange(); }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  aria-label="Clear search"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Filter Chips & Actions */}
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                {/* Category Filter Dropdown */}
                <Dropdown
                  options={categoryOptions}
                  value={selectedCategory}
                  onChange={(value) => { setSelectedCategory(value); handleFilterChange(); }}
                  placeholder="Category"
                  searchable
                  className="w-48"
                />
                
                {/* State Filter Dropdown */}
                <Dropdown
                  options={stateOptions}
                  value={selectedState}
                  onChange={(value) => { setSelectedState(value); setSelectedDistrict(''); handleFilterChange(); }}
                  placeholder="State"
                  className="w-48"
                />

                {/* Sort Dropdown */}
                <Dropdown
                  options={sortOptions.map(opt => ({ value: opt.value, label: opt.label }))}
                  value={sortBy}
                  onChange={(value) => { setSortBy(value); handleFilterChange(); }}
                  placeholder="Sort by"
                  className="w-40 hidden sm:block"
                />
              </div>

              {/* View Toggle & Filters Button */}
              <div className="flex items-center gap-2">
                <div className="hidden sm:flex bg-gray-100 rounded-lg p-1" role="group" aria-label="View mode">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={cn('p-2 rounded transition-colors', viewMode === 'grid' ? 'bg-white shadow-sm text-india-saffron' : 'text-gray-500 hover:text-gray-700')}
                    aria-label="Grid view"
                    aria-pressed={viewMode === 'grid'}
                  >
                    <List className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setViewMode('map')}
                    className={cn('p-2 rounded transition-colors', viewMode === 'map' ? 'bg-white shadow-sm text-india-saffron' : 'text-gray-500 hover:text-gray-700')}
                    aria-label="Map view"
                    aria-pressed={viewMode === 'map'}
                  >
                    <Map className="w-5 h-5" />
                  </button>
                </div>
                
                <Button 
                  variant={hasActiveFilters ? 'primary' : 'outline'} 
                  className="gap-2"
                  onClick={() => setFiltersOpen(!filtersOpen)}
                >
                  <Filter className="w-4 h-4" />
                  <span>Filters</span>
                  {hasActiveFilters && <span className="bg-india-saffron/20 text-india-saffron text-xs px-1.5 py-0.5 rounded-full">Active</span>}
                </Button>
              </div>
            </div>

            {/* Active Filters Display */}
            {(hasActiveFilters || filtersOpen) && (
              <div className={cn('mt-4 animate-slide-up', filtersOpen ? 'block' : 'hidden sm:block')}>
                <div className="flex flex-wrap items-center gap-2 mb-3">
                  {searchQuery && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-india-saffron/10 text-india-saffron rounded-full text-sm">
                      Search: "{searchQuery}"
                      <button onClick={() => { setSearchQuery(''); handleFilterChange(); }} className="ml-1 hover:text-india-saffron/70">
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </span>
                  )}
                  {selectedState && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-india-saffron/10 text-india-saffron rounded-full text-sm">
                      State: {selectedState.charAt(0).toUpperCase() + selectedState.slice(1).replace('-', ' ')}
                      <button onClick={() => { setSelectedState(''); setSelectedDistrict(''); handleFilterChange(); }} className="ml-1 hover:text-india-saffron/70">
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </span>
                  )}
                  {selectedCategory && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-india-saffron/10 text-india-saffron rounded-full text-sm">
                      Category: {destinationCategoryLabels[selectedCategory as keyof typeof destinationCategoryLabels] || selectedCategory}
                      <button onClick={() => { setSelectedCategory(''); handleFilterChange(); }} className="ml-1 hover:text-india-saffron/70">
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </span>
                  )}
                  {familyFriendly && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-india-saffron/10 text-india-saffron rounded-full text-sm">
                      Family Friendly
                      <button onClick={() => { setFamilyFriendly(false); handleFilterChange(); }} className="ml-1 hover:text-india-saffron/70">
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </span>
                  )}
                  {adventure && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-india-saffron/10 text-india-saffron rounded-full text-sm">
                      Adventure
                      <button onClick={() => { setAdventure(false); handleFilterChange(); }} className="ml-1 hover:text-india-saffron/70">
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </span>
                  )}
                  {religious && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-india-saffron/10 text-india-saffron rounded-full text-sm">
                      Religious
                      <button onClick={() => { setReligious(false); handleFilterChange(); }} className="ml-1 hover:text-india-saffron/70">
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </span>
                  )}
                  {nature && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 bg-india-saffron/10 text-india-saffron rounded-full text-sm">
                      Nature
                      <button onClick={() => { setNature(false); handleFilterChange(); }} className="ml-1 hover:text-india-saffron/70">
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </span>
                  )}
                  {hasActiveFilters && (
                    <Button variant="ghost" size="sm" onClick={clearFilters} className="text-gray-500 hover:text-gray-700">
                      Clear all
                    </Button>
                  )}
                </div>
                
                {/* Advanced Filters Panel */}
                {filtersOpen && (
                  <div className="p-4 bg-gray-50 rounded-xl border border-gray-100">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-india-navy mb-2">Family Friendly</label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={familyFriendly}
                            onChange={(e) => setFamilyFriendly(e.target.checked)}
                            className="w-4 h-4 text-india-saffron border-gray-300 rounded focus:ring-india-saffron"
                          />
                          <span className="text-sm text-gray-700">Suitable for families with children</span>
                        </label>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-india-navy mb-2">Adventure</label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={adventure}
                            onChange={(e) => setAdventure(e.target.checked)}
                            className="w-4 h-4 text-india-saffron border-gray-300 rounded focus:ring-india-saffron"
                          />
                          <span className="text-sm text-gray-700">Adventure activities available</span>
                        </label>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-india-navy mb-2">Religious/Spiritual</label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={religious}
                            onChange={(e) => setReligious(e.target.checked)}
                            className="w-4 h-4 text-india-saffron border-gray-300 rounded focus:ring-india-saffron"
                          />
                          <span className="text-sm text-gray-700">Temples, churches, spiritual sites</span>
                        </label>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-india-navy mb-2">Nature</label>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={nature}
                            onChange={(e) => setNature(e.target.checked)}
                            className="w-4 h-4 text-india-saffron border-gray-300 rounded focus:ring-india-saffron"
                          />
                          <span className="text-sm text-gray-700">Waterfalls, lakes, mountains, wildlife</span>
                        </label>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Results Info */}
            <div className="mt-4 flex items-center justify-between text-sm text-gray-500">
              <span>
                {pagination.total > 0 
                  ? `Showing ${(pagination.page - 1) * pagination.limit + 1}–${Math.min(pagination.page * pagination.limit, pagination.total)} of ${pagination.total} destinations`
                  : 'No destinations found'
                }
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {viewMode === 'map' ? (
          <div className="h-[70vh] rounded-2xl overflow-hidden">
            <DestinationMap
              center={destinations.length > 0 ? [destinations[0].latitude, destinations[0].longitude] : [18.1124, 79.0193]}
              zoom={6}
              markers={mapMarkers}
            />
          </div>
        ) : (
          <>
            {loading && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {[...Array(8)].map((_, i) => (
                  <div key={i} className="bg-white rounded-2xl overflow-hidden animate-pulse">
                    <div className="aspect-4-3 bg-gray-200" />
                    <div className="p-4 space-y-3">
                      <div className="h-4 bg-gray-200 rounded w-3/4" />
                      <div className="h-4 bg-gray-200 rounded w-1/2" />
                      <div className="h-4 bg-gray-200 rounded w-full" />
                    </div>
                  </div>
                ))}
              </div>
            )}
            {!loading && destinations.length === 0 && (
              <div className="text-center py-16">
                <MapPin className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-india-navy mb-2">No destinations found</h3>
                <p className="text-gray-500 mb-6">Try adjusting your filters or search terms</p>
                <Button variant="outline" onClick={clearFilters}>Clear All Filters</Button>
              </div>
            )}
            {!loading && destinations.length > 0 && (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {destinations.map((dest) => (
                    <DestinationCard key={dest.id} destination={dest} variant="default" />
                  ))}
                </div>

                {pagination.totalPages > 1 && (
                  <div className="mt-10 flex items-center justify-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={pagination.page === 1}
                      onClick={() => fetchDestinations(pagination.page - 1)}
                    >
                      <ArrowLeft className="w-4 h-4" />
                      Previous
                    </Button>
                    
                    <div className="flex items-center gap-1">
                      {Array.from({ length: Math.min(pagination.totalPages, 5) }, (_, i) => {
                        let pageNum: number
                        if (pagination.totalPages <= 5) {
                          pageNum = i + 1
                        } else if (pagination.page <= 3) {
                          pageNum = i + 1
                        } else if (pagination.page >= pagination.totalPages - 2) {
                          pageNum = pagination.totalPages - 4 + i
                        } else {
                          pageNum = pagination.page - 2 + i
                        }
                        return (
                          <button
                            key={pageNum}
                            onClick={() => fetchDestinations(pageNum)}
                            className={cn(
                              'w-10 h-10 rounded-lg text-sm font-medium transition-colors',
                              pageNum === pagination.page
                                ? 'bg-india-saffron text-white'
                                : 'text-gray-600 hover:bg-gray-100'
                            )}
                            aria-label={`Page ${pageNum}`}
                            aria-current={pageNum === pagination.page ? 'page' : undefined}
                          >
                            {pageNum}
                          </button>
                        )
                      })}
                    </div>
                    
                    <Button
                      variant="outline"
                      size="sm"
                      disabled={pagination.page === pagination.totalPages}
                      onClick={() => fetchDestinations(pagination.page + 1)}
                    >
                      Next
                      <ArrowRight className="w-4 h-4" />
                    </Button>
                  </div>
                )}
              </>
            )}
          </>
        )}
      </main>
    </div>
  )
}