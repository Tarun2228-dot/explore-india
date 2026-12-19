'use client'

import { useState, ReactNode } from 'react'
import Link from 'next/link'
import { Menu, X, Search, MapPin, Heart, User, LogOut, LayoutDashboard } from 'lucide-react'
import { cn } from '@/lib/utils/cn'
import { Button } from '@/components/ui/Button'
import { SimpleDropdown, DropdownItem, DropdownDivider } from '@/components/ui/Dropdown'
import { Avatar } from '@/components/ui/Avatar'

const navigation = [
  { name: 'Home', href: '/' },
  { name: 'Explore India', href: '/explore' },
  { name: 'States & UTs', href: '/states' },
  { name: 'Temples', href: '/category/TEMPLE' },
  { name: 'Historical Places', href: '/category/HISTORICAL_MONUMENT' },
  { name: 'Nature & Wildlife', href: '/category/FOREST_WILDLIFE' },
  { name: 'Waterfalls', href: '/category/WATERFALL' },
  { name: 'Hidden Gems', href: '/category/HIDDEN_GEM' },
  { name: 'Travel Planner', href: '/planner' },
  { name: 'About Us', href: '/about' },
  { name: 'Contact', href: '/contact' },
]

export function Header({ user }: { user?: { name?: string | null; email?: string; image?: string; role?: string } | null }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      window.location.href = `/search?q=${encodeURIComponent(searchQuery.trim())}`
    }
  }

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-gray-100">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8" aria-label="Main navigation">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2" aria-label="Explore India Home">
              <svg className="w-8 h-8 text-india-saffron" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
              <span className="font-display text-xl font-bold text-india-navy">Explore India</span>
            </Link>

            <div className="hidden md:flex md:gap-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  className="px-3 py-2 rounded-lg text-sm font-medium text-gray-600 hover:text-india-saffron hover:bg-india-saffron/10 transition-colors"
                >
                  {item.name}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-4">
            <form onSubmit={handleSearch} className="hidden sm:flex relative" role="search">
              <label htmlFor="header-search" className="sr-only">Search destinations</label>
              <input
                id="header-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search destinations, states, temples..."
                className="w-64 pl-10 pr-4 py-2 rounded-xl border border-gray-200 bg-white text-sm text-india-navy placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-india-saffron focus:border-transparent"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" aria-hidden="true" />
            </form>

            <Button variant="ghost" size="sm" className="hidden sm:flex items-center gap-2" onClick={() => setSearchOpen(true)}>
              <Search className="w-5 h-5" />
              <span>Search</span>
            </Button>

            {user ? (
              <SimpleDropdown
                trigger={
                  <Button variant="ghost" size="sm" className="flex items-center gap-2">
                    <Avatar src={user.image} name={user.name} size="sm" />
                    <span className="hidden sm:block">{user.name || 'Account'}</span>
                  </Button>
                }
                align="right"
              >
                <DropdownItem icon={<LayoutDashboard className="w-4 h-4" />} onClick={() => window.location.href = '/dashboard'}>
                  Dashboard
                </DropdownItem>
                <DropdownItem icon={<Heart className="w-4 h-4" />} onClick={() => window.location.href = '/dashboard/favorites'}>
                  Favorites
                </DropdownItem>
                {user.role === 'ADMIN' || user.role === 'EDITOR' && (
                  <>
                    <DropdownDivider />
                    <DropdownItem icon={<LayoutDashboard className="w-4 h-4" />} onClick={() => window.location.href = '/admin'}>
                      Admin Panel
                    </DropdownItem>
                  </>
                )}
                <DropdownDivider />
                <DropdownItem icon={<LogOut className="w-4 h-4" />} onClick={() => window.location.href = '/api/auth/signout'} danger>
                  Sign Out
                </DropdownItem>
              </SimpleDropdown>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <Button variant="ghost" size="sm" onClick={() => window.location.href = '/login'}>
                  Sign In
                </Button>
                <Button size="sm" onClick={() => window.location.href = '/register'}>
                  Get Started
                </Button>
              </div>
            )}

            <button
              className="md:hidden p-2 rounded-lg text-gray-600 hover:bg-gray-100"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {mobileMenuOpen && (
        <div id="mobile-menu" className="md:hidden py-4 border-t border-gray-100 animate-slide-up">
          <form onSubmit={handleSearch} className="mb-4" role="search">
            <label htmlFor="mobile-search" className="sr-only">Search destinations</label>
            <div className="relative">
              <input
                id="mobile-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search destinations, states, temples..."
                className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-india-saffron"
              />
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            </div>
          </form>
          <div className="flex flex-col gap-1">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="px-3 py-3 rounded-lg text-base font-medium text-gray-600 hover:text-india-saffron hover:bg-india-saffron/10 transition-colors"
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.name}
              </Link>
            ))}
          </div>
          {!user && (
            <div className="mt-4 flex flex-col gap-2">
              <Button variant="outline" className="w-full" onClick={() => window.location.href = '/login'}>
                Sign In
              </Button>
              <Button className="w-full" onClick={() => window.location.href = '/register'}>
                Get Started
              </Button>
            </div>
          )}
        </div>
      )}

      {searchOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm animate-fade-in" onClick={() => setSearchOpen(false)}>
          <div className="fixed top-20 left-1/2 -translate-x-1/2 w-full max-w-2xl px-4 animate-scale-in" onClick={(e) => e.stopPropagation()}>
            <form onSubmit={handleSearch} className="bg-white rounded-2xl shadow-xl p-4">
              <label htmlFor="modal-search" className="sr-only">Search destinations</label>
              <div className="relative">
                <input
                  id="modal-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search destinations, states, temples, historical places..."
                  className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 bg-white text-lg focus:outline-none focus:ring-2 focus:ring-india-saffron"
                  autoFocus
                />
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-6 h-6 text-gray-400" />
              </div>
              <p className="mt-3 text-center text-sm text-gray-500">Press Enter to search or Escape to close</p>
            </form>
          </div>
        </div>
      )}
    </header>
  )
}