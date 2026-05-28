'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import {
  Save, Send, ArrowLeft, Upload, X, CircleCheck as CheckCircle, Circle,
  Eye, EyeOff, Bold, Italic, List, ListOrdered, Link2, Quote, Code,
  Image as ImageIcon, Heading2, Heading3, Clock, Calendar, Star, StarOff,
  CircleAlert as AlertCircle, Loader as Loader2, ExternalLink, ChevronDown,
} from 'lucide-react';
import { supabase, Category, Tag, slugify } from '@/lib/supabase';
import InternalLinkSuggestions from '@/components/InternalLinkSuggestions';

type PostStatus = 'draft' | 'review' | 'published';

type PostFormData = {
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  featured_image_url: string;
  featured_image_alt: string;
  category_id: string;
  status: PostStatus;
  seo_title: string;
  seo_description: string;
  canonical_url: string;
  focus_keyword: string;
  reading_time: number;
  is_featured: boolean;
  needs_update: boolean;
  tags: string[];
  scheduled_at: string;
};

const defaultForm: PostFormData = {
  title: '',
  slug: '',
  excerpt: '',
  content: '',
  featured_image_url: '',
  featured_image_alt: '',
  category_id: '',
  status: 'draft',
  seo_title: '',
  seo_description: '',
  canonical_url: '',
  focus_keyword: '',
  reading_time: 0,
  is_featured: false,
  needs_update: false,
  tags: [],
  scheduled_at: '',
};

type Tab = 'content' | 'seo' | 'settings';
type Toast = { type: 'success' | 'error'; message: string } | null;

function countWords(html: string): number {
  return html.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim().split(' ').filter(Boolean).length;
}

function calcReadingTime(html: string): number {
  return Math.max(1, Math.round(countWords(html) / 200));
}

const STATUS_LABELS: Record<PostStatus, string> = {
  draft: 'Draft',
  review: 'Ready for Review',
  published: 'Published',
};

const STATUS_COLORS: Record<PostStatus, string> = {
  draft: 'bg-amber-100 text-amber-700',
  review: 'bg-blue-100 text-blue-700',
  published: 'bg-green-100 text-green-700',
};

type Props = { postId?: string };

export default function PostEditor({ postId }: Props) {
  const router = useRouter();
  const editorRef = useRef<HTMLTextAreaElement>(null);
  const autosaveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [form, setForm] = useState<PostFormData>(defaultForm);
  const [categories, setCategories] = useState<Category[]>([]);
  const [allTags, setAllTags] = useState<Tag[]>([]);
  const [newTag, setNewTag] = useState('');
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(!!postId);
  const [imageUploading, setImageUploading] = useState(false);
  const [activeTab, setActiveTab] = useState<Tab>('content');
  const [toast, setToast] = useState<Toast>(null);
  const [preview, setPreview] = useState(false);
  const [showPublishModal, setShowPublishModal] = useState(false);
  const [lastSaved, setLastSaved] = useState<Date | null>(null);
  const [autoSaving, setAutoSaving] = useState(false);
  const [slugEdited, setSlugEdited] = useState(false);
  const isEdit = !!postId;

  const showToast = (type: 'success' | 'error', message: string) => {
    setToast({ type, message });
    setTimeout(() => setToast(null), 4000);
  };

  const set = useCallback(<K extends keyof PostFormData>(field: K, value: PostFormData[K]) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  }, []);

  useEffect(() => {
    const load = async () => {
      const [catRes, tagRes] = await Promise.all([
        supabase.from('categories').select('*').order('name'),
        supabase.from('tags').select('*').order('name'),
      ]);
      setCategories(catRes.data || []);
      setAllTags(tagRes.data || []);

      if (postId) {
        const { data: post } = await supabase.from('posts').select('*').eq('id', postId).maybeSingle();
        if (post) {
          const { data: postTagsData } = await supabase.from('post_tags').select('tag_id').eq('post_id', postId);
          setForm({
            title: post.title || '',
            slug: post.slug || '',
            excerpt: post.excerpt || '',
            content: post.content || '',
            featured_image_url: post.featured_image_url || '',
            featured_image_alt: post.featured_image_alt || '',
            category_id: post.category_id || '',
            status: post.status || 'draft',
            seo_title: post.seo_title || '',
            seo_description: post.seo_description || '',
            canonical_url: post.canonical_url || '',
            focus_keyword: post.focus_keyword || '',
            reading_time: post.reading_time || 0,
            is_featured: post.is_featured || false,
            needs_update: post.needs_update || false,
            tags: postTagsData?.map((t: any) => t.tag_id) || [],
            scheduled_at: post.published_at ? new Date(post.published_at).toISOString().slice(0, 16) : '',
          });
          setSlugEdited(true);
        }
        setLoading(false);
      }
    };
    load();
  }, [postId]);

  // Autosave
  useEffect(() => {
    if (!isEdit || !form.title) return;
    if (autosaveTimer.current) clearTimeout(autosaveTimer.current);
    autosaveTimer.current = setTimeout(async () => {
      setAutoSaving(true);
      await performSave(false, true);
      setAutoSaving(false);
    }, 5000);
    return () => { if (autosaveTimer.current) clearTimeout(autosaveTimer.current); };
  }, [form.content, form.title, form.excerpt]);

  const handleTitleChange = (title: string) => {
    setForm((prev) => ({
      ...prev,
      title,
      slug: slugEdited ? prev.slug : slugify(title),
      seo_title: prev.seo_title || title,
    }));
  };

  const insertAtCursor = (before: string, after = '') => {
    const ta = editorRef.current;
    if (!ta) return;
    const start = ta.selectionStart;
    const end = ta.selectionEnd;
    const selected = form.content.slice(start, end);
    const newContent =
      form.content.slice(0, start) + before + selected + after + form.content.slice(end);
    set('content', newContent);
    setTimeout(() => {
      ta.focus();
      ta.selectionStart = start + before.length;
      ta.selectionEnd = start + before.length + selected.length;
    }, 0);
  };

  const toolbarActions = [
    { icon: <Heading2 className="w-4 h-4" />, title: 'Heading 2', action: () => insertAtCursor('\n<h2>', '</h2>\n') },
    { icon: <Heading3 className="w-4 h-4" />, title: 'Heading 3', action: () => insertAtCursor('\n<h3>', '</h3>\n') },
    { icon: <Bold className="w-4 h-4" />, title: 'Bold', action: () => insertAtCursor('<strong>', '</strong>') },
    { icon: <Italic className="w-4 h-4" />, title: 'Italic', action: () => insertAtCursor('<em>', '</em>') },
    { icon: <Link2 className="w-4 h-4" />, title: 'Link', action: () => insertAtCursor('<a href="', '">[link text]</a>') },
    { icon: <List className="w-4 h-4" />, title: 'Bullet List', action: () => insertAtCursor('\n<ul>\n  <li>', '</li>\n  <li></li>\n</ul>\n') },
    { icon: <ListOrdered className="w-4 h-4" />, title: 'Numbered List', action: () => insertAtCursor('\n<ol>\n  <li>', '</li>\n  <li></li>\n</ol>\n') },
    { icon: <Quote className="w-4 h-4" />, title: 'Blockquote', action: () => insertAtCursor('\n<blockquote>', '</blockquote>\n') },
    { icon: <Code className="w-4 h-4" />, title: 'Code', action: () => insertAtCursor('<code>', '</code>') },
    { icon: <ImageIcon className="w-4 h-4" />, title: 'Image', action: () => insertAtCursor('\n<img src="', '" alt="description" />\n') },
  ];

  const blockInserts = [
    { label: 'Tip box', html: '\n<div class="tip-box"><p><strong>Tip:</strong> </p></div>\n' },
    { label: 'Warning box', html: '\n<div class="warning-box"><p><strong>Warning:</strong> </p></div>\n' },
    { label: 'Note box', html: '\n<div class="note-box"><p><strong>Note:</strong> </p></div>\n' },
    { label: 'Key takeaways', html: '\n<h2>Key Takeaways</h2>\n<ul>\n  <li></li>\n  <li></li>\n  <li></li>\n</ul>\n' },
    { label: 'FAQ section', html: '\n<h2>Frequently Asked Questions</h2>\n<h3>Question one?</h3>\n<p>Answer one.</p>\n<h3>Question two?</h3>\n<p>Answer two.</p>\n' },
    { label: 'Conclusion', html: '\n<h2>Conclusion</h2>\n<p></p>\n' },
  ];

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImageUploading(true);
    const ext = file.name.split('.').pop();
    const path = `featured/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;
    const { error } = await supabase.storage.from('blog-images').upload(path, file, { upsert: false });
    if (!error) {
      const { data } = supabase.storage.from('blog-images').getPublicUrl(path);
      set('featured_image_url', data.publicUrl);
    } else {
      showToast('error', 'Image upload failed.');
    }
    setImageUploading(false);
  };

  const addTag = async () => {
    if (!newTag.trim()) return;
    const slug = slugify(newTag);
    let existing = allTags.find((t) => t.slug === slug);
    if (!existing) {
      const { data, error } = await supabase.from('tags').insert({ name: newTag.trim(), slug }).select().single();
      if (!error && data) {
        setAllTags((prev) => [...prev, data].sort((a, b) => a.name.localeCompare(b.name)));
        existing = data;
      }
    }
    if (existing && !form.tags.includes(existing.id)) {
      set('tags', [...form.tags, existing.id]);
    }
    setNewTag('');
  };

  const performSave = async (publishNow = false, silent = false) => {
    if (!form.title.trim()) {
      if (!silent) showToast('error', 'Post title is required.');
      return;
    }
    if (!silent) setSaving(true);

    const finalSlug = form.slug || slugify(form.title);
    let status: PostStatus = form.status;
    if (publishNow) status = 'published';

    const autoReadingTime = calcReadingTime(form.content);

    const payload: any = {
      title: form.title.trim(),
      slug: finalSlug,
      excerpt: form.excerpt.trim(),
      content: form.content,
      featured_image_url: form.featured_image_url,
      featured_image_alt: form.featured_image_alt.trim(),
      category_id: form.category_id || null,
      status,
      seo_title: form.seo_title.trim(),
      seo_description: form.seo_description.trim(),
      canonical_url: form.canonical_url.trim(),
      focus_keyword: form.focus_keyword.trim(),
      reading_time: autoReadingTime,
      is_featured: form.is_featured,
      needs_update: form.needs_update,
    };

    if (status === 'published') {
      if (form.scheduled_at) {
        payload.published_at = new Date(form.scheduled_at).toISOString();
      } else {
        payload.published_at = new Date().toISOString();
      }
    }

    let savedId = postId;
    if (isEdit) {
      const { error } = await supabase.from('posts').update(payload).eq('id', postId);
      if (error) {
        if (!silent) showToast('error', `Save failed: ${error.message}`);
        if (!silent) setSaving(false);
        return;
      }
    } else {
      const { data: session } = await supabase.auth.getSession();
      payload.author_id = session.session?.user.id;
      const { data, error } = await supabase.from('posts').insert(payload).select('id').single();
      if (error) {
        if (!silent) showToast('error', `Save failed: ${error.message}`);
        if (!silent) setSaving(false);
        return;
      }
      savedId = data?.id;
    }

    if (savedId) {
      await supabase.from('post_tags').delete().eq('post_id', savedId);
      if (form.tags.length > 0) {
        await supabase.from('post_tags').insert(form.tags.map((tagId) => ({ post_id: savedId, tag_id: tagId })));
      }
    }

    setForm((prev) => ({ ...prev, status, reading_time: autoReadingTime }));
    setLastSaved(new Date());
    if (!silent) setSaving(false);
    if (!silent) {
      if (status === 'published') {
        showToast('success', 'Post published successfully!');
        setShowPublishModal(false);
      } else {
        showToast('success', 'Draft saved.');
      }
    }
    if (!isEdit && savedId) router.push(`/admin/posts/${savedId}`);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Loader2 className="w-6 h-6 text-green-700 animate-spin" />
      </div>
    );
  }

  const wordCount = countWords(form.content);
  const seoTitleLen = form.seo_title.length;
  const seoDescLen = form.seo_description.length;

  const hasH2 = /<h2[\s>]/i.test(form.content);
  const hasInternalLink = /href=["']\//.test(form.content);
  const seoChecklist = [
    { label: 'Title present',            ok: form.title.trim().length > 0 },
    { label: 'SEO title present',        ok: form.seo_title.trim().length > 0 },
    { label: 'Meta description present', ok: form.seo_description.trim().length > 0 },
    { label: 'Slug present',             ok: form.slug.trim().length > 0 },
    { label: 'Featured image added',     ok: form.featured_image_url.trim().length > 0 },
    { label: 'Alt text added',           ok: form.featured_image_alt.trim().length > 0 },
    { label: 'Category selected',        ok: form.category_id.length > 0 },
    { label: 'At least 1 H2 heading',    ok: hasH2 },
    { label: '300+ words',               ok: wordCount >= 300 },
    { label: 'Internal link added',      ok: hasInternalLink },
  ];
  const seoScore = seoChecklist.filter((c) => c.ok).length;

  const tabs: { id: Tab; label: string }[] = [
    { id: 'content', label: 'Content' },
    { id: 'seo', label: 'SEO' },
    { id: 'settings', label: 'Settings' },
  ];

  return (
    <div className="max-w-6xl mx-auto">
      {/* Toast */}
      {toast && (
        <div className={`fixed top-4 right-4 z-50 flex items-center gap-3 px-4 py-3 rounded-xl shadow-lg text-sm font-medium ${toast.type === 'success' ? 'bg-green-700 text-white' : 'bg-red-600 text-white'}`}>
          {toast.type === 'success' ? <CheckCircle className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
          {toast.message}
        </div>
      )}

      {/* Publish Confirmation Modal */}
      {showPublishModal && (
        <div className="fixed inset-0 z-40 bg-black/40 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-md w-full p-6">
            <h2 className="text-lg font-bold text-gray-900 mb-2">Publish this post?</h2>
            <p className="text-sm text-gray-500 mb-4">
              Once published, it will be live on{' '}
              <span className="font-mono text-green-700">fin.assetclip.com/blog/{form.slug}</span>.
              {form.scheduled_at && (
                <span className="block mt-1">Scheduled for: <strong>{new Date(form.scheduled_at).toLocaleString()}</strong></span>
              )}
            </p>
            <div className="space-y-1.5 mb-5">
              {seoChecklist.filter((c) => !c.ok).map((c) => (
                <div key={c.label} className="flex items-center gap-2 text-xs text-amber-700">
                  <AlertCircle className="w-3.5 h-3.5 flex-shrink-0" />
                  {c.label} is missing
                </div>
              ))}
              {seoChecklist.every((c) => c.ok) && (
                <p className="text-xs text-green-700 flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5" /> All SEO checks passed</p>
              )}
            </div>
            <div className="flex gap-3">
              <button onClick={() => setShowPublishModal(false)} className="flex-1 px-4 py-2.5 border border-gray-200 text-gray-700 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors">
                Cancel
              </button>
              <button onClick={() => performSave(true)} disabled={saving} className="flex-1 flex items-center justify-center gap-2 px-4 py-2.5 bg-green-700 text-white rounded-xl text-sm font-medium hover:bg-green-800 transition-colors disabled:opacity-50">
                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                Publish Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <button onClick={() => router.push('/admin/posts')} className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h1 className="text-xl font-bold text-gray-900">{isEdit ? 'Edit Post' : 'New Post'}</h1>
            <div className="flex items-center gap-2 mt-0.5">
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${STATUS_COLORS[form.status]}`}>
                {STATUS_LABELS[form.status]}
              </span>
              {autoSaving && <span className="text-xs text-gray-400 flex items-center gap-1"><Loader2 className="w-3 h-3 animate-spin" /> Saving…</span>}
              {lastSaved && !autoSaving && (
                <span className="text-xs text-gray-400">
                  Saved {lastSaved.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </span>
              )}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          {form.slug && form.status === 'published' && (
            <a
              href={`/blog/${form.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-2 border border-gray-200 text-gray-600 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" /> View Post
            </a>
          )}
          <button
            onClick={() => setPreview(!preview)}
            className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 text-gray-700 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors"
          >
            {preview ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            {preview ? 'Edit' : 'Preview'}
          </button>
          <button
            onClick={() => performSave(false)}
            disabled={saving}
            className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 text-gray-700 rounded-xl text-sm font-medium hover:bg-gray-50 transition-colors disabled:opacity-50"
          >
            <Save className="w-4 h-4" /> Save Draft
          </button>
          {form.status !== 'published' && (
            <button
              onClick={() => { set('status', 'review'); performSave(false); }}
              disabled={saving}
              className="flex items-center gap-2 px-4 py-2.5 border border-blue-200 text-blue-700 bg-blue-50 rounded-xl text-sm font-medium hover:bg-blue-100 transition-colors disabled:opacity-50"
            >
              Ready for Review
            </button>
          )}
          <button
            onClick={() => setShowPublishModal(true)}
            disabled={saving}
            className="flex items-center gap-2 px-4 py-2.5 bg-green-700 text-white rounded-xl text-sm font-medium hover:bg-green-800 transition-colors disabled:opacity-50"
          >
            <Send className="w-4 h-4" />
            {saving ? 'Saving…' : form.status === 'published' ? 'Update' : 'Publish'}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main */}
        <div className="lg:col-span-2 space-y-5">
          {/* Title & Slug */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5">
            <input
              type="text"
              value={form.title}
              onChange={(e) => handleTitleChange(e.target.value)}
              placeholder="Post title…"
              className="w-full text-2xl font-bold text-gray-900 placeholder-gray-300 focus:outline-none"
            />
            <div className="mt-3 flex items-center gap-2">
              <span className="text-xs text-gray-400 flex-shrink-0">Slug:</span>
              <input
                type="text"
                value={form.slug}
                onChange={(e) => { setSlugEdited(true); set('slug', slugify(e.target.value)); }}
                className="text-xs text-gray-500 border border-gray-200 rounded-lg px-2 py-1 focus:outline-none focus:border-green-400 font-mono flex-1 min-w-0"
              />
            </div>
            <div className="mt-2 flex items-center gap-3 text-xs text-gray-400">
              <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {calcReadingTime(form.content)} min read</span>
              <span>{wordCount} words</span>
            </div>
          </div>

          {/* Tabs */}
          <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
            <div className="flex border-b border-gray-100">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-5 py-3 text-sm font-medium transition-colors ${activeTab === tab.id ? 'text-green-700 border-b-2 border-green-700' : 'text-gray-500 hover:text-gray-700'}`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="p-5">
              {/* ── Content Tab ── */}
              {activeTab === 'content' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">Excerpt</label>
                    <textarea
                      value={form.excerpt}
                      onChange={(e) => set('excerpt', e.target.value)}
                      rows={2}
                      placeholder="Short summary shown in article previews…"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-green-100 focus:border-green-400 resize-none transition-colors"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">Content (HTML)</label>
                      <div className="flex items-center gap-1">
                        <div className="relative group">
                          <button className="flex items-center gap-1 text-xs text-gray-500 hover:text-green-700 border border-gray-200 rounded-lg px-2.5 py-1.5 transition-colors">
                            Insert block <ChevronDown className="w-3 h-3" />
                          </button>
                          <div className="absolute right-0 top-full mt-1 w-44 bg-white border border-gray-100 rounded-xl shadow-lg z-10 hidden group-hover:block">
                            {blockInserts.map((b) => (
                              <button
                                key={b.label}
                                onClick={() => insertAtCursor(b.html)}
                                className="block w-full text-left px-3 py-2 text-xs text-gray-700 hover:bg-green-50 hover:text-green-700 first:rounded-t-xl last:rounded-b-xl transition-colors"
                              >
                                {b.label}
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {preview ? (
                      <div
                        className="prose-finance min-h-[400px] border border-gray-200 rounded-xl p-5"
                        dangerouslySetInnerHTML={{ __html: form.content || '<p class="text-gray-400">Nothing to preview yet…</p>' }}
                      />
                    ) : (
                      <>
                        <div className="flex flex-wrap gap-1 mb-2 p-2 bg-gray-50 rounded-t-xl border border-gray-200 border-b-0">
                          {toolbarActions.map((action) => (
                            <button
                              key={action.title}
                              title={action.title}
                              onClick={action.action}
                              className="p-1.5 text-gray-500 hover:text-green-700 hover:bg-green-50 rounded-lg transition-colors"
                            >
                              {action.icon}
                            </button>
                          ))}
                        </div>
                        <textarea
                          ref={editorRef}
                          value={form.content}
                          onChange={(e) => set('content', e.target.value)}
                          rows={24}
                          placeholder="Write your post content here. HTML is supported — use <h2>, <h3>, <p>, <ul>, <strong>, etc."
                          className="w-full px-4 py-3 border border-gray-200 rounded-b-xl text-sm font-mono focus:outline-none focus:ring-2 focus:ring-green-100 focus:border-green-400 resize-y transition-colors leading-relaxed"
                          spellCheck
                        />
                      </>
                    )}
                    <p className="text-xs text-gray-400 mt-1.5">HTML supported. Use &lt;h2&gt; and &lt;h3&gt; for headings.</p>
                  </div>
                </div>
              )}

              {/* ── SEO Tab ── */}
              {activeTab === 'seo' && (
                <div className="space-y-5">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">SEO Title</label>
                    <input
                      type="text"
                      value={form.seo_title}
                      onChange={(e) => set('seo_title', e.target.value)}
                      placeholder="Override title for search engines"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-green-100 focus:border-green-400"
                    />
                    <div className="flex items-center justify-between mt-1">
                      <p className={`text-xs ${seoTitleLen > 60 ? 'text-red-500' : 'text-gray-400'}`}>
                        {seoTitleLen}/60 {seoTitleLen > 60 && '— too long'}
                      </p>
                      <div className="h-1 w-24 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full rounded-full transition-all" style={{ width: `${Math.min(100, (seoTitleLen / 60) * 100)}%`, backgroundColor: seoTitleLen === 0 ? 'transparent' : seoTitleLen <= 50 ? '#22c55e' : seoTitleLen <= 60 ? '#f59e0b' : '#ef4444' }} />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">Meta Description</label>
                    <textarea
                      value={form.seo_description}
                      onChange={(e) => set('seo_description', e.target.value)}
                      rows={3}
                      placeholder="Describe this post for search engines…"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-green-100 focus:border-green-400 resize-none"
                    />
                    <div className="flex items-center justify-between mt-1">
                      <p className={`text-xs ${seoDescLen > 160 ? 'text-red-500' : 'text-gray-400'}`}>
                        {seoDescLen}/160 {seoDescLen > 160 && '— too long'}
                      </p>
                      <div className="h-1 w-24 bg-gray-100 rounded-full overflow-hidden">
                        <div className="h-full rounded-full transition-all" style={{ width: `${Math.min(100, (seoDescLen / 160) * 100)}%`, backgroundColor: seoDescLen > 160 ? '#ef4444' : seoDescLen > 130 ? '#f59e0b' : '#22c55e' }} />
                      </div>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">Focus Keyword (optional)</label>
                    <input
                      type="text"
                      value={form.focus_keyword}
                      onChange={(e) => set('focus_keyword', e.target.value)}
                      placeholder="e.g. monthly budget"
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-green-100 focus:border-green-400"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">Canonical URL</label>
                    <input
                      type="url"
                      value={form.canonical_url}
                      onChange={(e) => set('canonical_url', e.target.value)}
                      placeholder={`https://fin.assetclip.com/blog/${form.slug || 'your-post-slug'}`}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-green-100 focus:border-green-400"
                    />
                    <p className="text-xs text-gray-400 mt-1">Leave blank to use the default URL automatically.</p>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Search Preview</p>
                    <p className="text-blue-700 text-sm font-medium truncate">{form.seo_title || form.title || 'Your Post Title'}</p>
                    <p className="text-green-700 text-xs mt-0.5 truncate">fin.assetclip.com/blog/{form.slug || 'your-post-slug'}</p>
                    <p className="text-gray-500 text-xs mt-1 line-clamp-2">{form.seo_description || form.excerpt || 'Your post description will appear here in search results.'}</p>
                  </div>
                </div>
              )}

              {/* ── Settings Tab ── */}
              {activeTab === 'settings' && (
                <div className="space-y-5">
                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">Status</label>
                    <select
                      value={form.status}
                      onChange={(e) => set('status', e.target.value as PostStatus)}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-green-400 bg-white"
                    >
                      <option value="draft">Draft</option>
                      <option value="review">Ready for Review</option>
                      <option value="published">Published</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wide">
                      <Calendar className="w-3.5 h-3.5 inline mr-1" />
                      Schedule Publish Date
                    </label>
                    <input
                      type="datetime-local"
                      value={form.scheduled_at}
                      onChange={(e) => set('scheduled_at', e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-green-400"
                    />
                    <p className="text-xs text-gray-400 mt-1">Leave blank to publish immediately.</p>
                  </div>

                  <div className="flex items-center gap-3 p-4 bg-green-50 rounded-xl border border-green-100">
                    <input
                      type="checkbox"
                      id="is_featured"
                      checked={form.is_featured}
                      onChange={(e) => set('is_featured', e.target.checked)}
                      className="w-4 h-4 rounded border-gray-300 text-green-600 focus:ring-green-500"
                    />
                    <div>
                      <label htmlFor="is_featured" className="text-sm font-semibold text-gray-800 cursor-pointer flex items-center gap-1.5">
                        {form.is_featured ? <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" /> : <StarOff className="w-3.5 h-3.5 text-gray-400" />}
                        Featured Post
                      </label>
                      <p className="text-xs text-gray-500 mt-0.5">Featured posts appear prominently on the homepage.</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-4 bg-amber-50 rounded-xl border border-amber-100">
                    <input
                      type="checkbox"
                      id="needs_update"
                      checked={form.needs_update}
                      onChange={(e) => set('needs_update', e.target.checked)}
                      className="w-4 h-4 rounded border-gray-300 text-amber-500 focus:ring-amber-400"
                    />
                    <div>
                      <label htmlFor="needs_update" className="text-sm font-semibold text-gray-800 cursor-pointer">
                        Needs Content Update
                      </label>
                      <p className="text-xs text-gray-500 mt-0.5">Flag this post for a future refresh or review.</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-5">
          {/* Featured Image */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Featured Image</h3>
            {form.featured_image_url ? (
              <div className="relative mb-3">
                <img src={form.featured_image_url} alt={form.featured_image_alt || 'Featured'} className="w-full aspect-video object-cover rounded-xl" loading="lazy" />
                <button onClick={() => set('featured_image_url', '')} className="absolute top-2 right-2 w-7 h-7 bg-white rounded-full shadow flex items-center justify-center text-gray-500 hover:text-red-500 transition-colors">
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-200 rounded-xl p-6 cursor-pointer hover:border-green-300 hover:bg-green-50 transition-colors mb-3">
                <Upload className="w-6 h-6 text-gray-300 mb-2" />
                <span className="text-xs text-gray-400 text-center">{imageUploading ? 'Uploading…' : 'Click to upload'}</span>
                <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" disabled={imageUploading} />
              </label>
            )}
            <div className="space-y-2">
              <div>
                <label className="block text-xs text-gray-500 mb-1">Or paste image URL</label>
                <input type="url" value={form.featured_image_url} onChange={(e) => set('featured_image_url', e.target.value)} placeholder="https://images.pexels.com/…" className="w-full px-3 py-2 rounded-lg border border-gray-200 text-xs focus:outline-none focus:border-green-400" />
              </div>
              <div>
                <label className="block text-xs text-gray-500 mb-1">
                  Alt text <span className="text-red-400">*required</span>
                </label>
                <input
                  type="text"
                  value={form.featured_image_alt}
                  onChange={(e) => set('featured_image_alt', e.target.value)}
                  placeholder="Describe the image…"
                  className={`w-full px-3 py-2 rounded-lg border text-xs focus:outline-none focus:border-green-400 ${form.featured_image_url && !form.featured_image_alt ? 'border-amber-400 bg-amber-50' : 'border-gray-200'}`}
                />
                {form.featured_image_url && !form.featured_image_alt && (
                  <p className="text-xs text-amber-600 mt-0.5">Alt text is required for SEO and accessibility.</p>
                )}
              </div>
            </div>
          </div>

          {/* Category */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Category</h3>
            <select value={form.category_id} onChange={(e) => set('category_id', e.target.value)} className="w-full px-3 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:border-green-400 bg-white">
              <option value="">No category</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>

          {/* Tags */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5">
            <h3 className="text-sm font-semibold text-gray-700 mb-3">Tags</h3>
            {form.tags.length > 0 && (
              <div className="flex flex-wrap gap-1.5 mb-3">
                {form.tags.map((tagId) => {
                  const tag = allTags.find((t) => t.id === tagId);
                  if (!tag) return null;
                  return (
                    <span key={tagId} className="flex items-center gap-1 text-xs bg-green-50 text-green-700 px-2.5 py-1 rounded-full border border-green-100">
                      {tag.name}
                      <button onClick={() => set('tags', form.tags.filter((t) => t !== tagId))} className="hover:text-red-500 transition-colors"><X className="w-3 h-3" /></button>
                    </span>
                  );
                })}
              </div>
            )}
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addTag())}
                placeholder="New tag…"
                className="flex-1 px-3 py-2 rounded-lg border border-gray-200 text-xs focus:outline-none focus:border-green-400"
              />
              <button onClick={addTag} className="px-3 py-2 bg-green-700 text-white rounded-lg text-xs font-medium hover:bg-green-800 transition-colors">Add</button>
            </div>
            {allTags.filter((t) => !form.tags.includes(t.id)).slice(0, 10).map((tag) => (
              <button key={tag.id} onClick={() => set('tags', [...form.tags, tag.id])} className="text-xs text-gray-400 hover:text-green-700 px-2 py-0.5 rounded-full border border-gray-100 hover:border-green-200 transition-colors mr-1 mb-1">
                + {tag.name}
              </button>
            ))}
          </div>

          {/* Post URL */}
          {form.slug && (
            <div className="bg-gray-50 rounded-xl p-4 border border-gray-100">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-1.5">Post URL</p>
              <p className="text-xs text-green-700 font-mono break-all">
                fin.assetclip.com/blog/<span className="font-semibold">{form.slug}</span>
              </p>
            </div>
          )}

          {/* Internal Link Suggestions */}
          <InternalLinkSuggestions
            postId={postId}
            categoryId={form.category_id}
            title={form.title}
            tags={form.tags}
            content={form.content}
          />

          {/* SEO Checklist */}
          <div className="bg-white rounded-2xl border border-gray-100 p-5">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-gray-700">SEO Checklist</h3>
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${seoScore === seoChecklist.length ? 'bg-green-100 text-green-700' : seoScore >= 6 ? 'bg-amber-100 text-amber-700' : 'bg-red-50 text-red-600'}`}>
                {seoScore}/{seoChecklist.length}
              </span>
            </div>
            <div className="w-full h-1.5 bg-gray-100 rounded-full mb-3 overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${seoScore === seoChecklist.length ? 'bg-green-500' : seoScore >= 6 ? 'bg-amber-400' : 'bg-red-400'}`}
                style={{ width: `${(seoScore / seoChecklist.length) * 100}%` }}
              />
            </div>
            <div className="space-y-2">
              {seoChecklist.map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  {item.ok
                    ? <CheckCircle className="w-3.5 h-3.5 text-green-600 flex-shrink-0" />
                    : <Circle className="w-3.5 h-3.5 text-gray-300 flex-shrink-0" />
                  }
                  <span className={`text-xs ${item.ok ? 'text-gray-700' : 'text-gray-400'}`}>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
