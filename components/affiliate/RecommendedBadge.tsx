import { Award, ExternalLink } from 'lucide-react';
import { trackAffiliateClick } from '@/lib/tracking';

interface Props {
  label?: string;
  name: string;
  href: string;
  description?: string;
}

export default function RecommendedBadge({ label = 'Our Pick', name, href, description }: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="nofollow sponsored noopener noreferrer"
      onClick={() => trackAffiliateClick(name, href)}
      className="inline-flex items-center gap-3 bg-green-50 border border-green-200 text-green-800 px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-green-100 hover:border-green-300 transition-colors group"
    >
      <Award className="w-4 h-4 text-green-600 flex-shrink-0" />
      <span>
        <span className="text-[10px] font-bold uppercase tracking-wide text-green-600 block leading-none mb-0.5">
          {label}
        </span>
        <span className="font-semibold">{name}</span>
        {description && <span className="text-green-700 font-normal"> — {description}</span>}
      </span>
      <ExternalLink className="w-3.5 h-3.5 flex-shrink-0 opacity-60 group-hover:opacity-100 transition-opacity" />
    </a>
  );
}
