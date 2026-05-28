import { ExternalLink, Check, X } from 'lucide-react';
import { trackAffiliateClick } from '@/lib/tracking';

export interface ComparisonProduct {
  name: string;
  href: string;
  ctaLabel?: string;
  badge?: string;
  features: Record<string, boolean | string>;
  price?: string;
  recommended?: boolean;
}

interface Props {
  title?: string;
  products: ComparisonProduct[];
  featureLabels: Record<string, string>;
}

export default function ComparisonTable({ title, products, featureLabels }: Props) {
  const keys = Object.keys(featureLabels);

  return (
    <div className="my-8 rounded-2xl border border-gray-200 overflow-hidden bg-white shadow-sm">
      {title && (
        <div className="px-6 py-4 border-b border-gray-100 bg-gray-50">
          <h3 className="text-sm font-bold text-gray-900">{title}</h3>
        </div>
      )}
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-gray-100">
              <th className="text-left px-5 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wide w-36">
                Feature
              </th>
              {products.map((p) => (
                <th key={p.name} className={`px-5 py-3 text-center ${p.recommended ? 'bg-green-50' : ''}`}>
                  <div className="flex flex-col items-center gap-1">
                    {p.recommended && (
                      <span className="text-[10px] font-semibold text-green-700 bg-green-100 px-2 py-0.5 rounded-full uppercase tracking-wide">
                        Recommended
                      </span>
                    )}
                    <span className={`text-sm font-bold ${p.recommended ? 'text-green-800' : 'text-gray-900'}`}>
                      {p.name}
                    </span>
                    {p.price && <span className="text-xs text-gray-500">{p.price}</span>}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {keys.map((key, i) => (
              <tr key={key} className={`border-b border-gray-50 ${i % 2 === 0 ? 'bg-white' : 'bg-gray-50/50'}`}>
                <td className="px-5 py-3 text-xs font-medium text-gray-600">{featureLabels[key]}</td>
                {products.map((p) => {
                  const val = p.features[key];
                  return (
                    <td key={p.name} className={`px-5 py-3 text-center ${p.recommended ? 'bg-green-50/50' : ''}`}>
                      {typeof val === 'boolean' ? (
                        val ? (
                          <Check className="w-4 h-4 text-green-600 mx-auto" />
                        ) : (
                          <X className="w-4 h-4 text-gray-300 mx-auto" />
                        )
                      ) : (
                        <span className="text-xs text-gray-700">{val}</span>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
            <tr className="bg-white">
              <td className="px-5 py-4" />
              {products.map((p) => (
                <td key={p.name} className={`px-5 py-4 text-center ${p.recommended ? 'bg-green-50/50' : ''}`}>
                  <a
                    href={p.href}
                    target="_blank"
                    rel="nofollow sponsored noopener noreferrer"
                    onClick={() => trackAffiliateClick(p.name, p.href)}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-colors ${
                      p.recommended
                        ? 'bg-green-700 text-white hover:bg-green-800'
                        : 'border border-gray-200 text-gray-700 hover:border-green-300 hover:text-green-700'
                    }`}
                  >
                    {p.ctaLabel || 'Visit'} <ExternalLink className="w-3 h-3" />
                  </a>
                </td>
              ))}
            </tr>
          </tbody>
        </table>
      </div>
      <p className="text-[10px] text-gray-400 px-5 pb-4">
        We may earn a commission on purchases made through our links, at no extra cost to you.
      </p>
    </div>
  );
}
