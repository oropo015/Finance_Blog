'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Search, X } from 'lucide-react';
import { supabase } from '@/lib/supabase';

interface Suggestion {
  id: string;
  title: string;
  slug: string;
  categories?: { name: string } | null;
}

export default function SearchBar({ defaultValue = '' }: { defaultValue?: string }) {
  const [query, setQuery] = useState(defaultValue);
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [activeIdx, setActiveIdx] = useState(-1);
  const router = useRouter();
  const containerRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const fetchSuggestions = useCallback(async (q: string) => {
    if (q.trim().length < 2) { setSuggestions([]); return; }
    setLoading(true);
    const { data } = await supabase
      .from('posts')
      .select('id, title, slug, categories(name)')
      .eq('status', 'published')
      .ilike('title', `%${q.trim()}%`)
      .limit(6);
    setSuggestions((data as unknown as Suggestion[]) || []);
    setLoading(false);
  }, []);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => fetchSuggestions(query), 300);
    return () => { if (debounceRef.current) clearTimeout(debounceRef.current); };
  }, [query, fetchSuggestions]);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/blog?q=${encodeURIComponent(query.trim())}`);
      setOpen(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!open || suggestions.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIdx((i) => Math.min(i + 1, suggestions.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIdx((i) => Math.max(i - 1, -1));
    } else if (e.key === 'Enter' && activeIdx >= 0) {
      e.preventDefault();
      const s = suggestions[activeIdx];
      router.push(`/blog/${s.slug}`);
      setOpen(false);
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  };

  const highlight = (text: string, q: string) => {
    if (!q.trim()) return text;
    const regex = new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    const parts = text.split(regex);
    return parts.map((part, i) =>
      regex.test(part)
        ? <mark key={i} className="bg-green-100 text-green-800 rounded px-0.5 not-italic font-semibold">{part}</mark>
        : part
    );
  };

  return (
    <div ref={containerRef} className="relative max-w-md mx-auto">
      <form onSubmit={handleSubmit} role="search">
        <div className="flex items-center bg-white border border-gray-200 rounded-xl shadow-sm hover:border-green-300 focus-within:border-green-400 focus-within:ring-2 focus-within:ring-green-100 transition-all">
          <Search className="w-4 h-4 text-gray-400 ml-4 flex-shrink-0" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setOpen(true); setActiveIdx(-1); }}
            onFocus={() => setOpen(true)}
            onKeyDown={handleKeyDown}
            placeholder="Search finance guides…"
            className="flex-1 px-3 py-3 text-sm bg-transparent focus:outline-none text-gray-700 placeholder-gray-400"
            aria-label="Search articles"
            aria-autocomplete="list"
            aria-expanded={open && suggestions.length > 0}
            autoComplete="off"
          />
          {query && (
            <button
              type="button"
              onClick={() => { setQuery(''); setSuggestions([]); setOpen(false); }}
              className="p-1 mr-1 text-gray-300 hover:text-gray-500 transition-colors rounded"
              aria-label="Clear search"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            type="submit"
            className="mr-2 px-4 py-1.5 bg-green-700 text-white text-sm font-medium rounded-lg hover:bg-green-800 transition-colors"
          >
            Search
          </button>
        </div>
      </form>

      {/* Suggestions dropdown */}
      {open && query.trim().length >= 2 && (
        <div className="absolute left-0 right-0 top-full mt-1.5 bg-white border border-gray-100 rounded-2xl shadow-xl shadow-gray-100/60 z-50 overflow-hidden">
          {loading && (
            <div className="px-4 py-3 text-xs text-gray-400 flex items-center gap-2">
              <div className="w-3.5 h-3.5 border-2 border-green-600 border-t-transparent rounded-full animate-spin" />
              Searching…
            </div>
          )}

          {!loading && suggestions.length > 0 && (
            <>
              <ul role="listbox" aria-label="Search suggestions">
                {suggestions.map((s, i) => (
                  <li key={s.id} role="option" aria-selected={i === activeIdx}>
                    <Link
                      href={`/blog/${s.slug}`}
                      onClick={() => setOpen(false)}
                      className={`flex items-start gap-3 px-4 py-3 transition-colors group ${i === activeIdx ? 'bg-green-50' : 'hover:bg-gray-50'}`}
                    >
                      <Search className="w-3.5 h-3.5 text-gray-300 mt-0.5 flex-shrink-0 group-hover:text-green-500 transition-colors" aria-hidden="true" />
                      <div className="min-w-0">
                        <p className="text-sm text-gray-900 font-medium leading-snug">
                          {highlight(s.title, query)}
                        </p>
                        {s.categories?.name && (
                          <p className="text-xs text-gray-400 mt-0.5">{s.categories.name}</p>
                        )}
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
              <div className="border-t border-gray-100 px-4 py-2.5">
                <button
                  onClick={handleSubmit as any}
                  className="text-xs font-semibold text-green-700 hover:text-green-800 transition-colors"
                >
                  See all results for &ldquo;{query}&rdquo; →
                </button>
              </div>
            </>
          )}

          {!loading && suggestions.length === 0 && (
            <div className="px-4 py-4 text-center">
              <p className="text-sm text-gray-500 mb-2">No articles found for &ldquo;{query}&rdquo;</p>
              <Link href="/blog" onClick={() => setOpen(false)} className="text-xs text-green-700 font-medium hover:text-green-800 transition-colors">
                Browse all guides →
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
