'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { FileText, Eye, SquarePen as PenSquare, FolderOpen, Plus } from 'lucide-react';
import { supabase } from '@/lib/supabase';

type Stats = { totalPosts: number; publishedPosts: number; draftPosts: number; categories: number };

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats>({ totalPosts: 0, publishedPosts: 0, draftPosts: 0, categories: 0 });
  const [recentPosts, setRecentPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const [postsRes, categoriesRes, recentRes] = await Promise.all([
        supabase.from('posts').select('id, status'),
        supabase.from('categories').select('id'),
        supabase.from('posts').select('id, title, slug, status, published_at, created_at').order('created_at', { ascending: false }).limit(5),
      ]);
      const posts = postsRes.data || [];
      setStats({
        totalPosts: posts.length,
        publishedPosts: posts.filter((p) => p.status === 'published').length,
        draftPosts: posts.filter((p) => p.status === 'draft').length,
        categories: (categoriesRes.data || []).length,
      });
      setRecentPosts(recentRes.data || []);
      setLoading(false);
    };
    load();
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="w-6 h-6 border-2 border-green-700 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  const statCards = [
    { label: 'Total Posts', value: stats.totalPosts, icon: FileText, color: 'bg-green-50 text-green-700' },
    { label: 'Published', value: stats.publishedPosts, icon: Eye, color: 'bg-emerald-50 text-emerald-700' },
    { label: 'Drafts', value: stats.draftPosts, icon: PenSquare, color: 'bg-amber-50 text-amber-700' },
    { label: 'Categories', value: stats.categories, icon: FolderOpen, color: 'bg-teal-50 text-teal-700' },
  ];

  return (
    <div className="max-w-5xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-sm text-gray-500 mt-1">Welcome back to your CMS</p>
        </div>
        <Link
          href="/admin/posts/new"
          className="flex items-center gap-2 bg-green-700 text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-green-800 transition-colors"
        >
          <Plus className="w-4 h-4" /> New Post
        </Link>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statCards.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="bg-white rounded-2xl border border-gray-100 p-5">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-3 ${s.color}`}>
                <Icon className="w-5 h-5" />
              </div>
              <div className="text-2xl font-bold text-gray-900">{s.value}</div>
              <div className="text-sm text-gray-500 mt-0.5">{s.label}</div>
            </div>
          );
        })}
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-gray-900">Recent Posts</h2>
          <Link href="/admin/posts" className="text-xs text-green-700 font-medium hover:text-green-800">View all</Link>
        </div>
        {recentPosts.length > 0 ? (
          <div className="divide-y divide-gray-50">
            {recentPosts.map((post) => (
              <div key={post.id} className="flex items-center justify-between px-6 py-4">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">{post.title || 'Untitled'}</p>
                  <p className="text-xs text-gray-400 mt-0.5">
                    {new Date(post.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
                  </p>
                </div>
                <div className="flex items-center gap-3 ml-4">
                  <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${post.status === 'published' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                    {post.status}
                  </span>
                  <Link href={`/admin/posts/${post.id}`} className="text-xs text-gray-400 hover:text-green-700 font-medium transition-colors">
                    Edit
                  </Link>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="px-6 py-12 text-center text-sm text-gray-400">
            No posts yet.{' '}
            <Link href="/admin/posts/new" className="text-green-700 font-medium hover:text-green-800">Create your first post</Link>.
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-6">
        {[
          { href: '/admin/posts/new', label: 'Write New Post', icon: Plus, desc: 'Create and publish a new article' },
          { href: '/admin/posts', label: 'Manage Posts', icon: FileText, desc: 'Edit or delete existing posts' },
          { href: '/admin/categories', label: 'Categories', icon: FolderOpen, desc: 'Add or update post categories' },
        ].map((a) => {
          const Icon = a.icon;
          return (
            <Link key={a.href} href={a.href} className="bg-white border border-gray-100 rounded-2xl p-5 hover:border-green-200 hover:shadow-sm transition-all group">
              <div className="w-9 h-9 bg-green-50 rounded-xl flex items-center justify-center mb-3 group-hover:bg-green-100 transition-colors">
                <Icon className="w-4 h-4 text-green-700" />
              </div>
              <div className="font-semibold text-gray-900 text-sm">{a.label}</div>
              <div className="text-xs text-gray-500 mt-0.5">{a.desc}</div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
