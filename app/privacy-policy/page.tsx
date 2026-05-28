import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'Read the AssetClip Finance privacy policy to understand how we collect, use, and protect your information.',
};

export default function PrivacyPolicyPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-b from-green-50 to-white py-12 px-4">
        <div className="max-w-3xl mx-auto">
          <nav className="text-xs text-gray-400 mb-4 flex items-center gap-1.5">
            <Link href="/" className="hover:text-green-700 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-gray-600">Privacy Policy</span>
          </nav>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Privacy Policy</h1>
          <p className="text-sm text-gray-400">Last updated: April 2026</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <div className="prose-finance space-y-8">
          <section>
            <h2>Introduction</h2>
            <p>
              AssetClip Finance (&quot;we,&quot; &quot;us,&quot; or &quot;our&quot;) operates the website fin.assetclip.com. This Privacy Policy explains what information we collect, how we use it, and your rights regarding your data. By using our site, you agree to the practices described here.
            </p>
          </section>
          <section>
            <h2>Information We Collect</h2>
            <h3>Information You Provide</h3>
            <ul>
              <li>Email address when you subscribe to our newsletter</li>
              <li>Name and email when you contact us via the contact form</li>
            </ul>
            <h3>Automatically Collected Information</h3>
            <ul>
              <li>Browser type, operating system, and device type</li>
              <li>IP address and general location data</li>
              <li>Pages visited, time spent, and referral sources</li>
              <li>Cookies and similar tracking technologies</li>
            </ul>
          </section>
          <section>
            <h2>How We Use Your Information</h2>
            <ul>
              <li>To send newsletter emails to subscribers</li>
              <li>To respond to contact form submissions</li>
              <li>To analyze and improve our website performance</li>
              <li>To comply with legal obligations</li>
            </ul>
          </section>
          <section>
            <h2>Cookies</h2>
            <p>
              We use cookies to understand how visitors interact with our site. You may disable cookies in your browser settings, though this may affect site functionality.
            </p>
          </section>
          <section>
            <h2>Third-Party Services</h2>
            <p>
              We may use third-party analytics services to help us understand website traffic. These services may collect data as described in their own privacy policies.
            </p>
          </section>
          <section>
            <h2>Your Rights</h2>
            <p>Depending on your location, you may have the right to:</p>
            <ul>
              <li>Access the personal data we hold about you</li>
              <li>Request correction or deletion of your data</li>
              <li>Withdraw consent at any time</li>
              <li>Lodge a complaint with your local data protection authority</li>
            </ul>
          </section>
          <section>
            <h2>Contact</h2>
            <p>
              For privacy-related questions, please contact us at{' '}
              <Link href="/contact" className="text-green-700 underline hover:text-green-800">
                our contact page
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
