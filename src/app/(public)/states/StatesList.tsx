'use client'

import Link from 'next/link'
import { MapPin, ArrowRight, Building2, Waves, TreePine, Mountain, Sparkles } from 'lucide-react'
import { StateCard } from '@/components/destinations/StateCard'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils/cn'

interface State {
  id: string
  name: string
  slug: string
  code: string
  type: 'STATE' | 'UNION_TERRITORY'
  description: string | null
  shortIntro: string | null
  heroImage: string | null
  destinationCount: number
  isLaunched: boolean
  sortOrder: number
  _count: {
    destinations: number
    districts: number
  }
}

interface StatesListProps {
  states: State[]
}

export function StatesList({ states }: StatesListProps) {
  const launchedStates = states.filter(s => s.isLaunched)
  const upcomingStates = states.filter(s => !s.isLaunched)

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-india-navy mb-4">
              Explore States & Union Territories
            </h1>
            <p className="text-india-navy-light/70 text-lg">
              Discover destinations across all 36 states and union territories of India. 
              Each region offers unique experiences — from ancient temples to pristine beaches.
            </p>
          </div>
        </div>
      </header>

      {/* Launched States */}
      {launchedStates.length > 0 && (
        <section className="py-16 bg-gray-50">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-10">
              <div>
                <h2 className="font-display text-3xl font-bold text-india-navy mb-2">
                  Ready to Explore
                </h2>
                <p className="text-india-navy-light/70">
                  {launchedStates.length} state{launchedStates.length !== 1 ? 's' : ''} with full destination guides and travel info
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {launchedStates.map((state) => (
                <StateCard key={state.slug} state={state} variant="default" />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Upcoming States */}
      {upcomingStates.length > 0 && (
        <section className="py-16 bg-white">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between mb-10">
              <div>
                <h2 className="font-display text-3xl font-bold text-india-navy mb-2">
                  Coming Soon
                </h2>
                <p className="text-india-navy-light/70">
                  {upcomingStates.length} more states & UTs being prepared with detailed guides
                </p>
              </div>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {upcomingStates.map((state) => (
                <StateCard key={state.slug} state={state} variant="compact" />
              ))}
            </div>
            
            <div className="mt-12 text-center">
              <p className="text-india-navy-light/70 mb-4">
                We're continuously adding more destinations. Want your state prioritized?
              </p>
              <Button variant="outline" onClick={() => window.open('mailto:hello@exploreindia.com', '_blank')}>
                Request a State
              </Button>
            </div>
          </div>
        </section>
      )}

      {/* India Map / Regions Section */}
      <section className="py-16 bg-india-navy">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">
              Explore by Region
            </h2>
            <p className="text-india-navy-light/70">
              Discover India's diverse regions — each with its own culture, cuisine, and landscapes
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-4xl mx-auto">
            {[
              { name: 'North India', slug: 'north-india', icon: Mountain, color: 'bg-blue-500', states: ['Jammu & Kashmir', 'Himachal Pradesh', 'Punjab', 'Uttarakhand', 'Haryana', 'Delhi', 'Uttar Pradesh'] },
              { name: 'South India', slug: 'south-india', icon: Waves, color: 'bg-emerald-500', states: ['Tamil Nadu', 'Kerala', 'Karnataka', 'Andhra Pradesh', 'Telangana', 'Puducherry'] },
              { name: 'East India', slug: 'east-india', icon: TreePine, color: 'bg-green-500', states: ['West Bengal', 'Odisha', 'Bihar', 'Jharkhand', 'Sikkim'] },
              { name: 'West India', slug: 'west-india', icon: Building2, color: 'bg-orange-500', states: ['Maharashtra', 'Gujarat', 'Rajasthan', 'Goa', 'Madhya Pradesh', 'Dadra & Nagar Haveli', 'Daman & Diu'] },
              { name: 'Central India', slug: 'central-india', icon: Mountain, color: 'bg-amber-500', states: ['Madhya Pradesh', 'Chhattisgarh'] },
              { name: 'Northeast India', slug: 'northeast-india', icon: Sparkles, color: 'bg-purple-500', states: ['Assam', 'Arunachal Pradesh', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Tripura', 'Sikkim'] },
            ].map((region) => (
              <Link
                key={region.slug}
                href={`/region/${region.slug}`}
                className="group relative p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-india-saffron/30 hover:bg-white/10 transition-all duration-300"
              >
                <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center mb-4', region.color)}>
                  <region.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-semibold text-white group-hover:text-india-saffron transition-colors">
                  {region.name}
                </h3>
                <p className="text-xs text-gray-400 mt-1">{region.states.length} states</p>
                <div className="mt-3 flex items-center gap-1 text-sm text-india-saffron font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  <span>Explore</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="font-display text-4xl sm:text-5xl font-bold text-india-navy">{states.length}</div>
              <div className="text-india-navy-light/70 text-sm mt-1">States & UTs</div>
            </div>
            <div className="text-center">
              <div className="font-display text-4xl sm:text-5xl font-bold text-india-navy">{launchedStates.length}</div>
              <div className="text-india-navy-light/70 text-sm mt-1">Launched</div>
            </div>
            <div className="text-center">
              <div className="font-display text-4xl sm:text-5xl font-bold text-india-navy">{upcomingStates.length}</div>
              <div className="text-india-navy-light/70 text-sm mt-1">Coming Soon</div>
            </div>
            <div className="text-center">
              <div className="font-display text-4xl sm:text-5xl font-bold text-india-navy">
                {states.reduce((sum, s) => sum + s._count.destinations, 0)}
              </div>
              <div className="text-india-navy-light/70 text-sm mt-1">Total Destinations</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}