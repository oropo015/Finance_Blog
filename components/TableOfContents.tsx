'use client';

import { useState } from 'react';
import { List, ChevronDown } from 'lucide-react';

type Heading = { id: string; text: string; level: number };
type Props = { headings: Heading[] };

export default function TableOfContents({ headings }: Props) {
  const [open, setOpen] = useState(false);

  return (
    <div className="bg-green-50 border border-green-100 rounded-2xl overflow-hidden">
      {/* Mobile: collapsible header */}
      <button
        className="w-full flex items-center justify-between gap-2 px-5 py-4 text-left lg:cursor-default"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <div className="flex items-center gap-2">
          <List className="w-4 h-4 text-green-700 flex-shrink-0" />
          <span className="text-sm font-semibold text-gray-800">Table of Contents</span>
        </div>
        <ChevronDown className={`w-4 h-4 text-gray-500 transition-transform lg:hidden ${open ? 'rotate-180' : ''}`} />
      </button>

      {/* Content — always visible on desktop, toggle on mobile */}
      <div className={`px-5 pb-4 lg:block ${open ? 'block' : 'hidden'}`}>
        <ol className="space-y-1.5">
          {headings.map((h, i) => (
            <li key={i} className={h.level === 3 ? 'ml-4' : ''}>
              <a
                href={`#${h.id}`}
                className="text-sm text-green-700 hover:text-green-800 hover:underline transition-colors leading-snug block py-0.5"
              >
                {h.text}
              </a>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
