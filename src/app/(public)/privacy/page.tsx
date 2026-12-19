import { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Privacy Policy - Explore India',
  description: 'Explore India&apos;s privacy policy. Learn how we collect, use, and protect your personal information.',
}

const lastUpdated = 'December 19, 2024'

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-gradient-to-br from-india-navy via-india-navy/90 to-india-terracotta/50 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
          <h1 className="font-display text-4xl sm:text-5xl font-bold mb-4">Privacy Policy</h1>
          <p className="text-xl text-india-navy-light/90">Last updated: {lastUpdated}</p>
        </div>
      </section>

      <main className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-12 prose prose-india">
        <p className="lead text-india-navy-light">
          Welcome to Explore India. We respect your privacy and are committed to protecting your personal data.
          This privacy policy explains how we collect, use, and safeguard your information when you use our platform.
        </p>

        <h2>1. Information We Collect</h2>
        <h3>Personal Information</h3>
        <ul>
          <li>Account details: name, email, password (hashed), profile picture</li>
          <li>Travel preferences: favorite categories, travel style, budget range</li>
          <li>Saved data: favorites, itineraries, recently viewed destinations</li>
        </ul>
        <h3>Automatically Collected</h3>
        <ul>
          <li>Usage data: pages visited, time spent, search queries, filters used</li>
          <li>Device information: browser type, operating system, IP address, location (approximate)</li>
          <li>Cookies and similar technologies for analytics and personalization</li>
        </ul>

        <h2>2. How We Use Your Information</h2>
        <ul>
          <li>Provide and improve our travel planning services</li>
          <li>Personalize your experience (recommendations, saved preferences)</li>
          <li>Send important updates, security alerts, and optional newsletters</li>
          <li>Analyze usage patterns to improve the platform</li>
          <li>Prevent fraud, abuse, and ensure platform security</li>
          <li>Comply with legal obligations</li>
        </ul>

        <h2>3. Data Sharing</h2>
        <p>We do not sell your personal information. We may share data with:</p>
        <ul>
          <li>Service providers (hosting, analytics, email) under strict confidentiality agreements</li>
          <li>Legal authorities when required by law</li>
          <li>Business partners only with your explicit consent</li>
        </ul>

        <h2>4. Your Rights</h2>
        <p>You have the right to:</p>
        <ul>
          <li>Access and download your data</li>
          <li>Correct inaccurate information</li>
          <li>Request deletion of your account and data</li>
          <li>Opt-out of marketing communications</li>
          <li>Object to certain processing activities</li>
          <li>Data portability</li>
        </ul>
        <p>To exercise these rights, email <code>privacy@exploreindia.com</code>.</p>

        <h2>5. Data Security</h2>
        <p>We implement appropriate technical and organizational measures including encryption, secure authentication, regular security audits, and access controls. However, no internet transmission is 100% secure.</p>

        <h2>6. Data Retention</h2>
        <p>We retain your data while your account is active or as needed to provide services. You can request deletion at any time. Anonymized analytics data may be retained longer.</p>

        <h2>7. Cookies</h2>
        <p>We use essential cookies for authentication and functionality, analytics cookies to understand usage, and preference cookies for personalization. You can manage cookies in your browser settings.</p>

        <h2>8. Third-Party Links</h2>
        <p>Our platform may link to external websites (tourism boards, hotels, transport providers). We are not responsible for their privacy practices.</p>

        <h2>9. Children&apos;s Privacy</h2>
        <p>Our service is not directed to children under 13. We do not knowingly collect children&apos;s personal information. Parents can contact us to request deletion.</p>

        <h2>10. International Transfers</h2>
        <p>Your data may be processed in countries other than India. We ensure adequate protection through standard contractual clauses or equivalent safeguards.</p>

        <h2>11. Changes to This Policy</h2>
        <p>We may update this policy. Material changes will be notified via email or platform notice. Continued use constitutes acceptance.</p>

        <h2>12. Contact Us</h2>
        <p>For privacy questions or to exercise your rights:</p>
        <ul>
          <li>Email: <code>privacy@exploreindia.com</code></li>
          <li>Address: Hyderabad, Telangana, India</li>
        </ul>

        <hr className="my-8" />
        <p className="text-sm text-gray-500">
          This policy is effective as of {lastUpdated}. For the most current version, visit this page.
        </p>
      </main>
    </div>
  )
}