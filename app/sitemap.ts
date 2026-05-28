import { MetadataRoute } from 'next';
import { supabase } from '@/lib/supabase';
import { ALL_TOOLS } from '@/lib/tools/data';

export const revalidate = 3600;

const BASE_URL = 'https://fin.assetclip.com';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [postsRes, categoriesRes] = await Promise.all([
    supabase
      .from('posts')
      .select('slug, updated_at, published_at, is_featured')
      .eq('status', 'published')
      .order('published_at', { ascending: false }),
    supabase.from('categories').select('slug, created_at'),
  ]);

  const posts = postsRes.data || [];
  const categories = categoriesRes.data || [];

  const staticPages: MetadataRoute.Sitemap = [
    { url: BASE_URL, lastModified: new Date(), changeFrequency: 'daily', priority: 1 },
    { url: `${BASE_URL}/blog`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.9 },
    { url: `${BASE_URL}/tools`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${BASE_URL}/about`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${BASE_URL}/contact`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
    { url: `${BASE_URL}/privacy-policy`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
    { url: `${BASE_URL}/terms`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.3 },
  ];

  // Category pillar pages — elevated priority for topical authority
  const categoryPages: MetadataRoute.Sitemap = categories.map((cat) => ({
    url: `${BASE_URL}/category/${cat.slug}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.85,
  }));

  // Blog post pages — featured posts get higher priority
  const postPages: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: post.updated_at ? new Date(post.updated_at) : new Date(),
    changeFrequency: 'weekly' as const,
    priority: post.is_featured ? 0.9 : 0.8,
  }));

  const toolPages: MetadataRoute.Sitemap = ALL_TOOLS.map((tool) => ({
    url: `${BASE_URL}/tools/${tool.slug}`,
    lastModified: new Date(tool.lastUpdated),
    changeFrequency: 'monthly' as const,
    priority: 0.75,
  }));

  return [...staticPages, ...categoryPages, ...postPages, ...toolPages];
}
