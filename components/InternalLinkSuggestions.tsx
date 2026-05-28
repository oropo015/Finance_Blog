'use client';

import { useEffect, useState, useCallback } from 'react';
import { Link2, Copy, Check, RefreshCw } from 'lucide-react';
import { supabase } from '@/lib/supabase';

type Suggestion = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  reason: string;
};

type Props = {
  postId?: string;
  categoryId: string;
  title: string;
  tags: string[];
  content: string;
};

export default function InternalLinkSuggestions({ postId, categoryId, title, tags, content }: Props) {
  const [suggestions, setSuggestions] = useState<Suggestion[]>([]);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  const loadSuggestions = useCallback(async () => {
    if (!categoryId && !title.trim()) return;
    setLoading(true);

    const results: Suggestion[] = [];
    const seen = new Set<string>();
    if (postId) seen.add(postId);

    // 1. Same category posts
    if (categoryId) {
      const { data: catPosts } = await supabase
        .from('posts')
        .select('id, title, slug, excerpt')
        .eq('status', 'published')
        .eq('category_id', categoryId)
        .neq('id', postId || '00000000-0000-0000-0000-000000000000')
        .order('published_at', { ascending: false })
        .limit(5);

      if (catPosts) {
        for (const p of catPosts) {
          if (!seen.has(p.id)) {
            seen.add(p.id);
            results.push({ ...p, excerpt: p.excerpt || '', reason: 'Same category' });
          }
        }
      }
    }

    // 2. Posts with overlapping tags
    if (tags.length > 0) {
      const { data: tagPosts } = await supabase
        .from('post_tags')
        .select('post_id, posts(id, title, slug, excerpt)')
        .in('tag_id', tags)
        .limit(20);

      if (tagPosts) {
        for (const row of tagPosts as any[]) {
          const p = row.posts;
          if (p && !seen.has(p.id) && p.id !== postId) {
            seen.add(p.id);
            results.push({ id: p.id, title: p.title, slug: p.slug, excerpt: p.excerpt || '', reason: 'Matching tags' });
          }
        }
      }
    }

    // 3. Keyword match from title words (3+ char words)
    const titleWords = title
      .toLowerCase()
      .split(/\s+/)
      .filter((w) => w.length >= 4)
      .slice(0, 4);

    for (const word of titleWords) {
      if (results.length >= 8) break;
      const { data: kwPosts } = await supabase
        .from('posts')
        .select('id, title, slug, excerpt')
        .eq('status', 'published')
        .neq('id', postId || '00000000-0000-0000-0000-000000000000')
        .ilike('title', `%${word}%`)
        .limit(3);

      if (kwPosts) {
        for (const p of kwPosts) {
          if (!seen.has(p.id)) {
            seen.add(p.id);
            results.push({ ...p, excerpt: p.excerpt || '', reason: `Keyword: "${word}"` });
          }
        }
      }
    }

    setSuggestions(results.slice(0, 8));
    setLoading(false);
  }, [postId, categoryId, title, tags]);

  useEffect(() => {
    const t = setTimeout(() => loadSuggestions(), 600);
    return () => clearTimeout(t);
  }, [loadSuggestions]);

  const copyLink = async (slug: string, postTitle: string) => {
    const html = `<a href="/blog/${slug}">${postTitle}</a>`;
    try {
      await navigator.clipboard.writeText(html);
      setCopied(slug);
      setTimeout(() => setCopied(null), 2000);
    } catch {}
  };

  const alreadyLinked = (slug: string) => content.includes(`/blog/${slug}`);

  if (!categoryId && !title.trim()) return null;

  return (
    <div className="bg-white rounded-2xl border border-gray-100 p-5">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Link2 className="w-4 h-4 text-green-600" />
          <h3 className="text-sm font-semibold text-gray-700">Internal Links</h3>
        </div>
        <button
          onClick={loadSuggestions}
          disabled={loading}
          title="Refresh suggestions"
          className="p-1 text-gray-400 hover:text-green-600 transition-colors"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-4">
          <div className="w-4 h-4 border-2 border-green-600 border-t-transparent rounded-full animate-spin" />
        </div>
      ) : suggestions.length === 0 ? (
        <p className="text-xs text-gray-400 py-2">Add a category or title to see suggestions.</p>
      ) : (
        <div className="space-y-2">
          {suggestions.map((s) => {
            const linked = alreadyLinked(s.slug);
            return (
              <div
                key={s.id}
                className={`rounded-xl p-3 border transition-colors ${linked ? 'bg-green-50 border-green-100' : 'border-gray-100 hover:border-green-200'}`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-gray-800 leading-snug line-clamp-2">{s.title}</p>
                    <p className="text-xs text-gray-400 mt-0.5 flex items-center gap-1">
                      <span className="bg-gray-100 px-1.5 py-0.5 rounded text-gray-500">{s.reason}</span>
                      {linked && <span className="text-green-600 font-medium">linked</span>}
                    </p>
                  </div>
                  <button
                    onClick={() => copyLink(s.slug, s.title)}
                    title="Copy HTML link"
                    className="flex-shrink-0 p-1.5 text-gray-400 hover:text-green-700 hover:bg-green-50 rounded-lg transition-colors"
                  >
                    {copied === s.slug ? <Check className="w-3.5 h-3.5 text-green-600" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
                <p className="text-xs font-mono text-green-700 mt-1 truncate">/blog/{s.slug}</p>
              </div>
            );
          })}
        </div>
      )}
      <p className="text-xs text-gray-400 mt-3">Click copy to get an HTML link. Aim for 2–3 internal links per post.</p>
    </div>
  );
}
