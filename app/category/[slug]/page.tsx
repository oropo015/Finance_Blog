import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Clock, BookOpen, ChevronRight } from 'lucide-react';
import { supabase, Post, Category, formatDateShort } from '@/lib/supabase';
import NewsletterSection from '@/components/NewsletterSection';

export const revalidate = 3600;

type Props = { params: { slug: string } };
type FaqItem = { q: string; a: string };

async function getCategory(slug: string) {
  const { data } = await supabase.from('categories').select('*').eq('slug', slug).maybeSingle();
  return data as (Category & { pillar_content: string; pillar_faq: string }) | null;
}

async function getCategoryPosts(categoryId: string): Promise<Post[]> {
  const { data } = await supabase
    .from('posts')
    .select('id, title, slug, excerpt, featured_image_url, featured_image_alt, reading_time, published_at, updated_at, is_featured, categories(id,name,slug)')
    .eq('status', 'published')
    .eq('category_id', categoryId)
    .order('published_at', { ascending: false });
  return (data as unknown as Post[]) || [];
}

async function getOtherCategories(currentSlug: string): Promise<Category[]> {
  const { data } = await supabase.from('categories').select('id,name,slug,description').neq('slug', currentSlug).order('name');
  return (data as unknown as Category[]) || [];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = await getCategory(params.slug);
  if (!category) return { title: 'Category Not Found' };
  const title = category.seo_title || `${category.name} Guides — AssetClip Finance`;
  const description = category.seo_description || category.description || `Browse all ${category.name} articles on AssetClip Finance.`;
  const canonical = `https://fin.assetclip.com/category/${params.slug}`;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: { type: 'website', title, description, url: canonical },
  };
}

export default async function CategoryPage({ params }: Props) {
  const category = await getCategory(params.slug);
  if (!category) notFound();

  const [posts, otherCategories] = await Promise.all([
    getCategoryPosts(category.id),
    getOtherCategories(params.slug),
  ]);

  let faqItems: FaqItem[] = [];
  try { faqItems = category.pillar_faq ? JSON.parse(category.pillar_faq) : []; } catch {}

  const hasPillar = !!category.pillar_content?.trim();
  const pageUrl = `https://fin.assetclip.com/category/${category.slug}`;

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://fin.assetclip.com' },
      { '@type': 'ListItem', position: 2, name: 'Blog', item: 'https://fin.assetclip.com/blog' },
      { '@type': 'ListItem', position: 3, name: category.name, item: pageUrl },
    ],
  };

  const collectionSchema = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: category.seo_title || `${category.name} Guides`,
    description: category.seo_description || category.description,
    url: pageUrl,
    publisher: { '@type': 'Organization', name: 'AssetClip Finance', url: 'https://fin.assetclip.com' },
    hasPart: posts.slice(0, 10).map((p) => ({
      '@type': 'Article',
      headline: p.title,
      url: `https://fin.assetclip.com/blog/${p.slug}`,
    })),
  };

  const faqSchema = faqItems.length > 0 ? {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqItems.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  } : null;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collectionSchema) }} />
      {faqSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />}

      <div className="min-h-screen bg-white">
        {/* Hero */}
        <div className="bg-gradient-to-b from-green-50 to-white pt-10 pb-12 px-4">
          <div className="max-w-4xl mx-auto">
            <nav className="text-xs text-gray-400 mb-5 flex items-center gap-1.5 flex-wrap" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-green-700 transition-colors">Home</Link>
              <ChevronRight className="w-3 h-3" />
              <Link href="/blog" className="hover:text-green-700 transition-colors">Blog</Link>
              <ChevronRight className="w-3 h-3" />
              <span className="text-gray-700 font-medium">{category.name}</span>
            </nav>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">{category.name}</h1>
            {category.description && (
              <p className="text-gray-500 text-lg max-w-2xl leading-relaxed mb-4">{category.description}</p>
            )}
            <div className="flex items-center gap-4 text-sm text-gray-500">
              <span className="flex items-center gap-1.5">
                <BookOpen className="w-4 h-4 text-green-600" />
                {posts.length} article{posts.length !== 1 ? 's' : ''}
              </span>
            </div>
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main column */}
            <div className="lg:col-span-2 min-w-0">

              {/* Pillar intro */}
              {hasPillar && (
                <div className="prose-finance mb-12 pb-10 border-b border-gray-100">
                  <div dangerouslySetInnerHTML={{ __html: category.pillar_content }} />
                </div>
              )}

              {/* Articles list */}
              <div className="mb-10">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-gray-900">
                    {hasPillar ? 'All Articles in This Guide' : `All ${category.name} Articles`}
                  </h2>
                  <span className="text-sm text-gray-400">{posts.length} total</span>
                </div>

                {posts.length > 0 ? (
                  <div className="space-y-4">
                    {posts.map((post, idx) => (
                      <article
                        key={post.id}
                        className="group flex gap-4 p-4 rounded-2xl border border-gray-100 hover:border-green-200 hover:bg-green-50/30 transition-all"
                      >
                        {post.featured_image_url ? (
                          <Link href={`/blog/${post.slug}`} className="flex-shrink-0">
                            <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl overflow-hidden bg-green-50">
                              <Image
                                src={post.featured_image_url}
                                alt={post.featured_image_alt || post.title}
                                width={96}
                                height={96}
                                className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-200"
                                loading={idx < 4 ? 'eager' : 'lazy'}
                              />
                            </div>
                          </Link>
                        ) : (
                          <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-xl bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center flex-shrink-0">
                            <span className="text-green-300 text-2xl font-bold">$</span>
                          </div>
                        )}
                        <div className="flex-1 min-w-0">
                          <Link href={`/blog/${post.slug}`}>
                            <h3 className="font-semibold text-gray-900 group-hover:text-green-700 transition-colors leading-snug mb-1.5 line-clamp-2">
                              {post.title}
                            </h3>
                          </Link>
                          {post.excerpt && (
                            <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed mb-2">{post.excerpt}</p>
                          )}
                          <div className="flex items-center gap-3 text-xs text-gray-400 flex-wrap">
                            {post.published_at && <span>{formatDateShort(post.published_at)}</span>}
                            {post.reading_time > 0 && (
                              <span className="flex items-center gap-1">
                                <Clock className="w-3 h-3" /> {post.reading_time} min read
                              </span>
                            )}
                            <Link href={`/blog/${post.slug}`} className="ml-auto text-green-700 font-medium flex items-center gap-1 hover:text-green-800 transition-colors">
                              Read <ArrowRight className="w-3.5 h-3.5" />
                            </Link>
                          </div>
                        </div>
                      </article>
                    ))}
                  </div>
                ) : (
                  <div className="bg-green-50 rounded-2xl p-10 text-center">
                    <p className="text-gray-500 text-sm">No articles in this category yet. Check back soon!</p>
                  </div>
                )}
              </div>

              {/* FAQ section */}
              {faqItems.length > 0 && (
                <div className="mt-12 pt-10 border-t border-gray-100">
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Frequently Asked Questions</h2>
                  <div className="space-y-4">
                    {faqItems.map((faq, i) => (
                      <div key={i} className="border border-gray-100 rounded-2xl p-5 hover:border-green-100 transition-colors">
                        <h3 className="font-semibold text-gray-900 mb-2">{faq.q}</h3>
                        <p className="text-sm text-gray-600 leading-relaxed">{faq.a}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-14">
                <NewsletterSection />
              </div>
            </div>

            {/* Sidebar */}
            <aside className="space-y-6">
              {/* In-category nav */}
              {posts.length > 0 && (
                <div className="bg-green-50 border border-green-100 rounded-2xl p-5 sticky top-6">
                  <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">In this topic</h2>
                  <ul className="space-y-2">
                    {posts.slice(0, 8).map((p) => (
                      <li key={p.id}>
                        <Link
                          href={`/blog/${p.slug}`}
                          className="text-sm text-green-700 hover:text-green-800 hover:underline transition-colors block leading-snug py-0.5"
                        >
                          {p.title}
                        </Link>
                      </li>
                    ))}
                  </ul>
                  {posts.length > 8 && (
                    <p className="text-xs text-gray-400 mt-3">+{posts.length - 8} more articles</p>
                  )}
                </div>
              )}

              {/* Other topics */}
              <div>
                <h2 className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-3">Other Topics</h2>
                <div className="space-y-2">
                  {otherCategories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/category/${cat.slug}`}
                      className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-white border border-gray-100 hover:bg-green-50 hover:border-green-200 text-sm font-medium text-gray-700 hover:text-green-700 transition-all group"
                    >
                      {cat.name}
                      <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </Link>
                  ))}
                </div>
              </div>

              <Link href="/blog" className="flex items-center gap-2 text-sm text-gray-500 hover:text-green-700 transition-colors">
                <ArrowRight className="w-4 h-4 rotate-180" /> All articles
              </Link>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
}
