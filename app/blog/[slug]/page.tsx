import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Calendar, Clock, Tag, ArrowLeft, ArrowRight, RefreshCw } from 'lucide-react';
import { supabase, Post, formatDate } from '@/lib/supabase';
import PostCard from '@/components/PostCard';
import NewsletterSection from '@/components/NewsletterSection';
import ShareButtons from '@/components/ShareButtons';
import TableOfContents from '@/components/TableOfContents';
import AdSlot from '@/components/AdSlot';
import InlineNewsletterSignup from '@/components/InlineNewsletterSignup';
import CTABlock from '@/components/CTABlock';
import AuthorBox from '@/components/AuthorBox';
import ExitIntentPopup from '@/components/ExitIntentPopup';
import { splitContentForAds } from '@/lib/content';

export const revalidate = 1800;

type Props = { params: { slug: string } };

async function getPost(slug: string): Promise<Post | null> {
  const { data } = await supabase
    .from('posts')
    .select('*, categories(*), profiles(*)')
    .eq('slug', slug)
    .eq('status', 'published')
    .maybeSingle();
  return data as Post | null;
}

async function getRelatedPosts(post: Post): Promise<Post[]> {
  if (!post.category_id) return [];
  const { data } = await supabase
    .from('posts')
    .select('*, categories(*), profiles(*)')
    .eq('status', 'published')
    .eq('category_id', post.category_id)
    .neq('id', post.id)
    .order('published_at', { ascending: false })
    .limit(3);
  return (data as Post[]) || [];
}

async function getPostTags(postId: string) {
  const { data } = await supabase.from('post_tags').select('tags(*)').eq('post_id', postId);
  return data?.map((r: any) => r.tags).filter(Boolean) || [];
}

function extractHeadings(html: string): { id: string; text: string; level: number }[] {
  const regex = /<h([23])[^>]*>(.*?)<\/h[23]>/gi;
  const headings: { id: string; text: string; level: number }[] = [];
  let match;
  while ((match = regex.exec(html)) !== null) {
    const level = parseInt(match[1]);
    const text = match[2].replace(/<[^>]+>/g, '').trim();
    const id = text.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-');
    headings.push({ id, text, level });
  }
  return headings;
}

function injectHeadingIds(html: string): string {
  return html.replace(/<h([23])([^>]*)>(.*?)<\/h[23]>/gi, (_, level, attrs, inner) => {
    const text = inner.replace(/<[^>]+>/g, '').trim();
    const id = text.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').replace(/-+/g, '-');
    return `<h${level}${attrs} id="${id}">${inner}</h${level}>`;
  });
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost(params.slug);
  if (!post) return { title: 'Post Not Found' };

  const title = post.seo_title || post.title;
  const description = post.seo_description || post.excerpt;
  const canonical = post.canonical_url || `https://fin.assetclip.com/blog/${post.slug}`;

  return {
    title,
    description,
    alternates: { canonical },
    authors: post.profiles?.full_name ? [{ name: post.profiles.full_name }] : undefined,
    openGraph: {
      type: 'article',
      title,
      description,
      url: canonical,
      publishedTime: post.published_at || undefined,
      modifiedTime: post.updated_at,
      authors: post.profiles?.full_name ? [post.profiles.full_name] : undefined,
      section: post.categories?.name,
      images: post.featured_image_url
        ? [{ url: post.featured_image_url, alt: post.featured_image_alt || post.title, width: 1200, height: 630 }]
        : [],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: post.featured_image_url ? [post.featured_image_url] : [],
    },
  };
}

export default async function BlogPostPage({ params }: Props) {
  const post = await getPost(params.slug);
  if (!post) notFound();

  const [relatedPosts, tags] = await Promise.all([getRelatedPosts(post), getPostTags(post.id)]);

  const headings = extractHeadings(post.content || '');
  const contentWithIds = injectHeadingIds(post.content || '');
  const postUrl = `https://fin.assetclip.com/blog/${post.slug}`;
  const segments = splitContentForAds(contentWithIds);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.seo_description || post.excerpt,
    image: post.featured_image_url || undefined,
    datePublished: post.published_at,
    dateModified: post.updated_at,
    url: postUrl,
    author: {
      '@type': 'Person',
      name: post.profiles?.full_name || 'AssetClip Finance',
    },
    publisher: {
      '@type': 'Organization',
      name: 'AssetClip Finance',
      url: 'https://fin.assetclip.com',
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': postUrl },
    articleSection: post.categories?.name,
    keywords: tags.map((t: any) => t.name).join(', '),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://fin.assetclip.com' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://fin.assetclip.com/blog' },
      ...(post.categories
        ? [{ '@type': 'ListItem', position: 3, name: post.categories.name, item: `https://fin.assetclip.com/category/${post.categories.slug}` }]
        : []),
      { '@type': 'ListItem', position: post.categories ? 4 : 3, name: post.title, item: postUrl },
    ],
  };

  const hasLongContent = contentWithIds.length > 2000;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      {/* Exit-intent popup — desktop only, activates after 8s on mouse leave */}
      <ExitIntentPopup />

      {/* Mobile sticky footer ad */}
      <AdSlot slot="mobile-sticky" />

      <div className="min-h-screen bg-white">
        {/* Header ad — below hero */}
        <AdSlot slot="header" className="py-3 bg-gray-50 border-b border-gray-100" />

        {/* Hero */}
        <div className="bg-gradient-to-b from-green-50 to-white pt-10 pb-8 px-4">
          <div className="max-w-3xl mx-auto">
            <nav className="text-xs text-gray-400 mb-6 flex items-center gap-1.5 flex-wrap" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-green-700 transition-colors">Home</Link>
              <span>/</span>
              <Link href="/blog" className="hover:text-green-700 transition-colors">Blog</Link>
              {post.categories && (
                <>
                  <span>/</span>
                  <Link href={`/category/${post.categories.slug}`} className="hover:text-green-700 transition-colors">
                    {post.categories.name}
                  </Link>
                </>
              )}
              <span>/</span>
              <span className="text-gray-600 truncate max-w-[200px]">{post.title}</span>
            </nav>

            {post.categories && (
              <Link
                href={`/category/${post.categories.slug}`}
                className="inline-block bg-green-100 text-green-700 text-xs font-semibold px-3 py-1 rounded-full mb-4 hover:bg-green-200 transition-colors"
              >
                {post.categories.name}
              </Link>
            )}

            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight mb-4">
              {post.title}
            </h1>

            {post.excerpt && (
              <p className="text-lg text-gray-500 leading-relaxed mb-6">{post.excerpt}</p>
            )}

            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400 pb-6 border-b border-gray-100">
              {post.profiles?.full_name && (
                <span className="font-medium text-gray-600">By {post.profiles.full_name}</span>
              )}
              {post.published_at && (
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  {formatDate(post.published_at)}
                </span>
              )}
              {post.updated_at && post.updated_at !== post.published_at && (
                <span className="flex items-center gap-1.5 text-xs text-gray-400">
                  <RefreshCw className="w-3.5 h-3.5" />
                  Updated {formatDate(post.updated_at)}
                </span>
              )}
              {post.reading_time > 0 && (
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4" />
                  {post.reading_time} min read
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Featured Image */}
        {post.featured_image_url && (
          <div className="max-w-3xl mx-auto px-4 mb-8">
            <div className="aspect-[16/9] relative rounded-2xl overflow-hidden shadow-sm">
              <Image
                src={post.featured_image_url}
                alt={post.featured_image_alt || post.title}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 768px) 100vw, 768px"
              />
            </div>
          </div>
        )}

        {/* Content area with optional sticky TOC */}
        <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
          <div className={`${headings.length >= 3 ? 'grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-12' : 'max-w-3xl'}`}>

            {/* Article body */}
            <div className="min-w-0">
              {/* Mobile TOC */}
              {headings.length >= 3 && (
                <div className="lg:hidden mb-8">
                  <TableOfContents headings={headings} />
                </div>
              )}

              {/* Article content with ad injection */}
              {hasLongContent ? (
                <>
                  <div className="prose-finance" dangerouslySetInnerHTML={{ __html: segments.afterFirstParagraph }} />

                  {/* In-article ad 1 — after first paragraph */}
                  <AdSlot slot="in-article-top" className="my-8" />

                  <div className="prose-finance" dangerouslySetInnerHTML={{ __html: segments.beforeMiddle }} />

                  {/* Inline newsletter mid-article */}
                  <InlineNewsletterSignup
                    source="mid-article"
                    title="Enjoying this guide?"
                    description="Get weekly finance tips in your inbox. Free, practical, and jargon-free."
                    compact
                  />

                  {/* In-article ad 2 — middle */}
                  <AdSlot slot="in-article-mid" className="my-8" />

                  <div className="prose-finance" dangerouslySetInnerHTML={{ __html: segments.beforeConclusion }} />

                  {/* In-article ad 3 — before conclusion */}
                  <AdSlot slot="in-article-bottom" className="my-8" />

                  <div className="prose-finance" dangerouslySetInnerHTML={{ __html: segments.conclusion }} />
                </>
              ) : (
                <div className="prose-finance" dangerouslySetInnerHTML={{ __html: contentWithIds }} />
              )}

              {/* CTA — start budgeting */}
              <CTABlock variant="budget" location={`blog/${post.slug}`} />

              {/* Tags */}
              {tags.length > 0 && (
                <div className="mt-8 pt-6 border-t border-gray-100">
                  <div className="flex items-center gap-2 flex-wrap">
                    <Tag className="w-4 h-4 text-gray-400" />
                    {tags.map((tag: any) => (
                      <span key={tag.id} className="text-xs bg-green-50 text-green-700 px-3 py-1 rounded-full border border-green-100">
                        {tag.name}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Share buttons */}
              <div className="mt-8 pt-6 border-t border-gray-100">
                <ShareButtons url={postUrl} title={post.title} />
              </div>

              {/* Author box */}
              {post.profiles && <AuthorBox author={post.profiles} />}

              {/* Nav */}
              <div className="mt-8 flex items-center justify-between">
                <Link href="/blog" className="flex items-center gap-2 text-sm text-gray-500 hover:text-green-700 transition-colors">
                  <ArrowLeft className="w-4 h-4" /> Back to Blog
                </Link>
                {post.categories && (
                  <Link href={`/category/${post.categories.slug}`} className="flex items-center gap-2 text-sm text-green-700 font-medium hover:text-green-800 transition-colors">
                    More in {post.categories.name} <ArrowRight className="w-4 h-4" />
                  </Link>
                )}
              </div>

              {/* Related Articles */}
              {relatedPosts.length > 0 && (
                <div className="mt-14 pt-10 border-t border-gray-100">
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Related Articles</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    {relatedPosts.map((rp) => <PostCard key={rp.id} post={rp} featured />)}
                  </div>
                </div>
              )}

              {/* CTA — free template */}
              <CTABlock variant="template" location={`blog/${post.slug}-bottom`} />

              {/* Newsletter end-of-post */}
              <div className="mt-4">
                <NewsletterSection />
              </div>
            </div>

            {/* Desktop sticky sidebar */}
            {headings.length >= 3 && (
              <aside className="hidden lg:block">
                <div className="sticky top-6 space-y-6">
                  <TableOfContents headings={headings} />
                  {/* Sidebar ad */}
                  <AdSlot slot="sidebar" />
                  {/* Sidebar newsletter signup */}
                  <div className="bg-green-50 border border-green-100 rounded-2xl p-5">
                    <InlineNewsletterSignup
                      source="sidebar"
                      title="Get weekly tips"
                      description="Practical finance guides, free."
                      compact
                    />
                  </div>
                </div>
              </aside>
            )}
          </div>
        </div>

        {/* Footer ad */}
        <AdSlot slot="footer" className="py-6 bg-gray-50 border-t border-gray-100" />
      </div>
    </>
  );
}
