import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Wallet, PiggyBank, CreditCard, TrendingUp, CircleCheck as CheckCircle, BookOpen, Shield } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Start Here — Your Personal Finance Roadmap',
  description: 'New to personal finance? Follow these four steps to build a solid money foundation: budgeting, saving, debt payoff, and understanding credit.',
  alternates: { canonical: 'https://fin.assetclip.com/start-here' },
};

const steps = [
  {
    num: '01',
    icon: Wallet,
    color: 'bg-green-50 text-green-700 border-green-200',
    iconBg: 'bg-green-700',
    title: 'Build Your Budget',
    tagline: 'Know where your money goes',
    description:
      'A budget is the foundation of every healthy financial plan. It shows you exactly how much is coming in, how much is going out, and where changes are possible.',
    why: 'Without a budget, overspending is easy to miss. With one, every decision becomes intentional.',
    actions: [
      'List your monthly income (after tax)',
      'Write down all your fixed expenses (rent, utilities, subscriptions)',
      'Track variable spending (food, entertainment, transport)',
      'Identify areas to cut back',
    ],
    links: [
      { href: '/blog/how-to-create-a-monthly-budget', label: 'How to Create a Monthly Budget' },
      { href: '/category/budgeting', label: 'Browse Budgeting Guides' },
    ],
  },
  {
    num: '02',
    icon: PiggyBank,
    color: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    iconBg: 'bg-emerald-700',
    title: 'Build Your Emergency Fund',
    tagline: 'Protect yourself from the unexpected',
    description:
      'An emergency fund is 3–6 months of living expenses saved in an easily accessible account. It stops a bad day from becoming a financial disaster.',
    why: 'Without savings, any unexpected expense — a car repair, medical bill, or job loss — leads straight to debt.',
    actions: [
      'Start with a $1,000 starter emergency fund',
      'Open a separate high-yield savings account',
      'Automate a small transfer each payday',
      'Build toward 3–6 months of expenses over time',
    ],
    links: [
      { href: '/blog/emergency-fund-how-much-should-you-save', label: 'How Much to Save for Emergencies' },
      { href: '/blog/simple-ways-to-save-money', label: 'Simple Ways to Save Money' },
      { href: '/category/saving-money', label: 'Browse Saving Money Guides' },
    ],
  },
  {
    num: '03',
    icon: CreditCard,
    color: 'bg-teal-50 text-teal-700 border-teal-200',
    iconBg: 'bg-teal-700',
    title: 'Pay Down Debt',
    tagline: 'Eliminate what holds you back',
    description:
      'High-interest debt is one of the biggest obstacles to building wealth. Every dollar of interest you pay is money that could be invested or saved.',
    why: 'A single credit card balance at 20% interest costs more over time than almost any investment can earn.',
    actions: [
      'List every debt with its balance, rate, and minimum payment',
      'Choose avalanche (highest rate first) or snowball (smallest balance first)',
      'Pay more than the minimum on your target debt',
      'Avoid taking on new high-interest debt',
    ],
    links: [
      { href: '/blog/how-to-pay-off-debt-faster', label: 'How to Pay Off Debt Faster' },
      { href: '/category/debt-management', label: 'Browse Debt Management Guides' },
    ],
  },
  {
    num: '04',
    icon: TrendingUp,
    color: 'bg-green-50 text-green-800 border-green-200',
    iconBg: 'bg-green-800',
    title: 'Understand Your Credit Score',
    tagline: 'Manage the number that follows you',
    description:
      'Your credit score affects loan approvals, interest rates, and even some job applications. Understanding what moves it up or down puts you in control.',
    why: 'A good credit score can save thousands in interest over the lifetime of a mortgage or car loan.',
    actions: [
      'Check your current score for free (no account needed)',
      'Make every payment on time — payment history is the biggest factor',
      'Keep credit card utilization below 30%',
      'Avoid opening too many accounts at once',
    ],
    links: [
      { href: '/blog/what-is-a-credit-score', label: 'What Is a Credit Score?' },
      { href: '/category/credit-scores', label: 'Browse Credit Score Guides' },
    ],
  },
];

const nextSteps = [
  { icon: TrendingUp, href: '/category/beginner-investing', label: 'Start Investing', desc: 'Learn how to put your savings to work' },
  { icon: BookOpen, href: '/blog', label: 'Browse All Guides', desc: 'Hundreds of practical finance articles' },
  { icon: PiggyBank, href: '/resources', label: 'Free Templates', desc: 'Download budget and savings trackers' },
];

export default function StartHerePage() {
  return (
    <div className="min-h-screen bg-white">

      {/* Hero */}
      <section className="bg-gradient-to-b from-green-50 to-white pt-14 pb-12 px-4 text-center">
        <div className="max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5">
            <Shield className="w-3.5 h-3.5" />
            Your Personal Finance Foundation
          </div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight mb-4">
            Start Here — Build a Strong<br className="hidden sm:block" /> Money Foundation
          </h1>
          <p className="text-gray-500 text-base leading-relaxed max-w-xl mx-auto">
            Not sure where to begin with personal finance? These four steps are the building blocks every healthy financial life is built on. Start from step 1 and work your way through.
          </p>
        </div>
      </section>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 pb-20">

        {/* Steps */}
        <div className="space-y-12 pt-4">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <div key={step.num} className="relative">
                {/* Connector line */}
                {i < steps.length - 1 && (
                  <div className="absolute left-6 top-20 w-0.5 h-full bg-gray-100 -z-10 hidden sm:block" aria-hidden="true" />
                )}

                <div className="bg-white border border-gray-100 rounded-2xl p-7 shadow-sm hover:shadow-md transition-shadow">
                  {/* Step header */}
                  <div className="flex items-start gap-5 mb-5">
                    <div className={`w-12 h-12 ${step.iconBg} rounded-2xl flex items-center justify-center flex-shrink-0 shadow-sm`}>
                      <Icon className="w-5 h-5 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Step {i + 1}</span>
                        <span className="text-xs text-gray-300">·</span>
                        <span className="text-xs font-medium text-gray-500">{step.tagline}</span>
                      </div>
                      <h2 className="text-xl font-bold text-gray-900">{step.title}</h2>
                    </div>
                  </div>

                  <p className="text-gray-600 text-sm leading-relaxed mb-4">{step.description}</p>

                  {/* Why it matters */}
                  <div className="bg-green-50 border border-green-100 rounded-xl px-4 py-3 mb-5">
                    <p className="text-xs font-semibold text-green-700 mb-1 uppercase tracking-wide">Why it matters</p>
                    <p className="text-sm text-green-800 leading-relaxed">{step.why}</p>
                  </div>

                  {/* Action checklist */}
                  <div className="mb-5">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Where to start</p>
                    <ul className="space-y-2">
                      {step.actions.map((action) => (
                        <li key={action} className="flex items-start gap-2.5 text-sm text-gray-700">
                          <CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0 mt-0.5" />
                          {action}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Links */}
                  <div className="pt-4 border-t border-gray-100">
                    <div className="flex flex-wrap gap-2">
                      {step.links.map((link) => (
                        <Link
                          key={link.href}
                          href={link.href}
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-green-700 hover:text-green-800 bg-green-50 hover:bg-green-100 px-3 py-1.5 rounded-lg transition-colors"
                        >
                          {link.label} <ArrowRight className="w-3.5 h-3.5" />
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* What's Next */}
        <div className="mt-16 text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-gray-400 mb-2">You completed the foundation</p>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">What&apos;s Next?</h2>
          <p className="text-gray-500 text-sm mb-8">
            Once you have a budget, emergency fund, reduced debt, and good credit — it&apos;s time to start building wealth.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {nextSteps.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className="group bg-white border border-gray-100 rounded-2xl p-5 hover:border-green-200 hover:shadow-sm transition-all text-center"
                >
                  <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center mx-auto mb-3 group-hover:bg-green-100 transition-colors">
                    <Icon className="w-5 h-5 text-green-700" />
                  </div>
                  <p className="text-sm font-bold text-gray-900 mb-1">{item.label}</p>
                  <p className="text-xs text-gray-500">{item.desc}</p>
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
