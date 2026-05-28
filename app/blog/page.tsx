import { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { supabase, Post, Category } from '@/lib/supabase';
import PostCard from '@/components/PostCard';
import SearchBar from '@/components/SearchBar';

export const revalidate = 1800;

const PAGE_SIZE = 12;

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const categorySlug = searchParams.category;
  const query = searchParams.q;
  const page = Number(searchParams.page) || 1;

  if (categorySlug) {
    const { data: cat } = await supabase.from('categories').select('name, description, seo_title, seo_description').eq('slug', categorySlug).maybeSingle();
    if (cat) {
      return {
        title: cat.seo_title || `${cat.name} Articles`,
        description: cat.seo_description || cat.description || `Browse all ${cat.name} articles on AssetClip Finance.`,
        alternates: { canonical: `https://fin.assetclip.com/blog?category=${categorySlug}` },
        robots: page > 1 ? { index: false, follow: true } : undefined,
      };
    }
  }

  if (query) {
    return {
      title: `Search: "${query}" — AssetClip Finance`,
      description: `Search results for "${query}" — browse matching finance articles.`,
      robots: { index: false, follow: true },
    };
  }

  const canonical = page > 1 ? `https://fin.assetclip.com/blog?page=${page}` : 'https://fin.assetclip.com/blog';

  return {
    title: page > 1 ? `Finance Guides — Page ${page} | AssetClip Finance` : 'Blog — Finance Guides & Articles',
    description: 'Browse all finance articles covering budgeting, saving, investing, personal finance, and debt management.',
    alternates: {
      canonical,
      ...(page > 1 && { prev: `https://fin.assetclip.com/blog${page > 2 ? `?page=${page - 1}` : ''}` }),
    },
    openGraph: {
      type: 'website',
      title: 'Blog — Finance Guides & Articles | AssetClip Finance',
      description: 'Browse all finance articles covering budgeting, saving, investing, personal finance, and debt management.',
      url: 'https://fin.assetclip.com/blog',
    },
  };
}

async function getPosts(query?: string, categorySlug?: string, page = 1): Promise<{ posts: Post[]; total: number }> {
  let baseQuery = supabase
    .from('posts')
    .select('*, categories(*), profiles(*)', { count: 'exact' })
    .eq('status', 'published')
    .order('published_at', { ascending: false });

  if (query) baseQuery = baseQuery.ilike('title', `%${query}%`);

  if (categorySlug) {
    const { data: cat } = await supabase.from('categories').select('id').eq('slug', categorySlug).maybeSingle();
    if (cat) baseQuery = baseQuery.eq('category_id', (cat as any).id);
  }

  const from = (page - 1) * PAGE_SIZE;
  const { data, count } = await baseQuery.range(from, from + PAGE_SIZE - 1);

  return { posts: (data as Post[]) || [], total: count || 0 };
}

async function getCategories(): Promise<Category[]> {
  const { data } = await supabase.from('categories').select('*').order('name');
  return data || [];
}

type Props = { searchParams: { q?: string; category?: string; page?: string } };

export default async function BlogPage({ searchParams }: Props) {
  const query = searchParams.q;
  const categorySlug = searchParams.category;
  const page = Math.max(1, Number(searchParams.page) || 1);
  const isFiltered = !!(query || categorySlug);

  const [{ posts, total }, categories] = await Promise.all([
    getPosts(query, categorySlug, isFiltered ? 1 : page),
    getCategories(),
  ]);

  const totalPages = Math.ceil(total / PAGE_SIZE);
  const activeCategory = categories.find((c) => c.slug === categorySlug);

  const blogSchema = {
    '@context': 'https://schema.org',
    '@type': 'Blog',
    name: 'AssetClip Finance Blog',
    url: 'https://fin.assetclip.com/blog',
    description: 'Finance guides and articles covering budgeting, saving, investing, and personal finance.',
    publisher: { '@type': 'Organization', name: 'AssetClip Finance', url: 'https://fin.assetclip.com' },
  };

  const prevPage = page > 1 ? (page === 2 ? '/blog' : `/blog?page=${page - 1}`) : null;
  const nextPage = page < totalPages && !isFiltered ? `/blog?page=${page + 1}` : null;

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }} />

      {/* Pagination link tags for SEO */}
      {prevPage && <link rel="prev" href={`https://fin.assetclip.com${prevPage}`} />}
      {nextPage && <link rel="next" href={`https://fin.assetclip.com${nextPage}`} />}

      <div className="min-h-screen bg-white">
        <div className="bg-gradient-to-b from-green-50 to-white py-12 px-4">
          <div className="max-w-6xl mx-auto">
            <nav className="text-xs text-gray-400 mb-4 flex items-center gap-1.5" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-green-700 transition-colors">Home</Link>
              <ChevronRight className="w-3 h-3" />
              <span className="text-gray-600">Blog</span>
              {activeCategory && (
                <>
                  <ChevronRight className="w-3 h-3" />
                  <span className="text-gray-600">{activeCategory.name}</span>
                </>
              )}
            </nav>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
              {activeCategory ? activeCategory.name : query ? `Results for "${query}"` : 'All Finance Guides'}
            </h1>
            {activeCategory?.description && (
              <p className="text-gray-500 text-base mb-5 max-w-2xl">{activeCategory.description}</p>
            )}
            <SearchBar defaultValue={query || ''} />
          </div>
        </div>

        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10">
          {/* Category filter pills */}
          <div className="flex flex-wrap gap-2 mb-8">
            <Link
              href="/blog"
              className={`text-sm px-4 py-1.5 rounded-full border font-medium transition-colors ${!categorySlug && !query ? 'bg-green-700 text-white border-green-700' : 'text-gray-600 border-gray-200 hover:border-green-300 hover:text-green-700'}`}
            >
              All
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/blog?category=${cat.slug}`}
                className={`text-sm px-4 py-1.5 rounded-full border font-medium transition-colors ${categorySlug === cat.slug ? 'bg-green-700 text-white border-green-700' : 'text-gray-600 border-gray-200 hover:border-green-300 hover:text-green-700'}`}
              >
                {cat.name}
              </Link>
            ))}
          </div>

          {/* Result count */}
          {!isFiltered && total > 0 && (
            <p className="text-sm text-gray-400 mb-5">
              Showing {((page - 1) * PAGE_SIZE) + 1}–{Math.min(page * PAGE_SIZE, total)} of {total} articles
            </p>
          )}

          {/* Post grid */}
          {posts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} featured />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <div className="w-16 h-16 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl text-green-300 font-bold">$</span>
              </div>
              <p className="text-gray-500 text-sm">
                {query ? `No articles found for "${query}".` : 'No articles published yet.'}
              </p>
              {query && (
                <Link href="/blog" className="mt-4 inline-flex items-center gap-1.5 text-sm text-green-700 font-medium hover:text-green-800 transition-colors">
                  View all articles <ArrowRight className="w-4 h-4" />
                </Link>
              )}
            </div>
          )}

          {/* Pagination — only for unfiltered listing */}
          {!isFiltered && totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-12">
              {prevPage ? (
                <Link
                  href={prevPage}
                  className="flex items-center gap-1.5 px-4 py-2 border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:border-green-300 hover:text-green-700 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" /> Previous
                </Link>
              ) : (
                <span className="flex items-center gap-1.5 px-4 py-2 border border-gray-100 rounded-xl text-sm font-medium text-gray-300 cursor-default">
                  <ChevronLeft className="w-4 h-4" /> Previous
                </span>
              )}

              <div className="flex items-center gap-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => {
                  const isActive = p === page;
                  const isNear = Math.abs(p - page) <= 1 || p === 1 || p === totalPages;
                  if (!isNear) {
                    if (p === 2 || p === totalPages - 1) return <span key={p} className="text-gray-400 px-1">…</span>;
                    return null;
                  }
                  return (
                    <Link
                      key={p}
                      href={p === 1 ? '/blog' : `/blog?page=${p}`}
                      className={`w-9 h-9 flex items-center justify-center rounded-xl text-sm font-medium transition-colors ${isActive ? 'bg-green-700 text-white' : 'border border-gray-200 text-gray-600 hover:border-green-300 hover:text-green-700'}`}
                    >
                      {p}
                    </Link>
                  );
                })}
              </div>

              {nextPage ? (
                <Link
                  href={nextPage}
                  className="flex items-center gap-1.5 px-4 py-2 border border-gray-200 rounded-xl text-sm font-medium text-gray-600 hover:border-green-300 hover:text-green-700 transition-colors"
                >
                  Next <ChevronRight className="w-4 h-4" />
                </Link>
              ) : (
                <span className="flex items-center gap-1.5 px-4 py-2 border border-gray-100 rounded-xl text-sm font-medium text-gray-300 cursor-default">
                  Next <ChevronRight className="w-4 h-4" />
                </span>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
