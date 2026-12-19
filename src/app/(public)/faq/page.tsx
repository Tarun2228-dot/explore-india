'use client'

import { ChevronDown, Search, CheckCircle, MapPin, Clock, Heart, Bookmark, Shield, Globe, Mail, User, Settings } from 'lucide-react'
import { useState } from 'react'
import { cn } from '@/lib/utils/cn'

const faqs = [
  {
    category: 'Getting Started',
    items: [
      {
        q: 'What is Explore India?',
        a: 'Explore India is a comprehensive travel discovery and planning platform for exploring every corner of India. We provide detailed destination guides, interactive maps, trip planning tools, and verified travel information for all 36 states and union territories.',
      },
      {
        q: 'Do I need an account to use the platform?',
        a: 'No! You can browse destinations, search, and view guides without an account. Creating a free account unlocks features like saving favorites, building itineraries, syncing across devices, and personalized recommendations.',
      },
      {
        q: 'Is Explore India free to use?',
        a: 'Yes, all core features are free. We may introduce optional premium features in the future, but the destination database, search, and trip planner will remain free.',
      },
      {
        q: 'Which regions are covered?',
        a: 'We cover all 36 Indian states and union territories. Telangana is our first fully launched state with 33 districts and 20+ detailed destinations. Other states are being added progressively.',
      },
    ],
  },
  {
    category: 'Destinations & Information',
    items: [
      {
        q: 'How accurate is the information?',
        a: 'We verify practical information (entry fees, timings, transport options) through official sources like tourism boards, ASI, and government portals. Each field shows a verification status: Verified ✅, Unverified ⚠️, Outdated 🔄, or Pending ⏳. Historical and cultural information is researched from reputable sources.',
      },
      {
        q: 'Can I report incorrect information?',
        a: 'Yes! Click the "Report Issue" button on any destination page, or email corrections@exploreindia.com. Our team reviews reports and updates information promptly.',
      },
      {
        q: 'How often is information updated?',
        a: 'We continuously update content. Practical information is re-verified periodically. Major updates (new destinations, seasonal changes) are prioritized. The "Last Verified" date is shown on each destination page.',
      },
      {
        q: 'Are photos authentic?',
        a: 'Most photos are sourced from official tourism boards, ASI, or verified contributors. Some placeholder images from Unsplash are used for destinations pending authentic photography. All images are credited.',
      },
      {
        q: 'What are "Hidden Gems"?',
        a: 'Hidden Gems are lesser-known, off-the-beaten-path destinations that offer unique experiences away from crowds. They&apos;re marked with a 💎 badge and often have limited facilities but exceptional authenticity.',
      },
    ],
  },
  {
    category: 'Trip Planner',
    items: [
      {
        q: 'How does the trip planner work?',
        a: 'Create multi-day itineraries by adding destinations, custom stops, and notes. Drag to reorder, set timings, and see route visualizations. The planner calculates travel times, distances, and total duration automatically.',
      },
      {
        q: 'Can I share my itinerary?',
        a: 'Yes! Generate a shareable link to send to travel companions. They can view the itinerary without an account. Collaborative editing is coming soon.',
      },
      {
        q: 'Does the planner book hotels or transport?',
        a: 'No, we&apos;re a planning tool, not a booking platform. We provide information on nearby accommodations and transport options, but you book directly with providers.',
      },
      {
        q: 'Can I export my itinerary?',
        a: 'Yes, export as PDF, JSON, or shareable link. Offline access to your plans is available via the mobile app (coming soon).',
      },
      {
        q: 'Is there a mobile app?',
        a: 'Our web app is fully responsive and works great on mobile. Native iOS and Android apps are in development.',
      },
    ],
  },
  {
    category: 'Account & Privacy',
    items: [
      {
        q: 'How do I delete my account?',
        a: 'Go to Settings → Account → Delete Account. This permanently removes all your data. You can also email privacy@exploreindia.com for assistance.',
      },
      {
        q: 'What data do you collect?',
        a: 'We collect account info (name, email), preferences, saved favorites, itineraries, and usage analytics. See our Privacy Policy for details. We never sell your data.',
      },
      {
        q: 'Can I use Google to sign in?',
        a: 'Yes! We support Google OAuth for quick, secure sign-in. You can also use email/password.',
      },
      {
        q: 'How do I reset my password?',
        a: 'Click "Forgot Password" on the login page. You&apos;ll receive a secure reset link via email.',
      },
    ],
  },
  {
    category: 'Contributing & Community',
    items: [
      {
        q: 'How can I contribute?',
        a: 'We welcome photos, destination info, travel guides, and corrections. Email contribute@exploreindia.com. All contributors are credited on destination pages.',
      },
      {
        q: 'Can I write travel guides?',
        a: 'Yes! We publish community travel guides. Submit your draft to guides@exploreindia.com. Our editorial team reviews and publishes quality submissions.',
      },
      {
        q: 'Are there community features?',
        a: 'Currently you can save favorites and share itineraries. Reviews, forums, and traveler connections are planned for future releases.',
      },
    ],
  },
  {
    category: 'Technical',
    items: [
      {
        q: 'Which browsers are supported?',
        a: 'Modern browsers: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+. For best experience, keep your browser updated.',
      },
      {
        q: 'Does it work offline?',
        a: 'Basic destination pages cache for offline viewing. Full offline support for saved itineraries is planned for the mobile app.',
      },
      {
        q: 'Is there an API?',
        a: 'A public API for developers is in our roadmap. Contact api@exploreindia.com for early access or partnership inquiries.',
      },
      {
        q: 'How do I report a bug?',
        a: 'Use the "Report Issue" button in the footer or email bugs@exploreindia.com with details (browser, steps to reproduce, screenshots).',
      },
    ],
  },
]

export default function FAQPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [openCategory, setOpenCategory] = useState<string | null>(faqs[0].category)

  const filteredFaqs = faqs.map(cat => ({
    ...cat,
    items: cat.items.filter(item =>
      item.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.a.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(cat => cat.items.length > 0)

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-br from-india-navy via-india-navy/90 to-india-terracotta/50 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <h1 className="font-display text-4xl sm:text-5xl font-bold mb-4">Frequently Asked Questions</h1>
          <p className="text-xl text-india-navy-light/90 max-w-2xl">
            Quick answers to common questions. Can&apos;t find what you need? <a href="/contact" className="underline hover:text-india-saffron">Contact us</a>
          </p>
        </div>
      </section>

      <main className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12">
        {/* Search */}
        <div className="mb-8">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="search"
              placeholder="Search questions..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 rounded-xl border border-gray-200 bg-white text-india-navy placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-india-saffron focus:border-transparent text-lg"
            />
          </div>
        </div>

        {/* Categories */}
        <div className="space-y-6">
          {filteredFaqs.map((category) => (
            <div key={category.category} className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
              <button
                onClick={() => setOpenCategory(openCategory === category.category ? null : category.category)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
              >
                <h2 className="font-display text-xl font-bold text-india-navy flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-india-saffron/10 flex items-center justify-center text-india-saffron">
                    {category.category === 'Getting Started' && <MapPin className="w-5 h-5" />}
                    {category.category === 'Destinations & Information' && <Shield className="w-5 h-5" />}
                    {category.category === 'Trip Planner' && <Clock className="w-5 h-5" />}
                    {category.category === 'Account & Privacy' && <User className="w-5 h-5" />}
                    {category.category === 'Contributing & Community' && <Heart className="w-5 h-5" />}
                    {category.category === 'Technical' && <Settings className="w-5 h-5" />}
                  </span>
                  {category.category}
                </h2>
                <ChevronDown
                  className={cn('w-5 h-5 text-gray-400 transition-transform', openCategory === category.category && 'rotate-180')}
                />
              </button>

              {openCategory === category.category && (
                <div className="px-6 pb-6 border-t border-gray-100 animate-slide-up">
                  <div className="space-y-4 pt-4">
                    {category.items.map((item, i) => (
                      <details key={i} className="group">
                        <summary className="flex items-start gap-3 p-4 rounded-xl bg-gray-50 hover:bg-india-saffron/5 cursor-pointer list-none">
                          <CheckCircle className="w-5 h-5 text-india-saffron flex-shrink-0 mt-0.5" />
                          <span className="font-medium text-india-navy">{item.q}</span>
                          <ChevronDown className={cn('w-5 h-5 text-gray-400 flex-shrink-0 transition-transform', 'group-open:rotate-180')} />
                        </summary>
                        <div className="px-7 pb-4 text-india-navy-light/80 leading-relaxed animate-slide-up">
                          {item.a}
                        </div>
                      </details>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Still need help? */}
        <div className="mt-12 p-8 rounded-2xl bg-gradient-to-r from-india-saffron via-india-terracotta to-india-navy text-center text-white">
          <h3 className="font-display text-2xl font-bold mb-3">Still Need Help?</h3>
          <p className="text-white/80 mb-6 max-w-xl mx-auto">
            Can&apos;t find your answer? Our team is here to help. Reach out and we&apos;ll get back to you within 24 hours.
          </p>
          <a href="/contact" className="inline-flex items-center gap-2 px-6 py-3 bg-white text-india-navy rounded-xl font-medium hover:bg-gray-100 transition-colors">
            <Mail className="w-5 h-5" />
            Contact Support
          </a>
        </div>
      </main>
    </div>
  )
}