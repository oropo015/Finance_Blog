'use client';

import { useEffect, useState, useMemo } from 'react';
import Link from 'next/link';
import { Plus, Pencil, Trash2, Eye, EyeOff, Star, StarOff, Search, Filter, X } from 'lucide-react';
import { supabase } from '@/lib/supabase';

type PostRow = {
  id: string;
  title: string;
  slug: string;
  status: 'draft' | 'review' | 'published';
  is_featured: boolean;
  published_at: string | null;
  created_at: string;
  categories: { name: string } | null;
};

const STATUS_COLORS: Record<string, string> = {
  published: 'bg-green-100 text-green-700',
  review: 'bg-blue-100 text-blue-700',
  draft: 'bg-amber-100 text-amber-700',
};

const STATUS_LABELS: Record<string, string> = {
  published: 'Published',
  review: 'In Review',
  draft: 'Draft',
};

export default function AdminPostsPage() {
  const [posts, setPosts] = useState<PostRow[]>([]);
  const [categories, setCategories] = useState<{ id: string; name: string }[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleting, setDeleting] = useState<string | null>(null);

  // Filters
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [filterFeatured, setFilterFeatured] = useState<boolean | null>(null);
  const [sortDir, setSortDir] = useState<'desc' | 'asc'>('desc');

  const loadPosts = async () => {
    const [postsRes, catRes] = await Promise.all([
      supabase.from('posts').select('id, title, slug, status, is_featured, published_at, created_at, categories(name)').order('created_at', { ascending: false }),
      supabase.from('categories').select('id, name').order('name'),
    ]);
    setPosts((postsRes.data as unknown as PostRow[]) || []);
    setCategories(catRes.data || []);
    setLoading(false);
  };

  useEffect(() => { loadPosts(); }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this post? This cannot be undone.')) return;
    setDeleting(id);
    await supabase.from('posts').delete().eq('id', id);
    setPosts((prev) => prev.filter((p) => p.id !== id));
    setDeleting(null);
  };

  const toggleStatus = async (post: PostRow) => {
    const newStatus = post.status === 'published' ? 'draft' : 'published';
    const updates: any = { status: newStatus };
    if (newStatus === 'published' && !post.published_at) updates.published_at = new Date().toISOString();
    await supabase.from('posts').update(updates).eq('id', post.id);
    setPosts((prev) => prev.map((p) => (p.id === post.id ? { ...p, ...updates } : p)));
  };

  const toggleFeatured = async (post: PostRow) => {
    const updates = { is_featured: !post.is_featured };
    await supabase.from('posts').update(updates).eq('id', post.id);
    setPosts((prev) => prev.map((p) => (p.id === post.id ? { ...p, ...updates } : p)));
  };

  const clearFilters = () => {
    setSearch('');
    setFilterStatus('all');
    setFilterCategory('all');
    setFilterFeatured(null);
  };

  const hasActiveFilters = search || filterStatus !== 'all' || filterCategory !== 'all' || filterFeatured !== null;

  const filtered = useMemo(() => {
    let result = [...posts];
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter((p) => p.title?.toLowerCase().includes(q) || p.slug?.toLowerCase().includes(q));
    }
    if (filterStatus !== 'all') result = result.filter((p) => p.status === filterStatus);
    if (filterCategory !== 'all') result = result.filter((p) => (p.categories as any)?.name === filterCategory || (!p.categories && filterCategory === 'none'));
    if (filterFeatured !== null) result = result.filter((p) => p.is_featured === filterFeatured);
    result.sort((a, b) => {
      const dateA = new Date(a.created_at).getTime();
      const dateB = new Date(b.created_at).getTime();
      return sortDir === 'desc' ? dateB - dateA : dateA - dateB;
    });
    return result;
  }, [posts, search, filterStatus, filterCategory, filterFeatured, sortDir]);

  const counts = useMemo(() => ({
    all: posts.length,
    published: posts.filter((p) => p.status === 'published').length,
    review: posts.filter((p) => p.status === 'review').length,
    draft: posts.filter((p) => p.status === 'draft').length,
  }), [posts]);

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">All Posts</h1>
          <p className="text-sm text-gray-500 mt-0.5">{posts.length} total posts</p>
        </div>
        <Link href="/admin/posts/new" className="flex items-center gap-2 bg-green-700 text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-green-800 transition-colors">
          <Plus className="w-4 h-4" /> New Post
        </Link>
      </div>

      {/* Status tabs */}
      <div className="flex gap-1.5 mb-5 flex-wrap">
        {(['all', 'published', 'review', 'draft'] as const).map((s) => (
          <button
            key={s}
            onClick={() => setFilterStatus(s)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${filterStatus === s ? 'bg-green-700 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
          >
            {s === 'all' ? 'All' : STATUS_LABELS[s]} <span className="opacity-70 ml-0.5">({counts[s]})</span>
          </button>
        ))}
      </div>

      {/* Filters bar */}
      <div className="flex flex-wrap gap-3 mb-5">
        <div className="relative flex-1 min-w-[180px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search posts…"
            className="w-full pl-9 pr-4 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-green-400 bg-white"
          />
        </div>

        <select
          value={filterCategory}
          onChange={(e) => setFilterCategory(e.target.value)}
          className="px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-green-400 bg-white text-gray-600"
        >
          <option value="all">All Categories</option>
          <option value="none">No Category</option>
          {categories.map((c) => <option key={c.id} value={c.name}>{c.name}</option>)}
        </select>

        <select
          value={filterFeatured === null ? 'all' : filterFeatured ? 'yes' : 'no'}
          onChange={(e) => setFilterFeatured(e.target.value === 'all' ? null : e.target.value === 'yes')}
          className="px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-green-400 bg-white text-gray-600"
        >
          <option value="all">All Posts</option>
          <option value="yes">Featured Only</option>
          <option value="no">Not Featured</option>
        </select>

        <button
          onClick={() => setSortDir(sortDir === 'desc' ? 'asc' : 'desc')}
          className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-gray-200 text-sm text-gray-600 hover:bg-gray-50 transition-colors"
        >
          <Filter className="w-3.5 h-3.5" />
          {sortDir === 'desc' ? 'Newest first' : 'Oldest first'}
        </button>

        {hasActiveFilters && (
          <button onClick={clearFilters} className="flex items-center gap-1 px-3 py-2 rounded-xl text-sm text-red-600 hover:bg-red-50 border border-red-100 transition-colors">
            <X className="w-3.5 h-3.5" /> Clear
          </button>
        )}
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center h-48">
            <div className="w-6 h-6 border-2 border-green-700 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : filtered.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-100 text-left">
                  <th className="px-5 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wide">Title</th>
                  <th className="px-5 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wide hidden sm:table-cell">Category</th>
                  <th className="px-5 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wide">Status</th>
                  <th className="px-5 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wide hidden md:table-cell">Date</th>
                  <th className="px-5 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wide">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {filtered.map((post) => (
                  <tr key={post.id} className="hover:bg-gray-50 transition-colors group">
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        {post.is_featured && <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400 flex-shrink-0" />}
                        <div>
                          <p className="text-sm font-medium text-gray-900 truncate max-w-[220px]">{post.title || 'Untitled'}</p>
                          <p className="text-xs text-gray-400 mt-0.5 truncate max-w-[220px] font-mono">/blog/{post.slug}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-4 hidden sm:table-cell">
                      <span className="text-xs text-gray-500">{(post.categories as any)?.name || <span className="text-gray-300">—</span>}</span>
                    </td>
                    <td className="px-5 py-4">
                      <span className={`text-xs font-medium px-2.5 py-1 rounded-full ${STATUS_COLORS[post.status]}`}>
                        {STATUS_LABELS[post.status]}
                      </span>
                    </td>
                    <td className="px-5 py-4 hidden md:table-cell">
                      <span className="text-xs text-gray-400">
                        {new Date(post.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-1">
                        <button
                          onClick={() => toggleFeatured(post)}
                          title={post.is_featured ? 'Remove featured' : 'Mark featured'}
                          className="p-1.5 text-gray-400 hover:text-amber-500 hover:bg-amber-50 rounded-lg transition-colors"
                        >
                          {post.is_featured ? <Star className="w-4 h-4 fill-amber-400 text-amber-400" /> : <StarOff className="w-4 h-4" />}
                        </button>
                        <button
                          onClick={() => toggleStatus(post)}
                          title={post.status === 'published' ? 'Unpublish' : 'Publish'}
                          className="p-1.5 text-gray-400 hover:text-green-700 hover:bg-green-50 rounded-lg transition-colors"
                        >
                          {post.status === 'published' ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                        <Link href={`/admin/posts/${post.id}`} className="p-1.5 text-gray-400 hover:text-green-700 hover:bg-green-50 rounded-lg transition-colors">
                          <Pencil className="w-4 h-4" />
                        </Link>
                        <button
                          onClick={() => handleDelete(post.id)}
                          disabled={deleting === post.id}
                          className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-16 text-gray-400">
            {hasActiveFilters ? (
              <>
                <p className="text-sm mb-3">No posts match your filters.</p>
                <button onClick={clearFilters} className="text-sm text-green-700 font-medium hover:text-green-800 transition-colors">Clear filters</button>
              </>
            ) : (
              <>
                <p className="text-sm mb-3">No posts yet.</p>
                <Link href="/admin/posts/new" className="inline-flex items-center gap-2 bg-green-700 text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-green-800 transition-colors">
                  <Plus className="w-4 h-4" /> Create First Post
                </Link>
              </>
            )}
          </div>
        )}
      </div>

      {filtered.length > 0 && (
        <p className="text-xs text-gray-400 mt-3 text-right">
          Showing {filtered.length} of {posts.length} post{posts.length !== 1 ? 's' : ''}
        </p>
      )}
    </div>
  );
}
