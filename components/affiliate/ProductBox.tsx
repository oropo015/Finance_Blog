import { ExternalLink, Star, CircleCheck as CheckCircle } from 'lucide-react';
import { trackAffiliateClick } from '@/lib/tracking';

interface Props {
  name: string;
  description: string;
  ctaLabel?: string;
  href: string;
  badge?: string;
  rating?: number; // 1-5
  features?: string[];
  imageUrl?: string;
}

export default function ProductBox({
  name,
  description,
  ctaLabel = 'Learn More',
  href,
  badge,
  rating,
  features = [],
  imageUrl,
}: Props) {
  return (
    <div className="my-8 border border-gray-200 rounded-2xl overflow-hidden bg-white shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start gap-5 p-6">
        {imageUrl && (
          <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-gray-50 border border-gray-100">
            <img src={imageUrl} alt={name} className="w-full h-full object-contain" />
          </div>
        )}
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap mb-1">
            <h3 className="text-base font-bold text-gray-900">{name}</h3>
            {badge && (
              <span className="inline-flex items-center gap-1 bg-green-100 text-green-700 text-xs font-semibold px-2.5 py-0.5 rounded-full">
                {badge}
              </span>
            )}
          </div>
          {rating !== undefined && (
            <div className="flex items-center gap-1 mb-2">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-3.5 h-3.5 ${i < Math.round(rating) ? 'fill-amber-400 text-amber-400' : 'text-gray-200'}`}
                />
              ))}
              <span className="text-xs text-gray-500 ml-1">{rating.toFixed(1)}</span>
            </div>
          )}
          <p className="text-sm text-gray-600 leading-relaxed">{description}</p>
          {features.length > 0 && (
            <ul className="mt-3 space-y-1">
              {features.map((f) => (
                <li key={f} className="flex items-center gap-2 text-xs text-gray-600">
                  <CheckCircle className="w-3.5 h-3.5 text-green-600 flex-shrink-0" />
                  {f}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="px-6 pb-6">
        <a
          href={href}
          target="_blank"
          rel="nofollow sponsored noopener noreferrer"
          onClick={() => trackAffiliateClick(name, href)}
          className="inline-flex items-center gap-2 bg-green-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-green-800 transition-colors"
        >
          {ctaLabel}
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
        <p className="text-[10px] text-gray-400 mt-2">
          We may earn a commission if you click this link, at no extra cost to you.
        </p>
      </div>
    </div>
  );
}
