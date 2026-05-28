import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description: 'Read the AssetClip Finance terms of service before using our website.',
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-b from-green-50 to-white py-12 px-4">
        <div className="max-w-3xl mx-auto">
          <nav className="text-xs text-gray-400 mb-4 flex items-center gap-1.5">
            <Link href="/" className="hover:text-green-700 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-gray-600">Terms of Service</span>
          </nav>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Terms of Service</h1>
          <p className="text-sm text-gray-400">Last updated: April 2026</p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-10">
        <div className="prose-finance space-y-8">
          <section>
            <h2>Acceptance of Terms</h2>
            <p>
              By accessing or using fin.assetclip.com (&quot;the Site&quot;), you agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use the Site.
            </p>
          </section>
          <section>
            <h2>Use of Content</h2>
            <p>
              All content on this Site is for informational and educational purposes only. You may not reproduce, distribute, or commercially exploit our content without prior written permission.
            </p>
          </section>
          <section>
            <h2>Not Financial Advice</h2>
            <p>
              The information provided on AssetClip Finance does not constitute financial, investment, tax, or legal advice. Always consult a qualified financial advisor before making any financial decisions.
            </p>
          </section>
          <section>
            <h2>Accuracy of Information</h2>
            <p>
              We strive to keep all content accurate and up to date, but we make no warranties regarding the completeness, accuracy, or timeliness of the information.
            </p>
          </section>
          <section>
            <h2>Links to Third-Party Sites</h2>
            <p>
              Our Site may contain links to third-party websites. We are not responsible for the content or terms of those sites. Links do not imply endorsement.
            </p>
          </section>
          <section>
            <h2>Limitation of Liability</h2>
            <p>
              To the fullest extent permitted by law, AssetClip Finance shall not be liable for any indirect, incidental, or consequential damages arising from your use of the Site.
            </p>
          </section>
          <section>
            <h2>Modifications</h2>
            <p>
              We reserve the right to update these Terms at any time. Continued use of the Site after changes constitutes acceptance of the revised terms.
            </p>
          </section>
          <section>
            <h2>Contact</h2>
            <p>
              For questions about these Terms, please reach out via our{' '}
              <Link href="/contact" className="text-green-700 underline hover:text-green-800">
                contact page
              </Link>
              .
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
