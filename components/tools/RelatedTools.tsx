import Link from 'next/link';
import { Calculator, ArrowRight } from 'lucide-react';
import type { ToolConfig } from '@/lib/tools/types';

export default function RelatedTools({ tools }: { tools: ToolConfig[] }) {
  if (!tools.length) return null;
  return (
    <section className="mt-12">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">Related Calculators</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {tools.map((tool) => (
          <Link
            key={tool.slug}
            href={`/tools/${tool.slug}`}
            className="flex items-center gap-4 p-4 bg-white border border-gray-200 rounded-xl hover:border-green-300 hover:shadow-sm transition-all group"
          >
            <div className="w-10 h-10 bg-green-50 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-green-100 transition-colors">
              <Calculator className="w-5 h-5 text-green-700" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="font-semibold text-gray-900 text-sm group-hover:text-green-700 transition-colors">{tool.shortTitle}</p>
              <p className="text-xs text-gray-500 mt-0.5 line-clamp-1">{tool.description}</p>
            </div>
            <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-green-600 transition-colors flex-shrink-0" />
          </Link>
        ))}
      </div>
    </section>
  );
}
