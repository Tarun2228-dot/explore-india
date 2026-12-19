'use client'

import { useState } from 'react'
import { Mail, MapPin, Phone, MessageSquare, Send, Loader2, CheckCircle, AlertCircle } from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { Card } from '@/components/ui/Card'
import { Textarea } from '@/components/ui/Input'
import { Select } from '@/components/ui/Input'
import { cn } from '@/lib/utils/cn'

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'hello@exploreindia.com', href: 'mailto:hello@exploreindia.com' },
  { icon: Phone, label: 'Phone', value: '+91 40 1234 5678', href: 'tel:+914012345678' },
  { icon: MapPin, label: 'Office', value: 'Hyderabad, Telangana, India', href: null },
]

const faqs = [
  {
    q: 'How do I report incorrect information?',
    a: 'Click the "Report Issue" button on any destination page, or email us at corrections@exploreindia.com with the destination name and details.',
  },
  {
    q: 'Can I contribute photos or content?',
    a: 'Yes! We welcome contributions. Email contribute@exploreindia.com with your photos, destination info, or travel guides. We credit all contributors.',
  },
  {
    q: 'Is the information verified?',
    a: 'We verify practical information (entry fees, timings, transport) through official sources. Each field shows a verification status. Historical/cultural info is researched from reputable sources.',
  },
  {
    q: 'How do I save destinations or create itineraries?',
    a: 'Create a free account to save favorites, build itineraries, and access your travel plans across devices.',
  },
]

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    setErrorMessage('')

    try {
      // In production, this would call an API endpoint
      await new Promise(resolve => setTimeout(resolve, 1000))
      setStatus('success')
      setFormData({ name: '', email: '', subject: '', message: '' })
    } catch {
      setStatus('error')
      setErrorMessage('Failed to send message. Please try again or email us directly.')
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero */}
      <section className="bg-gradient-to-br from-india-navy via-india-navy/90 to-india-terracotta/50 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="font-display text-4xl sm:text-5xl font-bold mb-4">
              Get in Touch
            </h1>
            <p className="text-xl text-india-navy-light/90">
              Have questions, suggestions, or want to contribute? We&apos;d love to hear from you!
            </p>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Info */}
          <div className="lg:col-span-1 space-y-6">
            <Card className="p-6">
              <h2 className="font-display text-2xl font-bold text-india-navy mb-6">Contact Information</h2>
              <div className="space-y-6">
                {contactInfo.map((item, i) => (
                  <a
                    key={i}
                    href={item.href}
                    className="flex items-start gap-4 p-4 rounded-xl bg-gray-50 hover:bg-india-saffron/5 transition-colors"
                    target={item.href?.startsWith('mailto:') ? '_blank' : undefined}
                    rel={item.href?.startsWith('mailto:') ? 'noopener noreferrer' : undefined}
                  >
                    <div className="w-10 h-10 rounded-lg bg-india-saffron/10 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-india-saffron" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">{item.label}</p>
                      <p className="font-medium text-india-navy">{item.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </Card>

            <Card className="p-6">
              <h2 className="font-display text-2xl font-bold text-india-navy mb-6">Quick Links</h2>
              <div className="space-y-3">
                {[
                  { label: 'Report an Issue', href: '/report', icon: AlertCircle },
                  { label: 'Contribute Content', href: '/contribute', icon: MessageSquare },
                  { label: 'Press & Media', href: '/press', icon: MessageSquare },
                  { label: 'Partnerships', href: '/partnerships', icon: MessageSquare },
                  { label: 'Careers', href: '/careers', icon: MessageSquare },
                ].map((item, i) => (
                  <a
                    key={i}
                    href={item.href}
                    className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <item.icon className="w-5 h-5 text-gray-400" />
                    <span className="text-india-navy font-medium">{item.label}</span>
                  </a>
                ))}
              </div>
            </Card>

            <Card className="p-6 bg-gradient-to-br from-india-saffron/10 to-india-terracotta/10">
              <h2 className="font-display text-2xl font-bold text-india-navy mb-4">We&apos;re Hiring!</h2>
              <p className="text-india-navy-light/80 mb-4">
                Join our mission to make India&apos;s incredible destinations accessible to everyone.
              </p>
              <Button variant="outline" className="border-white/30 text-white hover:bg-white/10">
                View Open Positions
              </Button>
            </Card>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <Card className="p-6">
              <h2 className="font-display text-2xl font-bold text-india-navy mb-6">Send us a Message</h2>

              {status === 'success' && (
                <div className="mb-6 p-4 rounded-xl bg-green-50 border border-green-200 flex items-center gap-3">
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-green-800">Message Sent!</p>
                    <p className="text-sm text-green-700">Thank you for reaching out. We&apos;ll get back to you within 24-48 hours.</p>
                  </div>
                </div>
              )}

              {status === 'error' && (
                <div className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 flex items-center gap-3">
                  <AlertCircle className="w-6 h-6 text-red-600 flex-shrink-0" />
                  <div>
                    <p className="font-medium text-red-800">Something went wrong</p>
                    <p className="text-sm text-red-700">{errorMessage}</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <Input
                    label="Your Name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                  <Input
                    label="Email Address"
                    type="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>

                <Select
                  label="Subject"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  options={[
                    { value: 'general', label: 'General Inquiry' },
                    { value: 'correction', label: 'Report Incorrect Information' },
                    { value: 'contribute', label: 'Contribute Content/Photos' },
                    { value: 'partnership', label: 'Partnership Inquiry' },
                    { value: 'press', label: 'Press & Media' },
                    { value: 'technical', label: 'Technical Issue' },
                    { value: 'other', label: 'Other' },
                  ]}
                  required
                />

                <Textarea
                  label="Message"
                  placeholder="Tell us how we can help..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  rows={6}
                  required
                />

                <Button type="submit" disabled={status === 'loading'} className="w-full md:w-auto" icon={status === 'loading' ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}>
                  {status === 'loading' ? 'Sending...' : 'Send Message'}
                </Button>
              </form>
            </Card>
          </div>
        </div>

        {/* FAQ Section */}
        <section className="mt-16">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl font-bold text-india-navy mb-4">Frequently Asked Questions</h2>
            <p className="text-india-navy-light/70">Quick answers to common questions</p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {faqs.map((faq, i) => (
              <Card key={i} className="p-6">
                <h3 className="font-semibold text-india-navy mb-2">{faq.q}</h3>
                <p className="text-india-navy-light/70">{faq.a}</p>
              </Card>
            ))}
          </div>

          <div className="mt-8 text-center">
            <p className="text-india-navy-light/70 mb-4">Didn&apos;t find your answer?</p>
            <a href="mailto:hello@exploreindia.com" className="text-india-saffron hover:underline font-medium">
              Email us directly →
            </a>
          </div>
        </section>
      </main>
    </div>
  )
}