import Link from 'next/link';
import { ArrowRight, Download, BookOpen } from 'lucide-react';
import { trackCTAClick } from '@/lib/tracking';

type CTAVariant = 'budget' | 'template' | 'guides';

interface Props {
  variant: CTAVariant;
  href?: string;
  location?: string;
}

const configs: Record<CTAVariant, {
  icon: React.ReactNode;
  eyebrow: string;
  title: string;
  description: string;
  label: string;
  defaultHref: string;
  bg: string;
  buttonBg: string;
}> = {
  budget: {
    icon: <ArrowRight className="w-5 h-5 text-white" />,
    eyebrow: 'Take action today',
    title: 'Start Budgeting Today',
    description: 'Building a budget is the single most impactful step you can take for your financial health.',
    label: 'Read the Budgeting Guide',
    defaultHref: '/blog/how-to-create-a-monthly-budget',
    bg: 'bg-gradient-to-br from-green-700 to-green-800',
    buttonBg: 'bg-white text-green-700 hover:bg-green-50',
  },
  template: {
    icon: <Download className="w-5 h-5 text-white" />,
    eyebrow: 'Free resource',
    title: 'Download a Free Template',
    description: 'Get our ready-to-use budget and savings templates — no spreadsheet skills required.',
    label: 'Download Free Template',
    defaultHref: '/resources',
    bg: 'bg-gradient-to-br from-teal-700 to-teal-800',
    buttonBg: 'bg-white text-teal-700 hover:bg-teal-50',
  },
  guides: {
    icon: <BookOpen className="w-5 h-5 text-white" />,
    eyebrow: 'Keep learning',
    title: 'Read Related Guides',
    description: 'Explore more practical articles on budgeting, saving, debt, and building wealth.',
    label: 'Browse All Guides',
    defaultHref: '/blog',
    bg: 'bg-gradient-to-br from-gray-800 to-gray-900',
    buttonBg: 'bg-white text-gray-900 hover:bg-gray-50',
  },
};

export default function CTABlock({ variant, href, location = 'page' }: Props) {
  const c = configs[variant];
  const target = href || c.defaultHref;

  return (
    <div className={`my-10 rounded-2xl px-6 py-8 md:px-10 text-center ${c.bg}`}>
      <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center mx-auto mb-4">
        {c.icon}
      </div>
      <p className="text-xs font-bold uppercase tracking-widest text-white/60 mb-2">{c.eyebrow}</p>
      <h3 className="text-xl font-bold text-white mb-2">{c.title}</h3>
      <p className="text-white/70 text-sm leading-relaxed mb-6 max-w-sm mx-auto">{c.description}</p>
      <Link
        href={target}
        onClick={() => trackCTAClick(c.label, location)}
        className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-colors ${c.buttonBg}`}
      >
        {c.label} <ArrowRight className="w-4 h-4" />
      </Link>
    </div>
  );
}
