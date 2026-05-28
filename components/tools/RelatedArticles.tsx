import Link from 'next/link';
import { BookOpen, ArrowRight } from 'lucide-react';

type Article = { href: string; title: string };

export default function RelatedArticles({ articles }: { articles: Article[] }) {
  if (!articles.length) return null;
  return (
    <section className="mt-10">
      <h2 className="text-xl font-bold text-gray-900 mb-4">Related Articles</h2>
      <div className="space-y-3">
        {articles.map((article, i) => (
          <Link
            key={i}
            href={article.href}
            className="flex items-center gap-3 p-4 bg-green-50 border border-green-100 rounded-xl hover:bg-green-100 transition-colors group"
          >
            <BookOpen className="w-4 h-4 text-green-600 flex-shrink-0" />
            <span className="text-sm font-medium text-green-800 flex-1">{article.title}</span>
            <ArrowRight className="w-4 h-4 text-green-500 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        ))}
      </div>
    </section>
  );
}
