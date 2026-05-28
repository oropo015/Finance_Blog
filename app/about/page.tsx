import { Metadata } from 'next';
import Link from 'next/link';
import { Shield, BookOpen, Target, TrendingUp } from 'lucide-react';

export const metadata: Metadata = {
  title: 'About Us — AssetClip Finance',
  description: 'Learn about AssetClip Finance — our mission to provide simple, trustworthy, and practical personal finance education for everyone.',
  alternates: { canonical: 'https://fin.assetclip.com/about' },
  openGraph: {
    type: 'website',
    title: 'About Us — AssetClip Finance',
    description: 'Learn about AssetClip Finance — our mission to provide simple, trustworthy, and practical personal finance education for everyone.',
    url: 'https://fin.assetclip.com/about',
  },
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-b from-green-50 to-white py-14 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <nav className="text-xs text-gray-400 mb-6 flex items-center justify-center gap-1.5">
            <Link href="/" className="hover:text-green-700 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-gray-600">About</span>
          </nav>
          <h1 className="text-4xl font-bold text-gray-900 mb-4">About AssetClip Finance</h1>
          <p className="text-lg text-gray-500 leading-relaxed">
            We are on a mission to make personal finance simple, accessible, and actionable for everyone.
          </p>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-14">
        <div className="prose-finance">
          <h2>Who We Are</h2>
          <p>
            AssetClip Finance is a personal finance publication dedicated to helping everyday people understand money better. We publish practical, jargon-free guides on saving, budgeting, investing, and managing debt — written for real people, not financial experts.
          </p>
          <p>
            Our team believes that good financial literacy should not be locked behind expensive advisors or complex textbooks. Everyone deserves access to clear, honest financial education.
          </p>
          <h2>Our Mission</h2>
          <p>
            To demystify personal finance and empower people at every income level to make smarter money decisions — from building their first emergency fund to understanding index funds.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 my-10">
          {[
            {
              icon: <BookOpen className="w-5 h-5 text-green-700" />,
              title: 'Education First',
              desc: 'Every article is written to teach, not to sell. We prioritize clarity over complexity.',
            },
            {
              icon: <Shield className="w-5 h-5 text-green-700" />,
              title: 'Editorial Independence',
              desc: 'Our content is not influenced by advertisers. We write what we believe will help you most.',
            },
            {
              icon: <Target className="w-5 h-5 text-green-700" />,
              title: 'Practical Focus',
              desc: 'We focus on actionable steps you can take today — not abstract theory.',
            },
            {
              icon: <TrendingUp className="w-5 h-5 text-green-700" />,
              title: 'Long-term Thinking',
              desc: 'We help you build lasting financial habits, not chase get-rich-quick schemes.',
            },
          ].map((item) => (
            <div key={item.title} className="bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-sm transition-shadow">
              <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center mb-3">
                {item.icon}
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>

        <div className="bg-green-50 rounded-2xl p-8 border border-green-100 text-center">
          <h2 className="text-xl font-bold text-gray-900 mb-3">Disclaimer</h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            The content on AssetClip Finance is for informational and educational purposes only. It does not constitute financial, investment, legal, or tax advice. Always consult a qualified financial professional before making financial decisions.
          </p>
        </div>

        <div className="mt-10 text-center">
          <p className="text-gray-500 text-sm mb-4">Have a question or want to work with us?</p>
          <Link
            href="/contact"
            className="inline-block bg-green-700 text-white px-6 py-3 rounded-xl font-medium text-sm hover:bg-green-800 transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      </div>
    </div>
  );
}
