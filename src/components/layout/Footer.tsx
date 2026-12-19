'use client'

import Link from 'next/link'
import { Facebook, Twitter, Instagram, Youtube, MapPin, Mail, Phone } from 'lucide-react'
import { cn } from '@/lib/utils/cn'

const footerLinks = {
  explore: [
    { name: 'All States & UTs', href: '/states' },
    { name: 'Popular Destinations', href: '/explore' },
    { name: 'Temples', href: '/category/TEMPLE' },
    { name: 'Historical Places', href: '/category/HISTORICAL_MONUMENT' },
    { name: 'Waterfalls', href: '/category/WATERFALL' },
    { name: 'Beaches', href: '/category/BEACH' },
    { name: 'Mountains & Hills', href: '/category/MOUNTAIN_HILL' },
    { name: 'Wildlife & Forests', href: '/category/FOREST_WILDLIFE' },
    { name: 'Hidden Gems', href: '/category/HIDDEN_GEM' },
    { name: 'Travel Planner', href: '/planner' },
  ],
  resources: [
    { name: 'Travel Guides', href: '/guides' },
    { name: 'Itineraries', href: '/itineraries' },
    { name: 'Best Time to Visit', href: '/guides/best-time' },
    { name: 'Photography Tips', href: '/guides/photography' },
    { name: 'Budget Travel', href: '/guides/budget' },
    { name: 'Family Travel', href: '/guides/family' },
    { name: 'Solo Travel', href: '/guides/solo' },
    { name: 'Accessibility', href: '/guides/accessibility' },
  ],
  support: [
    { name: 'About Us', href: '/about' },
    { name: 'Contact', href: '/contact' },
    { name: 'FAQ', href: '/faq' },
    { name: 'Contribute', href: '/contribute' },
    { name: 'Report Issue', href: '/report' },
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' },
    { name: 'Disclaimer', href: '/disclaimer' },
  ],
  connect: [
    { name: 'Newsletter', href: '#newsletter' },
    { name: 'Facebook', href: 'https://facebook.com', external: true },
    { name: 'Twitter', href: 'https://twitter.com', external: true },
    { name: 'Instagram', href: 'https://instagram.com', external: true },
    { name: 'Youtube', href: 'https://youtube.com', external: true },
  ],
}

const socialIcons = {
  Facebook,
  Twitter,
  Instagram,
  Youtube,
}

const indianStates = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat', 'Haryana',
  'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Andaman & Nicobar', 'Chandigarh', 'Dadra & Nagar Haveli', 'Daman & Diu', 'Delhi', 'Jammu & Kashmir',
  'Ladakh', 'Lakshadweep', 'Puducherry'
]

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-india-navy text-white" role="contentinfo">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
          <div className="lg:col-span-2 space-y-6">
            <Link href="/" className="flex items-center gap-2" aria-label="Explore India Home">
              <svg className="w-10 h-10 text-india-saffron" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
              </svg>
              <span className="font-display text-2xl font-bold">Explore India</span>
            </Link>
            <p className="text-india-navy-light/80 max-w-xs">
              Discover every corner of India. Explore destinations, uncover hidden gems, and plan unforgettable journeys across the incredible diversity of our nation.
            </p>
            <div className="flex gap-4">
              {Object.entries(socialIcons).map(([name, Icon]) => (
                <a
                  key={name}
                  href={footerLinks.connect.find(l => l.name === name)?.href || '#'}
                  className="text-india-navy-light/60 hover:text-india-saffron transition-colors"
                  aria-label={name}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 pt-2">
              {indianStates.slice(0, 12).map((state) => (
                <span key={state} className="px-2 py-1 text-xs bg-white/5 rounded-full text-gray-300 hover:text-white hover:bg-white/10 transition-colors">
                  {state}
                </span>
              ))}
            </div>
          </div>

          <nav aria-label="Explore">
            <h3 className="font-semibold text-lg mb-4">Explore</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.explore.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-india-navy-light/70 hover:text-india-saffron transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Resources">
            <h3 className="font-semibold text-lg mb-4">Resources</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.resources.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-india-navy-light/70 hover:text-india-saffron transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Support">
            <h3 className="font-semibold text-lg mb-4">Support</h3>
            <ul className="space-y-3" role="list">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <Link
                    href={link.href}
                    className="text-india-navy-light/70 hover:text-india-saffron transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Us</h3>
            <address className="space-y-3 text-india-navy-light/70 text-sm not-italic">
              <div className="flex items-center gap-3">
                <MapPin className="w-5 h-5 text-india-saffron flex-shrink-0" />
                <span>Hyderabad, Telangana, India</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-india-saffron flex-shrink-0" />
                <a href="mailto:hello@exploreindia.com" className="hover:text-india-saffron transition-colors">hello@exploreindia.com</a>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-india-saffron flex-shrink-0" />
                <a href="tel:+914012345678" className="hover:text-india-saffron transition-colors">+91 40 1234 5678</a>
              </div>
            </address>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-india-navy-light/60 text-sm">
              © {currentYear} Explore India. All rights reserved.
            </p>
            <p className="text-india-navy-light/60 text-sm">
              Made with <span className="text-red-500">♥</span> for Incredible India
            </p>
            <div className="flex items-center gap-4 text-sm">
              <Link href="/privacy" className="text-india-navy-light/60 hover:text-india-saffron transition-colors">Privacy</Link>
              <span className="text-white/20">|</span>
              <Link href="/terms" className="text-india-navy-light/60 hover:text-india-saffron transition-colors">Terms</Link>
              <span className="text-white/20">|</span>
              <Link href="/disclaimer" className="text-india-navy-light/60 hover:text-india-saffron transition-colors">Disclaimer</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}