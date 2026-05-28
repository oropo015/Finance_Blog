import { Metadata } from 'next';
import Link from 'next/link';
import { Calculator, TrendingUp, CreditCard, DollarSign, PiggyBank, Landmark, ChartBar as BarChart3, Receipt } from 'lucide-react';
import { ALL_TOOLS, TOOL_CATEGORIES, getToolsByCategory } from '@/lib/tools/data';

export const metadata: Metadata = {
  title: 'Free Financial Calculators & Money Tools | AssetClip Finance',
  description: 'Explore 45+ free financial calculators covering budgeting, savings, debt payoff, loans, credit, income, investing, and taxes. No sign-up required.',
  alternates: { canonical: 'https://fin.assetclip.com/tools' },
};

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  budgeting: Calculator,
  savings: PiggyBank,
  debt: CreditCard,
  loan: Landmark,
  credit: BarChart3,
  income: DollarSign,
  investment: TrendingUp,
  tax: Receipt,
};

const CATEGORY_COLORS: Record<string, string> = {
  budgeting: 'bg-blue-50 text-blue-700 border-blue-100',
  savings: 'bg-green-50 text-green-700 border-green-100',
  debt: 'bg-red-50 text-red-700 border-red-100',
  loan: 'bg-amber-50 text-amber-700 border-amber-100',
  credit: 'bg-teal-50 text-teal-700 border-teal-100',
  income: 'bg-emerald-50 text-emerald-700 border-emerald-100',
  investment: 'bg-cyan-50 text-cyan-700 border-cyan-100',
  tax: 'bg-orange-50 text-orange-700 border-orange-100',
};

const CATEGORY_ICON_COLORS: Record<string, string> = {
  budgeting: 'bg-blue-100 text-blue-700',
  savings: 'bg-green-100 text-green-700',
  debt: 'bg-red-100 text-red-700',
  loan: 'bg-amber-100 text-amber-700',
  credit: 'bg-teal-100 text-teal-700',
  income: 'bg-emerald-100 text-emerald-700',
  investment: 'bg-cyan-100 text-cyan-700',
  tax: 'bg-orange-100 text-orange-700',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  name: 'Free Financial Calculators',
  description: '45+ free financial calculators for budgeting, savings, debt, loans, credit, income, investing, and taxes.',
  url: 'https://fin.assetclip.com/tools',
};

export default function ToolsPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="min-h-screen bg-white">
        {/* Hero */}
        <div className="bg-gradient-to-b from-green-50 to-white pt-12 pb-10 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-4">
              <Calculator className="w-3.5 h-3.5" />
              {ALL_TOOLS.length} Free Calculators
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight mb-4">
              Financial Calculators & Money Tools
            </h1>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto leading-relaxed">
              Free, no-signup calculators for every financial decision — from building your first budget to planning your retirement.
            </p>
          </div>
        </div>

        {/* Category sections */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-20 space-y-16">
          {TOOL_CATEGORIES.map((cat) => {
            const tools = getToolsByCategory(cat.slug);
            const Icon = CATEGORY_ICONS[cat.slug] || Calculator;
            const iconColor = CATEGORY_ICON_COLORS[cat.slug] || 'bg-gray-100 text-gray-700';

            return (
              <section key={cat.slug} id={cat.slug}>
                <div className="flex items-center gap-4 mb-6">
                  <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${iconColor}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900">{cat.label}</h2>
                    <p className="text-sm text-gray-500">{cat.description}</p>
                  </div>
                  <span className="ml-auto text-xs text-gray-400 font-medium">{tools.length} tools</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {tools.map((tool) => (
                    <Link
                      key={tool.slug}
                      href={`/tools/${tool.slug}`}
                      className="group bg-white border border-gray-200 rounded-2xl p-5 hover:border-green-300 hover:shadow-md transition-all duration-200"
                    >
                      <div className="flex items-start gap-3">
                        <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5 ${iconColor}`}>
                          <Calculator className="w-4 h-4" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="font-semibold text-gray-900 text-sm leading-snug group-hover:text-green-700 transition-colors mb-1">
                            {tool.shortTitle}
                          </h3>
                          <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">{tool.description}</p>
                        </div>
                      </div>
                      <div className="mt-3 pt-3 border-t border-gray-100">
                        <span className="text-xs font-semibold text-green-700 group-hover:text-green-800 transition-colors">
                          Use calculator →
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            );
          })}
        </div>

        {/* CTA */}
        <div className="bg-green-700 py-12 px-4">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-2xl font-bold text-white mb-3">Get personalized money tips in your inbox</h2>
            <p className="text-green-100 mb-6 text-sm">Join thousands of readers getting practical finance guides every week. Free.</p>
            <Link href="/#newsletter" className="inline-block bg-white text-green-700 font-semibold px-6 py-3 rounded-xl hover:bg-green-50 transition-colors text-sm">
              Subscribe Free
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
