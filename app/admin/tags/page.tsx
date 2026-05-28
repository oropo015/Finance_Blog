'use client';

import { useEffect, useState } from 'react';
import { Plus, Pencil, Trash2, Check, X } from 'lucide-react';
import { supabase, slugify } from '@/lib/supabase';

export default function AdminTagsPage() {
  const [tags, setTags] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [newName, setNewName] = useState('');
  const [adding, setAdding] = useState(false);
  const [saving, setSaving] = useState(false);

  const loadTags = async () => {
    const { data } = await supabase.from('tags').select('*').order('name');
    setTags(data || []);
    setLoading(false);
  };

  useEffect(() => { loadTags(); }, []);

  const handleAdd = async () => {
    if (!newName.trim()) return;
    setSaving(true);
    const slug = slugify(newName);
    const { data, error } = await supabase.from('tags').insert({ name: newName.trim(), slug }).select().single();
    if (!error && data) setTags((prev) => [...prev, data].sort((a, b) => a.name.localeCompare(b.name)));
    setNewName('');
    setAdding(false);
    setSaving(false);
  };

  const handleUpdate = async (id: string) => {
    if (!editName.trim()) return;
    setSaving(true);
    const slug = slugify(editName);
    await supabase.from('tags').update({ name: editName.trim(), slug }).eq('id', id);
    setTags((prev) => prev.map((t) => t.id === id ? { ...t, name: editName.trim(), slug } : t));
    setEditing(null);
    setSaving(false);
  };

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this tag? It will be removed from all posts.')) return;
    await supabase.from('tags').delete().eq('id', id);
    setTags((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Tags</h1>
          <p className="text-sm text-gray-500 mt-1">{tags.length} tags</p>
        </div>
        <button onClick={() => setAdding(true)} className="flex items-center gap-2 bg-green-700 text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-green-800 transition-colors">
          <Plus className="w-4 h-4" /> Add Tag
        </button>
      </div>

      {adding && (
        <div className="bg-white rounded-2xl border border-gray-100 p-5 mb-5">
          <h3 className="text-sm font-semibold text-gray-700 mb-3">New Tag</h3>
          <div className="flex gap-3">
            <input
              type="text"
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
              placeholder="Tag name"
              autoFocus
              className="flex-1 px-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-green-400"
            />
            <button onClick={handleAdd} disabled={saving} className="flex items-center gap-2 px-4 py-2 bg-green-700 text-white rounded-xl text-sm font-medium hover:bg-green-800 transition-colors disabled:opacity-50">
              <Check className="w-4 h-4" /> Save
            </button>
            <button onClick={() => setAdding(false)} className="flex items-center gap-2 px-3 py-2 border border-gray-200 text-gray-600 rounded-xl text-sm hover:bg-gray-50 transition-colors">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center h-32">
            <div className="w-5 h-5 border-2 border-green-700 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : tags.length > 0 ? (
          <div className="divide-y divide-gray-50">
            {tags.map((tag) => (
              <div key={tag.id} className="flex items-center justify-between px-5 py-3.5">
                {editing === tag.id ? (
                  <div className="flex items-center gap-2 flex-1">
                    <input
                      type="text"
                      value={editName}
                      onChange={(e) => setEditName(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleUpdate(tag.id)}
                      autoFocus
                      className="flex-1 px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:border-green-400"
                    />
                    <button onClick={() => handleUpdate(tag.id)} disabled={saving} className="p-1.5 text-green-700 hover:bg-green-50 rounded-lg transition-colors">
                      <Check className="w-4 h-4" />
                    </button>
                    <button onClick={() => setEditing(null)} className="p-1.5 text-gray-400 hover:bg-gray-100 rounded-lg transition-colors">
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{tag.name}</p>
                      <p className="text-xs text-gray-400 font-mono mt-0.5">{tag.slug}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <button onClick={() => { setEditing(tag.id); setEditName(tag.name); }} className="p-1.5 text-gray-400 hover:text-green-700 hover:bg-green-50 rounded-lg transition-colors">
                        <Pencil className="w-4 h-4" />
                      </button>
                      <button onClick={() => handleDelete(tag.id)} className="p-1.5 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 text-sm text-gray-400">
            No tags yet. Tags are created here or when editing a post.
          </div>
        )}
      </div>
    </div>
  );
}
