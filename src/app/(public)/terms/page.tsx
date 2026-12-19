import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Terms of Service - Explore India',
  description: 'Explore India&apos;s terms of service. Please read these terms carefully before using our platform.',
}

const lastUpdated = 'December 19, 2024'

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-br from-india-navy via-india-navy/90 to-india-terracotta/50 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <h1 className="font-display text-4xl sm:text-5xl font-bold mb-4">Terms of Service</h1>
          <p className="text-xl text-india-navy-light/90">Last updated: {lastUpdated}</p>
        </div>
      </section>

      <main className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 prose prose-india">
        <p className="lead text-india-navy-light">
          By accessing and using Explore India, you agree to be bound by these Terms of Service.
          If you do not agree, please do not use our platform.
        </p>

        <h2>1. Acceptance of Terms</h2>
        <p>By using Explore India ("the Platform"), you acknowledge that you have read, understood, and agree to be bound by these Terms and our Privacy Policy.</p>

        <h2>2. Use License</h2>
        <p>Subject to these Terms, we grant you a limited, non-exclusive, non-transferable license to access and use the Platform for personal, non-commercial travel planning purposes.</p>

        <h2>3. User Accounts</h2>
        <ul>
          <li>You must provide accurate, current information when creating an account</li>
          <li>You are responsible for maintaining account security and all activities under your account</li>
          <li>You must be at least 13 years old to create an account</li>
          <li>We may suspend or terminate accounts that violate these Terms</li>
        </ul>

        <h2>4. Content</h2>
        <h3>Our Content</h3>
        <p>All content on the Platform (text, images, data, designs) is owned by or licensed to Explore India and protected by intellectual property laws. You may not reproduce, distribute, or create derivative works without permission.</p>
        <h3>User Content</h3>
        <p>You retain ownership of content you submit (reviews, photos, itineraries). By submitting, you grant us a worldwide, royalty-free license to use, display, and distribute your content on the Platform.</p>

        <h2>5. Information Accuracy</h2>
        <p>We strive for accuracy but cannot guarantee all information is current or error-free. Travel information (timings, fees, transport) changes frequently. Always verify with official sources before traveling. We provide verification status indicators for practical information.</p>

        <h2>6. Travel Planning</h2>
        <p>The trip planner and itinerary features are planning tools only. We are not a travel agency and do not book travel arrangements. You are responsible for all bookings, travel decisions, and safety.</p>

        <h2>7. Prohibited Activities</h2>
        <p>You agree not to:</p>
        <ul>
          <li>Violate any laws or regulations</li>
          <li>Scrape, crawl, or extract data systematically</li>
          <li>Interfere with platform security or functionality</li>
          <li>Post false, misleading, or harmful content</li>
          <li>Impersonate others or misrepresent affiliation</li>
          <li>Use the Platform for commercial purposes without permission</li>
        </ul>

        <h2>8. Disclaimers</h2>
        <p><strong>THE PLATFORM IS PROVIDED "AS IS" WITHOUT WARRANTIES OF ANY KIND.</strong> We do not warrant that the Platform will be uninterrupted, error-free, or free of viruses. Travel involves inherent risks; we are not liable for any losses, injuries, or damages arising from your travel decisions.</p>

        <h2>9. Limitation of Liability</h2>
        <p>TO THE MAXIMUM EXTENT PERMITTED BY LAW, EXPLORE INDIA SHALL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, INCLUDING LOSS OF PROFITS, DATA, OR GOODWILL. OUR TOTAL LIABILITY SHALL NOT EXCEED THE AMOUNT YOU PAID TO US IN THE PRIOR 12 MONTHS, OR ₹1,000 IF NOTHING WAS PAID.</p>

        <h2>10. Indemnification</h2>
        <p>You agree to indemnify and hold harmless Explore India from any claims, damages, or expenses arising from your use of the Platform, violation of these Terms, or infringement of third-party rights.</p>

        <h2>11. Termination</h2>
        <p>We may terminate or suspend your access immediately for violations. Upon termination, your license ends, but certain provisions (liability, indemnification) survive.</p>

        <h2>12. Governing Law</h2>
        <p>These Terms are governed by the laws of India. Disputes shall be resolved in the courts of Hyderabad, Telangana.</p>

        <h2>13. Changes</h2>
        <p>We may modify these Terms. Material changes will be notified. Continued use constitutes acceptance.</p>

        <h2>14. Contact</h2>
        <p>Questions about these Terms? Contact us at <code>legal@exploreindia.com</code>.</p>

        <hr className="my-8" />
        <p className="text-sm text-gray-500">
          Effective: {lastUpdated}
        </p>
      </main>
    </div>
  )
}