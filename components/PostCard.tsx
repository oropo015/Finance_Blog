import Link from 'next/link';
import Image from 'next/image';
import { Clock, Calendar } from 'lucide-react';
import { Post, formatDateShort } from '@/lib/supabase';

type PostCardProps = {
  post: Post;
  featured?: boolean;
};

export default function PostCard({ post, featured = false }: PostCardProps) {
  if (featured) {
    return (
      <article className="group bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-md transition-all duration-200">
        <Link href={`/blog/${post.slug}`} className="block">
          <div className="aspect-[16/9] relative bg-green-50 overflow-hidden">
            {post.featured_image_url ? (
              <Image
                src={post.featured_image_url}
                alt={post.featured_image_alt || post.title}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-300"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center">
                <span className="text-green-200 text-5xl font-bold select-none">$</span>
              </div>
            )}
            {post.categories && (
              <span className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm text-green-700 text-xs font-semibold px-2.5 py-1 rounded-full border border-green-100">
                {post.categories.name}
              </span>
            )}
            {post.is_featured && (
              <span className="absolute top-3 right-3 bg-green-700 text-white text-xs font-semibold px-2.5 py-1 rounded-full">
                Featured
              </span>
            )}
          </div>
        </Link>
        <div className="p-5">
          <Link href={`/blog/${post.slug}`}>
            <h2 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-2 group-hover:text-green-700 transition-colors leading-snug">
              {post.title}
            </h2>
          </Link>
          {post.excerpt && (
            <p className="text-sm text-gray-500 line-clamp-2 mb-4 leading-relaxed">{post.excerpt}</p>
          )}
          <div className="flex items-center gap-3 text-xs text-gray-400">
            {post.published_at && (
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5" />
                {formatDateShort(post.published_at)}
              </span>
            )}
            {post.reading_time > 0 && (
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                {post.reading_time} min read
              </span>
            )}
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex gap-4 py-5 border-b border-gray-100 last:border-0">
      <Link href={`/blog/${post.slug}`} className="flex-shrink-0">
        <div className="w-20 h-20 rounded-xl overflow-hidden bg-green-50">
          {post.featured_image_url ? (
            <Image
              src={post.featured_image_url}
              alt={post.featured_image_alt || post.title}
              width={80}
              height={80}
              className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-200"
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-green-50 to-green-100 flex items-center justify-center">
              <span className="text-green-300 text-xl font-bold">$</span>
            </div>
          )}
        </div>
      </Link>
      <div className="flex-1 min-w-0">
        {post.categories && (
          <Link href={`/category/${post.categories.slug}`} className="text-xs font-semibold text-green-700 uppercase tracking-wide hover:text-green-800 transition-colors">
            {post.categories.name}
          </Link>
        )}
        <Link href={`/blog/${post.slug}`}>
          <h3 className="text-sm font-semibold text-gray-900 mt-0.5 line-clamp-2 group-hover:text-green-700 transition-colors leading-snug">
            {post.title}
          </h3>
        </Link>
        <div className="flex items-center gap-3 mt-1.5 text-xs text-gray-400">
          {post.published_at && <span>{formatDateShort(post.published_at)}</span>}
          {post.reading_time > 0 && <span>{post.reading_time} min read</span>}
        </div>
      </div>
    </article>
  );
}
