import { Metadata } from 'next'
import Link from 'next/link'
import { MapPin, Heart, Users, Globe, Award, BookOpen, Zap, Shield, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'

export const metadata: Metadata = {
  title: 'About Us - Explore India',
  description: 'Learn about Explore India - your comprehensive travel guide to discovering every corner of India. Our mission, team, and story.',
}

const stats = [
  { icon: MapPin, label: 'States & UTs Covered', value: '36', description: 'All states and union territories' },
  { icon: Heart, label: 'Destinations Listed', value: '500+', description: 'And growing every day' },
  { icon: Users, label: 'Happy Travelers', value: '50K+', description: 'Who planned trips with us' },
  { icon: Award, label: 'Verified Information', value: '95%+', description: 'Accuracy guarantee' },
]

const features = [
  { icon: BookOpen, title: 'Comprehensive Guides', description: 'Detailed information on every destination including history, practical tips, best time to visit, and how to reach.' },
  { icon: MapPin, title: 'Interactive Maps', description: 'Visualize your journey with interactive maps showing destinations, routes, and nearby attractions.' },
  { icon: Zap, title: 'Smart Trip Planner', description: 'Create multi-day itineraries with drag-and-drop ease, budget tracking, and route optimization.' },
  { icon: Shield, title: 'Verified Information', description: 'Every piece of practical information is verified through official sources with citation tracking.' },
  { icon: Globe, title: 'Multi-language Support', description: 'Content available in English, Hindi, and regional languages for better accessibility.' },
  { icon: Heart, title: 'Community Driven', description: 'Real traveler reviews, photos, and tips from our growing community of explorers.' },
]

const team = [
  { name: 'Rajesh Kumar', role: 'Founder & CEO', bio: 'Former Google engineer turned travel entrepreneur. Explored 28 Indian states.', avatar: 'RK' },
  { name: 'Priya Sharma', role: 'Head of Content', bio: 'Travel writer & historian. Author of "Hidden Temples of South India".', avatar: 'PS' },
  { name: 'Amit Patel', role: 'CTO', bio: 'Full-stack developer. Built scalable systems at Flipkart & Swiggy.', avatar: 'AP' },
  { name: 'Anjali Reddy', role: 'Community Manager', bio: 'Travel photographer & community builder. Visited 400+ destinations.', avatar: 'AR' },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="relative bg-gradient-to-br from-india-navy via-india-navy/90 to-india-terracotta/50 text-white">
        <div className="absolute inset-0 bg-[url('/pattern.svg')] opacity-5" />
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center max-w-4xl mx-auto">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-india-saffron/20 text-india-saffron text-sm font-medium mb-6">
              <Heart className="w-4 h-4" />
              <span>Built with love for Incredible India</span>
            </span>
            <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold mb-6">
              Discover Every Corner{' '}
              <span className="text-india-saffron">of India</span>
            </h1>
            <p className="text-xl sm:text-2xl text-india-navy-light/90 mb-10 max-w-2xl mx-auto">
              Your comprehensive travel companion for exploring India&apos;s diverse landscapes,
              rich heritage, and hidden gems. From ancient temples to pristine beaches,
              we help you plan unforgettable journeys.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/explore">
                <Button size="lg" className="gap-2">
                  <MapPin className="w-5 h-5" />
                  Start Exploring
                </Button>
              </Link>
              <Link href="/planner">
                <Button variant="outline" size="lg" className="border-white/30 text-white hover:bg-white/10 gap-2">
                  <Zap className="w-5 h-5" />
                  Plan Your Trip
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="font-display text-4xl font-bold text-india-navy mb-6">
                Our Mission
              </h2>
              <div className="prose prose-india text-india-navy-light space-y-4">
                <p className="text-lg">
                  India is not just a country—it&apos;s a continent of experiences. With 36 states and union territories,
                  700+ districts, and thousands of years of history, planning a trip can be overwhelming.
                </p>
                <p>
                  <strong>Explore India</strong> was born from a simple idea: what if there was one place where you could
                  find accurate, verified, and beautifully presented information about every destination in India?
                </p>
                <p>
                  We&apos;re building the most comprehensive, trustworthy, and inspiring travel platform for India.
                  Whether you&apos;re a solo backpacker, a family on vacation, a history enthusiast, or a spiritual seeker,
                  our platform helps you discover, plan, and experience the best of India.
                </p>
              </div>
            </div>
            <div className="bg-gradient-to-br from-india-saffron/10 to-india-terracotta/10 rounded-3xl p-8">
              <div className="grid grid-cols-2 gap-6">
                {stats.map((stat, i) => (
                  <div key={i} className="text-center">
                    <div className="w-14 h-14 mx-auto mb-4 rounded-xl flex items-center justify-center bg-white/50">
                      <stat.icon className="w-7 h-7 text-india-saffron" />
                    </div>
                    <div className="font-display text-3xl font-bold text-india-navy">{stat.value}</div>
                    <div className="text-sm text-india-navy font-medium mt-1">{stat.label}</div>
                    <div className="text-xs text-gray-500 mt-1">{stat.description}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold text-india-navy mb-4">
              Why Choose Explore India?
            </h2>
            <p className="text-india-navy-light/70 text-lg max-w-2xl mx-auto">
              We go beyond basic listings to provide a complete travel planning experience
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, i) => (
              <Card key={i} className="p-6 hover:shadow-lg transition-shadow h-full">
                <div className="w-12 h-12 rounded-xl bg-india-saffron/10 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-india-saffron" />
                </div>
                <h3 className="font-semibold text-india-navy mb-2">{feature.title}</h3>
                <p className="text-india-navy-light/70">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold text-india-navy mb-4">
              Meet Our Team
            </h2>
            <p className="text-india-navy-light/70 text-lg max-w-2xl mx-auto">
              Passionate travelers, technologists, and storytellers building India&apos;s best travel platform
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <Card key={i} className="p-6 text-center">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-india-saffron to-india-terracota mx-auto mb-4 flex items-center justify-center text-white font-bold text-2xl">
                  {member.avatar}
                </div>
                <h3 className="font-semibold text-india-navy">{member.name}</h3>
                <p className="text-sm text-india-saffron font-medium mb-2">{member.role}</p>
                <p className="text-sm text-gray-500">{member.bio}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-india-navy">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-display text-4xl font-bold text-white mb-4">
              Our Values
            </h2>
            <p className="text-india-navy-light/70 text-lg max-w-2xl mx-auto">
              Principles that guide everything we build
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Shield, title: 'Accuracy First', description: 'Every piece of information is verified through official sources. We cite our sources and track verification status.' },
              { icon: Heart, title: 'Traveler-Centric', description: 'We build for real travelers. No fake reviews, no paid placements, no hidden agendas. Just honest, useful information.' },
              { icon: Globe, title: 'Inclusive India', description: 'We celebrate all of India—every state, every culture, every language. No region is too small, no story too niche.' },
            ].map((value, i) => (
              <div key={i} className="text-center p-6">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-white/5 flex items-center justify-center">
                  <value.icon className="w-8 h-8 text-india-saffron" />
                </div>
                <h3 className="font-display text-xl font-bold text-white mb-2">{value.title}</h3>
                <p className="text-india-navy-light/70">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-r from-india-saffron via-india-terracotta to-india-navy">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-4xl font-bold text-white mb-4">
            Ready to Explore?
          </h2>
          <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
            Join thousands of travelers discovering India&apos;s hidden gems. Start your journey today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/explore">
              <Button size="lg" variant="secondary" className="gap-2">
                <MapPin className="w-5 h-5" />
                Start Exploring
              </Button>
            </Link>
            <Link href="/planner">
              <Button size="lg" className="bg-white text-india-navy hover:bg-gray-100 gap-2">
                <Zap className="w-5 h-5" />
                Plan Your Trip
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Footer Note */}
      <section className="py-12 bg-gray-50 border-t border-gray-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-gray-500 mb-4">
            <strong>Explore India</strong> is an independent travel information platform. We are not affiliated with any government agency or tourism board.
            All information is verified from official sources and user contributions.
          </p>
          <div className="flex items-center justify-center gap-6 text-sm text-gray-400">
            <Link href="/contact" className="hover:text-india-saffron">Contact Us</Link>
            <Link href="/privacy" className="hover:text-india-saffron">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-india-saffron">Terms of Service</Link>
            <Link href="/faq" className="hover:text-india-saffron">FAQ</Link>
          </div>
        </div>
      </section>
    </div>
  )
}