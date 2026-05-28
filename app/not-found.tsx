import Link from 'next/link';
import { ArrowLeft, ArrowRight, BookOpen, TrendingUp, Wallet, PiggyBank } from 'lucide-react';

const suggestedLinks = [
  { href: '/blog/how-to-create-a-monthly-budget', label: 'How to Create a Monthly Budget', icon: Wallet },
  { href: '/blog/emergency-fund-how-much-should-you-save', label: 'How Much to Save for Emergencies', icon: PiggyBank },
  { href: '/blog/what-is-a-credit-score', label: 'What Is a Credit Score?', icon: TrendingUp },
  { href: '/start-here', label: 'Start Here — Finance Basics', icon: BookOpen },
];

export default function NotFound() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center px-4 py-20">
      <div className="max-w-lg w-full text-center">
        {/* 404 visual */}
        <div className="relative mb-8">
          <div className="text-[120px] font-black text-gray-50 leading-none select-none" aria-hidden="true">
            404
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-16 h-16 bg-green-700 rounded-2xl flex items-center justify-center shadow-lg">
              <TrendingUp className="w-8 h-8 text-white" />
            </div>
          </div>
        </div>

        <h1 className="text-2xl font-bold text-gray-900 mb-3">
          Page Not Found
        </h1>
        <p className="text-gray-500 text-sm leading-relaxed mb-8 max-w-sm mx-auto">
          This page doesn&apos;t exist or may have moved. Let us point you toward something useful instead.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-12">
          <Link
            href="/"
            className="flex items-center gap-2 bg-green-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-green-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Home
          </Link>
          <Link
            href="/blog"
            className="flex items-center gap-2 border border-gray-200 text-gray-700 px-5 py-2.5 rounded-xl text-sm font-medium hover:bg-gray-50 hover:border-gray-300 transition-colors"
          >
            Browse All Articles <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Suggested articles */}
        <div className="text-left">
          <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-4 text-center">
            Popular Articles
          </p>
          <div className="space-y-2">
            {suggestedLinks.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 px-4 py-3 bg-white border border-gray-100 rounded-xl hover:border-green-200 hover:bg-green-50/50 transition-all group"
                >
                  <div className="w-8 h-8 bg-green-50 rounded-lg flex items-center justify-center flex-shrink-0 group-hover:bg-green-100 transition-colors">
                    <Icon className="w-4 h-4 text-green-700" />
                  </div>
                  <span className="text-sm font-medium text-gray-700 group-hover:text-green-700 transition-colors flex-1">
                    {item.label}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-gray-300 group-hover:text-green-600 transition-colors flex-shrink-0" />
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
