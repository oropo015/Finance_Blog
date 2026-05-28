'use client';

import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Check, X } from 'lucide-react';
import { supabase } from '@/lib/supabase';

function slugify(text: string): string {
  return text.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-').trim();
}

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<string | null>(null);
  const [editData, setEditData] = useState({ name: '', slug: '', description: '', seo_title: '', seo_description: '' });
  const [newCat, setNewCat] = useState({ name: '', slug: '', description: '', seo_title: '', seo_description: '' });
  const [adding, setAdding] = useState(false);
  const [saving, setSaving] = useState(false);

  const loadCategories = async () => {
    const { data } = await supabase.from('categories').select('*').order('name');
    setCategories(data || []);
    setLoading(false);
  };

  useEffect(() => { loadCategories(); }, []);

  const handleAdd = async () => {
    if (!newCat.name.trim()) return;
    setSaving(true);
    const slug = newCat.slug || slugify(newCat.name);
    const { data } = await supabase.from('categories').insert({ name: newCat.name.trim(), slug, description: newCat.description, seo_title: newCat.seo_title, seo_description: newCat.seo_description }).select().single();
    if (data) setCategories((prev) => [...prev, data].sort((a, b) => a.name.localeCompare(b.name)));
    setNewCat({ name: '', slug: '', description: '', seo_title: '', seo_description: '' });
    setAdding(false);
    setSaving(false);
  };

  const startEdit = (cat: any) => {
    setEditing(cat.id);
    setEditData({ name: cat.name, slug: cat.slug, description: cat.description || '', seo_title: cat.seo_title || '', seo_description: cat.seo_description || '' });
  };

  const handleUpdate = async () => {
    if (!editing || !editData.name.trim()) return;
    setSaving(true);
    const slug = editData.slug || slugify(editData.name);
    await supabase.from('categories').update({ name: editData.name.trim(), slug, description: editData.description, seo_title: editData.seo_title, seo_description: editData.seo_description }).eq('id', editing);
    setCategories((prev) => prev.map((c) => c.id === editing ? { ...c, name: editData.name, slug, description: editData.description, seo_title: editData.seo_title, seo_description: editData.seo_description } : c));
    setEditing(null);
    setSaving(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this category? Posts in this category will lose their category assignment.')) return;
    await supabase.from('categories').delete().eq('id', id);
    setCategories((prev) => prev.filter((c) => c.id !== id));
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Categories</h1>
          <p className="text-sm text-gray-500 mt-1">{categories.length} categories</p>
        </div>
        <button
          onClick={() => setAdding(true)}
          className="flex items-center gap-2 bg-green-700 text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-green-800 transition-colors"
        >
          <Plus className="w-4 h-4" /> Add Category
        </button>
      </div>

      {adding && (
        <div className="bg-white rounded-2xl border border-gray-100 p-5 mb-5">
          <h3 className="text-sm font-semibold text-gray-700 mb-4">New Category</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-xs text-gray-500 mb-1.5">Name</label>
              <input
                type="text"
                value={newCat.name}
                onChange={(e) => setNewCat((p) => ({ ...p, name: e.target.value, slug: p.slug || slugify(e.target.value) }))}
                placeholder="Category name"
                className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-green-400"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1.5">Slug</label>
              <input
                type="text"
                value={newCat.slug}
                onChange={(e) => setNewCat((p) => ({ ...p, slug: slugify(e.target.value) }))}
                placeholder="category-slug"
                className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm font-mono focus:outline-none focus:border-green-400"
              />
            </div>
          </div>
          <div className="mb-4">
            <label className="block text-xs text-gray-500 mb-1.5">Description (optional)</label>
            <input
              type="text"
              value={newCat.description}
              onChange={(e) => setNewCat((p) => ({ ...p, description: e.target.value }))}
              placeholder="Short description"
              className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-green-400"
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-xs text-gray-500 mb-1.5">SEO Title (optional)</label>
              <input
                type="text"
                value={newCat.seo_title}
                onChange={(e) => setNewCat((p) => ({ ...p, seo_title: e.target.value }))}
                placeholder="SEO page title"
                className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-green-400"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1.5">SEO Description (optional)</label>
              <input
                type="text"
                value={newCat.seo_description}
                onChange={(e) => setNewCat((p) => ({ ...p, seo_description: e.target.value }))}
                placeholder="Meta description"
                className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-green-400"
              />
            </div>
          </div>
          <div className="flex gap-2">
            <button onClick={handleAdd} disabled={saving} className="flex items-center gap-2 px-4 py-2 bg-green-700 text-white rounded-xl text-sm font-medium hover:bg-green-800 transition-colors disabled:opacity-50">
              <Check className="w-4 h-4" /> Save
            </button>
            <button onClick={() => setAdding(false)} className="flex items-center gap-2 px-4 py-2 border border-gray-200 text-gray-600 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors">
              <X className="w-4 h-4" /> Cancel
            </button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center h-32">
            <div className="w-5 h-5 border-2 border-green-700 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : categories.length > 0 ? (
          <div className="divide-y divide-gray-50">
            {categories.map((cat) => (
              <div key={cat.id} className="px-5 py-4">
                {editing === cat.id ? (
                  <div className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input type="text" value={editData.name} onChange={(e) => setEditData((p) => ({ ...p, name: e.target.value }))} placeholder="Name" className="px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-green-400" />
                      <input type="text" value={editData.slug} onChange={(e) => setEditData((p) => ({ ...p, slug: slugify(e.target.value) }))} placeholder="slug" className="px-3 py-2 rounded-xl border border-gray-200 text-sm font-mono focus:outline-none focus:border-green-400" />
                    </div>
                    <input type="text" value={editData.description} onChange={(e) => setEditData((p) => ({ ...p, description: e.target.value }))} placeholder="Description..." className="w-full px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-green-400" />
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input type="text" value={editData.seo_title} onChange={(e) => setEditData((p) => ({ ...p, seo_title: e.target.value }))} placeholder="SEO title..." className="px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-green-400" />
                      <input type="text" value={editData.seo_description} onChange={(e) => setEditData((p) => ({ ...p, seo_description: e.target.value }))} placeholder="SEO description..." className="px-3 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-green-400" />
                    </div>
                    <div className="flex gap-2">
                      <button onClick={handleUpdate} disabled={saving} className="flex items-center gap-1.5 px-3 py-1.5 bg-green-700 text-white rounded-lg text-xs font-medium hover:bg-green-800 transition-colors disabled:opacity-50">
                        <Check className="w-3.5 h-3.5" /> Save
                      </button>
                      <button onClick={() => setEditing(null)} className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-200 text-gray-600 rounded-lg text-xs font-medium hover:bg-gray-50 transition-colors">
                        <X className="w-3.5 h-3.5" /> Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-900">{cat.name}</p>
                      <p className="text-xs text-gray-400 mt-0.5 font-mono">/{cat.slug}</p>
                      {cat.description && <p className="text-xs text-gray-500 mt-1">{cat.description}</p>}
                    </div>
                    <div className="flex items-center gap-2 ml-4">
                      <button onClick={() => startEdit(cat)} className="p-1.5 text-gray-400 hover:text-green-700 hover:bg-green-50 rounded-lg transition-colors">
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(cat.id)} className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-sm text-gray-400">No categories yet. Add your first one above.</div>
        )}
      </div>
    </div>
  );
}
