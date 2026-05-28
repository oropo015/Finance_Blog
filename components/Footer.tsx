import Link from 'next/link';
import { TrendingUp, Twitter, Youtube, Rss } from 'lucide-react';
import NewsletterSection from '@/components/NewsletterSection';

const topicLinks = [
  { href: '/category/budgeting',          label: 'Budgeting' },
  { href: '/category/saving-money',       label: 'Saving Money' },
  { href: '/category/debt-management',    label: 'Debt Management' },
  { href: '/category/credit-scores',      label: 'Credit Scores' },
  { href: '/category/beginner-investing', label: 'Beginner Investing' },
  { href: '/category/side-income',        label: 'Side Income' },
  { href: '/category/money-tools',        label: 'Money Tools' },
];

const popularPosts = [
  { href: '/blog/how-to-create-a-monthly-budget',   label: 'How to Create a Monthly Budget' },
  { href: '/blog/emergency-fund-how-much-should-you-save', label: 'How Much Should You Save for Emergencies?' },
  { href: '/blog/how-to-pay-off-debt-faster',       label: 'How to Pay Off Debt Faster' },
  { href: '/blog/what-is-a-credit-score',           label: 'What Is a Credit Score?' },
  { href: '/blog/beginner-investing-guide',         label: 'Beginner Investing Guide' },
];

const companyLinks = [
  { href: '/about',          label: 'About Us' },
  { href: '/start-here',     label: 'Start Here' },
  { href: '/resources',      label: 'Free Resources' },
  { href: '/blog',           label: 'All Articles' },
  { href: '/contact',        label: 'Contact' },
  { href: '/privacy-policy', label: 'Privacy Policy' },
  { href: '/terms',          label: 'Terms of Service' },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-gray-950 text-gray-400">
      {/* Newsletter strip */}
      <div className="border-b border-gray-800/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
          <NewsletterSection />
        </div>
      </div>

      {/* Main footer columns */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-14 pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-4 group">
              <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-4 h-4 text-white" strokeWidth={2.5} />
              </div>
              <div className="leading-tight">
                <span className="font-bold text-white text-base">AssetClip</span>
                <span className="font-bold text-green-400 text-base"> Finance</span>
              </div>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed mb-5">
              Simple, beginner-friendly guides on budgeting, saving, debt, credit, and investing. Built for real people making real money decisions.
            </p>

            {/* Social placeholders */}
            <div className="flex items-center gap-3">
              <a
                href="#"
                aria-label="Twitter"
                className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center text-gray-500 hover:bg-gray-700 hover:text-gray-300 transition-colors"
              >
                <Twitter className="w-3.5 h-3.5" />
              </a>
              <a
                href="#"
                aria-label="YouTube"
                className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center text-gray-500 hover:bg-gray-700 hover:text-gray-300 transition-colors"
              >
                <Youtube className="w-3.5 h-3.5" />
              </a>
              <a
                href="/sitemap.xml"
                aria-label="RSS Feed"
                className="w-8 h-8 bg-gray-800 rounded-lg flex items-center justify-center text-gray-500 hover:bg-gray-700 hover:text-gray-300 transition-colors"
              >
                <Rss className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Topics */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-wide">Topics</h3>
            <ul className="space-y-2.5">
              {topicLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-gray-400 hover:text-green-400 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Posts */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-wide">Popular Articles</h3>
            <ul className="space-y-2.5">
              {popularPosts.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-gray-400 hover:text-green-400 transition-colors leading-snug block">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-4 uppercase tracking-wide">Company</h3>
            <ul className="space-y-2.5">
              {companyLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-sm text-gray-400 hover:text-green-400 transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-gray-800 pt-8 space-y-3">
          <p className="text-xs text-gray-600 leading-relaxed text-center max-w-3xl mx-auto">
            <strong className="text-gray-500">Disclaimer:</strong> AssetClip Finance provides educational content only and does not provide financial, investment, legal, or tax advice. All content is for informational purposes only. Always consult a qualified financial professional before making any financial decisions.
          </p>
          <p className="text-xs text-gray-600 leading-relaxed text-center max-w-3xl mx-auto">
            <strong className="text-gray-500">Affiliate Disclosure:</strong> Some links on this site are affiliate links. We may earn a commission if you make a purchase, at no extra cost to you. We only recommend products and services we believe provide genuine value.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
            <p className="text-xs text-gray-600">
              &copy; {year} AssetClip Finance. All rights reserved.
            </p>
            <p className="text-xs text-gray-700">
              fin.assetclip.com &mdash; Finance education &amp; guides
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
