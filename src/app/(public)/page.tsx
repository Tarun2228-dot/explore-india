import { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, MapPin, Mountain, Waves, TreePine, Building2, Sparkles, Search, ChevronRight } from 'lucide-react'
import { DestinationCard } from '@/components/destinations/DestinationCard'
import { StateCard } from '@/components/destinations/StateCard'
import { Button } from '@/components/ui/Button'
import { cn } from '@/lib/utils/cn'

export const metadata: Metadata = {
  title: 'Explore India - Discover Every Corner of India',
  description: 'Explore destinations, uncover hidden gems, and plan unforgettable journeys across India. Your comprehensive travel guide to temples, historical places, waterfalls, beaches, mountains, and more.',
}

const categories = [
  { name: 'Temples', slug: 'TEMPLE', icon: Building2, description: 'Ancient & sacred temples', color: 'bg-amber-100 text-amber-700', href: '/category/TEMPLE' },
  { name: 'Historical Places', slug: 'HISTORICAL_MONUMENT', icon: Building2, description: 'Forts, monuments & heritage', color: 'bg-orange-100 text-orange-700', href: '/category/HISTORICAL_MONUMENT' },
  { name: 'Waterfalls', slug: 'WATERFALL', icon: Waves, description: 'Cascading waterfalls', color: 'bg-blue-100 text-blue-700', href: '/category/WATERFALL' },
  { name: 'Mountains & Hills', slug: 'MOUNTAIN_HILL', icon: Mountain, description: 'Scenic peaks & hill stations', color: 'bg-green-100 text-green-700', href: '/category/MOUNTAIN_HILL' },
  { name: 'Wildlife & Forests', slug: 'FOREST_WILDLIFE', icon: TreePine, description: 'National parks & sanctuaries', color: 'bg-emerald-100 text-emerald-700', href: '/category/FOREST_WILDLIFE' },
  { name: 'Beaches', slug: 'BEACH', icon: Waves, description: 'Coastal paradises', color: 'bg-cyan-100 text-cyan-700', href: '/category/BEACH' },
  { name: 'Hidden Gems', slug: 'HIDDEN_GEM', icon: Sparkles, description: 'Offbeat destinations', color: 'bg-purple-100 text-purple-700', href: '/category/HIDDEN_GEM' },
  { name: 'Religious Sites', slug: 'RELIGIOUS_OTHER', icon: Building2, description: 'Churches, gurudwaras & more', color: 'bg-pink-100 text-pink-700', href: '/category/RELIGIOUS_OTHER' },
]

const featuredDestinations = [
  {
    id: '1',
    name: 'Ramappa Temple',
    slug: 'ramappa-temple',
    category: 'TEMPLE',
    shortDescription: 'UNESCO World Heritage Site - 13th century Kakatiya temple renowned for its floating bricks and intricate carvings.',
    state: { name: 'Telangana', slug: 'telangana' },
    district: { name: 'Mulugu', slug: 'mulugu' },
    images: [{ url: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=800', altText: 'Ramappa Temple', isPrimary: true }],
    isFeatured: true,
    viewCount: 12500,
    _count: { favorites: 342 },
  },
  {
    id: '2',
    name: 'Golconda Fort',
    slug: 'golconda-fort',
    category: 'FORT',
    shortDescription: 'Magnificent 13th century fortress - capital of Qutb Shahi dynasty, famous for acoustics and diamond trade.',
    state: { name: 'Telangana', slug: 'telangana' },
    district: { name: 'Hyderabad', slug: 'hyderabad' },
    images: [{ url: 'https://images.unsplash.com/photo-1599661046289-44e9f64e3e10?w=800', altText: 'Golconda Fort', isPrimary: true }],
    isFeatured: true,
    viewCount: 18200,
    _count: { favorites: 567 },
  },
  {
    id: '3',
    name: 'Bogatha Waterfalls',
    slug: 'bogatha-waterfalls',
    category: 'WATERFALL',
    shortDescription: 'Spectacular 30-meter waterfall on the Cheekupally stream - "Niagara of Telangana" in dense forest.',
    state: { name: 'Telangana', slug: 'telangana' },
    district: { name: 'Jayashankar Bhupalpally', slug: 'jayashankar-bhupalpally' },
    images: [{ url: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?w=800', altText: 'Bogatha Waterfalls', isPrimary: true }],
    isFeatured: true,
    viewCount: 9800,
    _count: { favorites: 234 },
  },
  {
    id: '4',
    name: 'Yadadri Temple',
    slug: 'yadadri-temple',
    category: 'TEMPLE',
    shortDescription: 'Famous Lakshmi Narasimha Swamy temple, one of the most visited pilgrimage sites in Telangana.',
    state: { name: 'Telangana', slug: 'telangana' },
    district: { name: 'Yadadri Bhuvanagiri', slug: 'yadadri-bhuvanagiri' },
    images: [{ url: 'https://images.unsplash.com/photo-1600585154526-990dced4a0d4?w=800', altText: 'Yadadri Temple', isPrimary: true }],
    isFeatured: true,
    viewCount: 15600,
    _count: { favorites: 423 },
  },
]

const states = [
  { name: 'Telangana', slug: 'telangana', code: 'TG', heroImage: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600', destinationCount: 20, isLaunched: true },
  { name: 'Andhra Pradesh', slug: 'andhra-pradesh', code: 'AP', heroImage: 'https://images.unsplash.com/photo-1599661046289-44e9f64e3e10?w=600', destinationCount: 0, isLaunched: false },
  { name: 'Karnataka', slug: 'karnataka', code: 'KA', heroImage: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600', destinationCount: 0, isLaunched: false },
  { name: 'Tamil Nadu', slug: 'tamil-nadu', code: 'TN', heroImage: 'https://images.unsplash.com/photo-1599661046289-44e9f64e3e10?w=600', destinationCount: 0, isLaunched: false },
  { name: 'Maharashtra', slug: 'maharashtra', code: 'MH', heroImage: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600', destinationCount: 0, isLaunched: false },
  { name: 'Kerala', slug: 'kerala', code: 'KL', heroImage: 'https://images.unsplash.com/photo-1599661046289-44e9f64e3e10?w=600', destinationCount: 0, isLaunched: false },
  { name: 'Rajasthan', slug: 'rajasthan', code: 'RJ', heroImage: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?w=600', destinationCount: 0, isLaunched: false },
  { name: 'Goa', slug: 'goa', code: 'GA', heroImage: 'https://images.unsplash.com/photo-1599661046289-44e9f64e3e10?w=600', destinationCount: 0, isLaunched: false },
]

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-india-navy via-india-navy/90 to-india-terracotta/50">
        <div className="absolute inset-0 bg-[url('/pattern.svg')] opacity-5" />
        <div className="absolute inset-0 bg-gradient-to-t from-india-navy/60 to-transparent" />
        
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-india-saffron/20 text-india-saffron text-sm font-medium mb-6 animate-fade-in">
              <Sparkles className="w-4 h-4" />
              <span>Telangana Now Live — 33 Districts, 20+ Destinations</span>
            </div>
            
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white mb-6 animate-slide-up">
              Discover Every Corner{' '}
              <span className="text-india-saffron">of India</span>
            </h1>
            
            <p className="text-xl sm:text-2xl text-india-navy-light/90 mb-10 max-w-2xl mx-auto animate-slide-up delay-100">
              From ancient temples to hidden waterfalls, from royal forts to pristine beaches — 
              explore 36 states & UTs, 700+ districts, and thousands of incredible destinations.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up delay-200">
              <Link href="/explore">
                <Button size="lg" className="w-full sm:w-auto gap-2">
                  <Search className="w-5 h-5" />
                  Start Exploring
                </Button>
              </Link>
              <Link href="/planner">
                <Button variant="outline" size="lg" className="w-full sm:w-auto border-white/30 text-white hover:bg-white/10 gap-2">
                  <MapPin className="w-5 h-5" />
                  Plan Your Trip
                </Button>
              </Link>
            </div>
          </div>
          
          {/* Stats Bar */}
          <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 animate-fade-in delay-300">
            <div className="text-center">
              <div className="font-display text-4xl sm:text-5xl font-bold text-white">36</div>
              <div className="text-india-navy-light/70 text-sm mt-1">States & UTs</div>
            </div>
            <div className="text-center">
              <div className="font-display text-4xl sm:text-5xl font-bold text-white">700+</div>
              <div className="text-india-navy-light/70 text-sm mt-1">Districts</div>
            </div>
            <div className="text-center">
              <div className="font-display text-4xl sm:text-5xl font-bold text-white">12</div>
              <div className="text-india-navy-light/70 text-sm mt-1">Categories</div>
            </div>
            <div className="text-center">
              <div className="font-display text-4xl sm:text-5xl font-bold text-white">10K+</div>
              <div className="text-india-navy-light/70 text-sm mt-1">Destinations (Soon)</div>
            </div>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <ChevronRight className="w-6 h-6 text-white/50 rotate-90" />
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-india-navy mb-4">
              Explore by Category
            </h2>
            <p className="text-india-navy-light/70 max-w-2xl mx-auto">
              Find your perfect destination by interest — temples, nature, history, adventure, and more.
            </p>
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-8 gap-4">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={category.href}
                className="group relative aspect-square rounded-2xl overflow-hidden bg-gray-50 border border-gray-100 hover:border-india-saffron/30 transition-all duration-300"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="relative p-6 h-full flex flex-col justify-end z-10">
                  <div className={cn('w-12 h-12 rounded-xl flex items-center justify-center mb-3', category.color)}>
                    <category.icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-semibold text-india-navy group-hover:text-india-saffron transition-colors">
                    {category.name}
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">{category.description}</p>
                  <div className="mt-3 flex items-center gap-1 text-sm text-india-saffron font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    <span>Explore</span>
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-india-navy mb-2">
                Featured Destinations
              </h2>
              <p className="text-india-navy-light/70">Handpicked highlights from Telangana — our first fully launched state</p>
            </div>
            <Link href="/explore?state=telangana">
              <Button variant="ghost" className="gap-2">
                View All in Telangana
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredDestinations.map((dest) => (
              <DestinationCard key={dest.id} destination={dest as any} variant="default" />
            ))}
          </div>
        </div>
      </section>

      {/* States Section */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-india-navy mb-2">
                Explore States & Union Territories
              </h2>
              <p className="text-india-navy-light/70">Telangana is live now. More states coming soon!</p>
            </div>
            <Link href="/states">
              <Button variant="ghost" className="gap-2">
                View All States
                <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {states.map((state) => (
              <StateCard key={state.slug} state={state as any} variant="compact" />
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <p className="text-india-navy-light/70 mb-4">
              Coming soon: Andhra Pradesh, Karnataka, Tamil Nadu, Maharashtra, Kerala, Rajasthan, Goa, and all 28 remaining states & UTs
            </p>
            <Link href="/states">
              <Button variant="outline">Notify Me When States Launch</Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Travel Planner CTA */}
      <section className="py-20 bg-india-navy">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-india-saffron via-india-terracotta to-india-navy p-8 sm:p-12 md:p-16 text-center">
            <div className="relative z-10 max-w-3xl mx-auto">
              <Sparkles className="w-12 h-12 text-white/90 mx-auto mb-6" />
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
                Plan Your Perfect Journey
              </h2>
              <p className="text-white/80 text-lg mb-8">
                Create multi-day itineraries with route visualization, budget tracking, and collaborative planning. 
                Your adventure starts here.
              </p>
              <Link href="/planner">
                <Button size="lg" variant="secondary" className="gap-2">
                  <MapPin className="w-5 h-5" />
                  Start Planning Free
                </Button>
              </Link>
            </div>
            
            {/* Decorative elements */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
              <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl animate-pulse" />
              <div className="absolute bottom-0 left-0 w-72 h-72 bg-india-saffron/10 rounded-full blur-3xl animate-pulse delay-1000" />
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter / Trust Section */}
      <section id="newsletter" className="py-16 bg-white border-t border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            <div className="text-center md:text-left">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-india-navy mb-2">
                Ready to Explore?
              </h3>
              <p className="text-india-navy-light/70">
                Join thousands of travelers discovering India's hidden gems. Get personalized recommendations, travel guides, and exclusive itineraries.
              </p>
            </div>
            <div className="md:col-span-2">
              <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto md:mx-0" action="/newsletter" method="POST">
                <label htmlFor="email" className="sr-only">Email address</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  required
                  className="flex-1 px-6 py-4 rounded-xl border border-gray-200 bg-white text-india-navy placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-india-saffron focus:border-transparent"
                />
                <Button type="submit" className="whitespace-nowrap px-8">
                  Subscribe
                  <ArrowRight className="w-4 h-4" />
                </Button>
              </form>
              <p className="text-center md:text-left text-sm text-gray-500 mt-3">
                No spam. Unsubscribe anytime. <a href="/privacy" className="text-india-saffron hover:underline">Privacy Policy</a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}