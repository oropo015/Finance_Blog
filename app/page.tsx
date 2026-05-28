import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight, BookOpen, TrendingUp, Shield, Target, PiggyBank,
  CreditCard, DollarSign, Wrench, Wallet, ChevronRight,
} from 'lucide-react';
import { supabase, Post, Category } from '@/lib/supabase';
import PostCard from '@/components/PostCard';
import NewsletterSection from '@/components/NewsletterSection';
import SearchBar from '@/components/SearchBar';

export const metadata: Metadata = {
  title: 'AssetClip Finance — Simple Finance Guides for Smarter Money Decisions',
  description: 'Learn how to budget, save, manage debt, understand credit, and build better money habits with clear beginner-friendly guides.',
  alternates: { canonical: 'https://fin.assetclip.com' },
  openGraph: {
    type: 'website',
    url: 'https://fin.assetclip.com',
    title: 'AssetClip Finance — Simple Finance Guides',
    description: 'Learn how to budget, save, manage debt, understand credit, and build better money habits with clear beginner-friendly guides.',
  },
};

async function getFeaturedPosts(): Promise<Post[]> {
  const { data } = await supabase
    .from('posts')
    .select('*, categories(*), profiles(*)')
    .eq('status', 'published')
    .eq('is_featured', true)
    .order('published_at', { ascending: false })
    .limit(3);
  return (data as Post[]) || [];
}

async function getLatestPosts(): Promise<Post[]> {
  const { data } = await supabase
    .from('posts')
    .select('*, categories(*), profiles(*)')
    .eq('status', 'published')
    .order('published_at', { ascending: false })
    .limit(6);
  return (data as Post[]) || [];
}

async function getCategories(): Promise<Category[]> {
  const { data } = await supabase
    .from('categories')
    .select('*')
    .order('name', { ascending: true });
  return data || [];
}

const categoryMeta: Record<string, { icon: React.ReactNode; color: string }> = {
  'budgeting':           { icon: <Wallet className="w-5 h-5" />,     color: 'bg-green-50 text-green-700 border-green-100' },
  'saving-money':        { icon: <PiggyBank className="w-5 h-5" />,  color: 'bg-emerald-50 text-emerald-700 border-emerald-100' },
  'debt-management':     { icon: <CreditCard className="w-5 h-5" />, color: 'bg-teal-50 text-teal-700 border-teal-100' },
  'credit-scores':       { icon: <TrendingUp className="w-5 h-5" />, color: 'bg-green-50 text-green-800 border-green-100' },
  'beginner-investing':  { icon: <BookOpen className="w-5 h-5" />,   color: 'bg-lime-50 text-lime-700 border-lime-100' },
  'side-income':         { icon: <DollarSign className="w-5 h-5" />, color: 'bg-emerald-50 text-emerald-800 border-emerald-100' },
  'money-tools':         { icon: <Wrench className="w-5 h-5" />,     color: 'bg-teal-50 text-teal-800 border-teal-100' },
};

const startHereCards = [
  { title: 'Create a Budget', desc: 'Build a monthly budget that fits your lifestyle and actually sticks.', href: '/blog/how-to-create-a-monthly-budget', icon: <Wallet className="w-5 h-5 text-green-700" /> },
  { title: 'Build an Emergency Fund', desc: 'Save 3–6 months of expenses as a safety net for life\'s surprises.', href: '/blog/emergency-fund-how-much-should-you-save', icon: <Shield className="w-5 h-5 text-green-700" /> },
  { title: 'Pay Down Debt', desc: 'Use proven strategies to eliminate debt step by step without burning out.', href: '/blog/how-to-pay-off-debt-faster', icon: <CreditCard className="w-5 h-5 text-green-700" /> },
  { title: 'Understand Credit Scores', desc: 'Learn what affects your credit and how to improve it over time.', href: '/blog/what-is-a-credit-score', icon: <TrendingUp className="w-5 h-5 text-green-700" /> },
];

const popularTopics = [
  { label: 'How to budget monthly income',      href: '/blog/how-to-create-a-monthly-budget' },
  { label: 'Best ways to save money fast',       href: '/blog/simple-ways-to-save-money' },
  { label: 'How emergency funds work',           href: '/blog/emergency-fund-how-much-should-you-save' },
  { label: 'How to pay off credit card debt',    href: '/blog/how-to-pay-off-debt-faster' },
  { label: 'How to improve your credit score',   href: '/blog/what-is-a-credit-score' },
  { label: 'Beginner investing basics',          href: '/blog/beginner-investing-guide' },
  { label: 'Side income ideas',                  href: '/blog/side-income-ideas-from-home' },
  { label: 'Money management tools',             href: '/blog/best-money-tools-personal-finances' },
];

export default async function HomePage() {
  const [featuredPosts, latestPosts, categories] = await Promise.all([
    getFeaturedPosts(),
    getLatestPosts(),
    getCategories(),
  ]);

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'AssetClip Finance',
    url: 'https://fin.assetclip.com',
    description: 'Simple, beginner-friendly finance guides for budgeting, saving, debt, credit, and investing.',
    potentialAction: {
      '@type': 'SearchAction',
      target: { '@type': 'EntryPoint', urlTemplate: 'https://fin.assetclip.com/blog?q={search_term_string}' },
      'query-input': 'required name=search_term_string',
    },
  };

  const orgSchema = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'AssetClip Finance',
    url: 'https://fin.assetclip.com',
    logo: 'https://fin.assetclip.com/og-default.png',
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />

      <div className="min-h-screen">
        {/* ── Hero ── */}
        <section className="bg-gradient-to-b from-green-50 to-white pt-16 pb-20 px-4">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-6">
              <Shield className="w-3.5 h-3.5" />
              Educational Finance Content
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-5">
              Simple Finance Guides for{' '}
              <span className="text-green-700">Smarter Money</span> Decisions
            </h1>
            <p className="text-lg text-gray-500 leading-relaxed mb-8 max-w-xl mx-auto">
              Learn how to budget, save, manage debt, understand credit, and build better money habits with clear beginner-friendly guides.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-8">
              <Link
                href="/blog"
                className="flex items-center gap-2 bg-green-700 text-white px-6 py-3 rounded-xl font-medium text-sm hover:bg-green-800 transition-colors"
              >
                Read Latest Guides <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="#topics"
                className="flex items-center gap-2 border border-gray-200 text-gray-700 px-6 py-3 rounded-xl font-medium text-sm hover:border-green-300 hover:text-green-700 transition-colors"
              >
                Explore Money Topics
              </Link>
            </div>
            <SearchBar />
          </div>
        </section>

        <div className="max-w-6xl mx-auto px-4 sm:px-6">

          {/* ── Featured Articles ── */}
          {featuredPosts.length > 0 && (
            <section className="py-14">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-2xl font-bold text-gray-900">Featured Articles</h2>
                  <p className="text-sm text-gray-500 mt-1">Editor-picked guides to get you started</p>
                </div>
                <Link href="/blog" className="flex items-center gap-1.5 text-sm font-medium text-green-700 hover:text-green-800 transition-colors">
                  View all <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {featuredPosts.map((post) => (
                  <PostCard key={post.id} post={post} featured />
                ))}
              </div>
            </section>
          )}

          {/* ── Start Here ── */}
          <section className="py-14 border-t border-gray-100">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
                New to personal finance?
              </div>
              <h2 className="text-2xl font-bold text-gray-900">Start Here</h2>
              <p className="text-gray-500 mt-2 text-sm max-w-lg mx-auto">
                Not sure where to begin? These four steps are the foundation of a healthy financial life.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {startHereCards.map((card, i) => (
                <Link
                  key={card.title}
                  href={card.href}
                  className="group bg-white border border-gray-100 rounded-2xl p-6 hover:border-green-200 hover:shadow-sm transition-all"
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 bg-green-50 rounded-xl flex items-center justify-center">
                      {card.icon}
                    </div>
                    <span className="text-xs font-bold text-green-700 bg-green-50 px-2 py-0.5 rounded-full">
                      Step {i + 1}
                    </span>
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-1.5">{card.title}</h3>
                  <p className="text-xs text-gray-500 leading-relaxed">{card.desc}</p>
                  <div className="flex items-center gap-1 mt-4 text-xs text-green-700 font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                    Read guide <ChevronRight className="w-3.5 h-3.5" />
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* ── Latest + Sidebar ── */}
          <section className="py-14 border-t border-gray-100">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
              <div className="lg:col-span-2">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-gray-900">Latest Guides</h2>
                  <Link href="/blog" className="flex items-center gap-1.5 text-sm font-medium text-green-700 hover:text-green-800 transition-colors">
                    See all <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
                {latestPosts.length > 0 ? (
                  <div>
                    {latestPosts.map((post) => (
                      <PostCard key={post.id} post={post} />
                    ))}
                  </div>
                ) : (
                  <div className="bg-green-50 rounded-2xl p-10 text-center">
                    <p className="text-gray-500 text-sm">Articles coming soon. Stay tuned!</p>
                  </div>
                )}
              </div>

              {/* ── Browse by Topic sidebar ── */}
              <aside id="topics">
                <h2 className="text-xl font-bold text-gray-900 mb-5">Browse by Topic</h2>
                <div className="space-y-2.5">
                  {categories.map((cat) => {
                    const meta = categoryMeta[cat.slug] || { icon: <BookOpen className="w-5 h-5" />, color: 'bg-gray-50 text-gray-700 border-gray-100' };
                    return (
                      <Link
                        key={cat.slug}
                        href={`/category/${cat.slug}`}
                        className={`flex items-center gap-3 p-4 rounded-xl border transition-all hover:shadow-sm group ${meta.color}`}
                      >
                        <div className="flex-shrink-0">{meta.icon}</div>
                        <div className="flex-1 min-w-0">
                          <div className="font-semibold text-sm">{cat.name}</div>
                          {cat.description && (
                            <div className="text-xs opacity-60 mt-0.5 line-clamp-1">{cat.description}</div>
                          )}
                        </div>
                        <ArrowRight className="w-4 h-4 flex-shrink-0 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </Link>
                    );
                  })}
                </div>

                <div className="mt-8 bg-green-50 rounded-2xl p-5 border border-green-100">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-9 h-9 bg-green-700 rounded-full flex items-center justify-center">
                      <Shield className="w-4 h-4 text-white" />
                    </div>
                    <h3 className="font-semibold text-gray-900 text-sm">Our Promise</h3>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    Every article is written with clarity and accuracy in mind. Simple, practical, and free of financial jargon.
                  </p>
                </div>
              </aside>
            </div>
          </section>

          {/* ── Popular Money Topics ── */}
          <section className="py-14 border-t border-gray-100">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900">Popular Money Topics</h2>
              <p className="text-gray-500 mt-2 text-sm">Quick access to the most-read finance guides</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {popularTopics.map((topic) => (
                <Link
                  key={topic.label}
                  href={topic.href}
                  className="flex items-center gap-2.5 px-4 py-3 bg-white border border-gray-100 rounded-xl text-sm text-gray-700 hover:border-green-200 hover:text-green-700 hover:bg-green-50 transition-all group"
                >
                  <ChevronRight className="w-4 h-4 text-green-600 flex-shrink-0 group-hover:translate-x-0.5 transition-transform" />
                  {topic.label}
                </Link>
              ))}
            </div>
          </section>

          {/* ── Newsletter ── */}
          <section className="py-14 border-t border-gray-100">
            <NewsletterSection />
          </section>

          {/* ── Trust Section ── */}
          <section className="py-14 border-t border-gray-100">
            <div className="text-center mb-10">
              <h2 className="text-2xl font-bold text-gray-900">Simple, Educational, and Beginner-Friendly</h2>
              <p className="text-gray-500 mt-2 text-sm max-w-lg mx-auto">
                AssetClip Finance is built for people who want to understand money — not experts who already do.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              {[
                {
                  icon: <BookOpen className="w-5 h-5 text-green-700" />,
                  title: 'Clear & Jargon-Free',
                  desc: 'We explain complex finance concepts in plain, simple language anyone can understand — no finance degree required.',
                },
                {
                  icon: <Target className="w-5 h-5 text-green-700" />,
                  title: 'Actionable Steps',
                  desc: 'Every guide includes practical steps you can apply to your finances today, not abstract theory.',
                },
                {
                  icon: <Shield className="w-5 h-5 text-green-700" />,
                  title: 'Educational Only',
                  desc: 'Our content is for educational purposes only. We do not provide financial advice, and we disclose this clearly on every page.',
                },
              ].map((item) => (
                <div key={item.title} className="bg-white border border-gray-100 rounded-2xl p-6 hover:shadow-sm transition-shadow">
                  <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center mb-4">
                    {item.icon}
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </section>

        </div>
      </div>
    </>
  );
}
