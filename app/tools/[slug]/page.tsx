import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Calculator as CalcIcon, ChevronRight, CircleCheck as CheckCircle, Code as Code2, BookOpen, CircleAlert as AlertCircle } from 'lucide-react';
import { ALL_TOOLS, getToolBySlug, getRelatedTools } from '@/lib/tools/data';
import { getCalculator } from '@/lib/tools/index';
import CalculatorCard from '@/components/tools/CalculatorCard';
import FAQSection from '@/components/tools/FAQSection';
import RelatedTools from '@/components/tools/RelatedTools';
import RelatedArticles from '@/components/tools/RelatedArticles';

type Props = { params: { slug: string } };

export function generateStaticParams() {
  return ALL_TOOLS.map((tool) => ({ slug: tool.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const tool = getToolBySlug(params.slug);
  if (!tool) return { title: 'Tool Not Found' };
  const canonical = `https://fin.assetclip.com/tools/${tool.slug}`;
  return {
    title: `${tool.title} — Free Online Calculator`,
    description: tool.description,
    alternates: { canonical },
    openGraph: {
      type: 'website',
      title: tool.title,
      description: tool.description,
      url: canonical,
    },
  };
}

export default function ToolPage({ params }: Props) {
  const tool = getToolBySlug(params.slug);
  if (!tool) notFound();

  const ToolCalculator = getCalculator(params.slug);
  const relatedTools = getRelatedTools(tool.relatedToolSlugs);

  const toolUrl = `https://fin.assetclip.com/tools/${tool.slug}`;

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: tool.title,
    applicationCategory: 'FinanceApplication',
    description: tool.description,
    url: toolUrl,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    operatingSystem: 'Web',
    dateModified: tool.lastUpdated,
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: tool.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: { '@type': 'Answer', text: faq.answer },
    })),
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://fin.assetclip.com' },
      { '@type': 'ListItem', position: 2, name: 'Tools', item: 'https://fin.assetclip.com/tools' },
      { '@type': 'ListItem', position: 3, name: tool.categoryLabel, item: `https://fin.assetclip.com/tools#${tool.category}` },
      { '@type': 'ListItem', position: 4, name: tool.title, item: toolUrl },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />

      <div className="min-h-screen bg-white">
        {/* Hero */}
        <div className="bg-gradient-to-b from-green-50 to-white pt-8 pb-6 px-4">
          <div className="max-w-4xl mx-auto">
            {/* Breadcrumb */}
            <nav className="text-xs text-gray-400 mb-6 flex items-center gap-1.5 flex-wrap" aria-label="Breadcrumb">
              <Link href="/" className="hover:text-green-700 transition-colors">Home</Link>
              <ChevronRight className="w-3 h-3" />
              <Link href="/tools" className="hover:text-green-700 transition-colors">Tools</Link>
              <ChevronRight className="w-3 h-3" />
              <Link href={`/tools#${tool.category}`} className="hover:text-green-700 transition-colors">{tool.categoryLabel}</Link>
              <ChevronRight className="w-3 h-3" />
              <span className="text-gray-600 truncate max-w-[200px]">{tool.shortTitle}</span>
            </nav>

            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center flex-shrink-0">
                <CalcIcon className="w-6 h-6 text-green-700" />
              </div>
              <div>
                <span className="inline-block bg-green-100 text-green-700 text-xs font-semibold px-2.5 py-1 rounded-full mb-2">
                  {tool.categoryLabel}
                </span>
                <h1 className="text-3xl md:text-4xl font-bold text-gray-900 leading-tight">{tool.title}</h1>
              </div>
            </div>

            <p className="text-lg text-gray-500 leading-relaxed max-w-3xl">{tool.description}</p>
          </div>
        </div>

        {/* Main content */}
        <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-10">

            {/* Left: content */}
            <div className="space-y-10 min-w-0">
              {/* Introduction */}
              <section>
                <p className="text-gray-700 leading-relaxed text-base">{tool.intro}</p>
              </section>

              {/* How It Works */}
              <section>
                <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  How to Use This Calculator
                </h2>
                <ol className="space-y-3">
                  {tool.howItWorksSteps.map((step, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="w-6 h-6 bg-green-700 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <p className="text-gray-600 text-sm leading-relaxed">{step}</p>
                    </li>
                  ))}
                </ol>
              </section>

              {/* Formula */}
              {tool.formula && (
                <section>
                  <h2 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <Code2 className="w-5 h-5 text-green-600" />
                    The Formula
                  </h2>
                  <div className="bg-gray-900 text-green-400 rounded-xl px-5 py-4 font-mono text-sm leading-relaxed whitespace-pre-wrap overflow-x-auto">
                    {tool.formula}
                  </div>
                  {tool.example && (
                    <div className="mt-4 bg-green-50 border border-green-100 rounded-xl px-5 py-4">
                      <p className="text-xs font-semibold text-green-700 mb-1 flex items-center gap-1.5">
                        <BookOpen className="w-3.5 h-3.5" /> Example
                      </p>
                      <p className="text-sm text-gray-700">{tool.example}</p>
                    </div>
                  )}
                </section>
              )}

              {/* FAQ */}
              <FAQSection faqs={tool.faqs} />

              {/* Related Articles */}
              <RelatedArticles articles={tool.relatedArticles} />

              {/* Disclaimer */}
              <section className="bg-amber-50 border border-amber-100 rounded-xl px-5 py-4">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                  <p className="text-xs text-amber-700 leading-relaxed">
                    <strong>Educational purposes only.</strong> This calculator provides estimates based on the inputs you provide. Results are not financial advice. Consult a qualified financial professional before making important financial decisions. Actual results may vary based on your specific situation.
                  </p>
                </div>
              </section>
            </div>

            {/* Right: calculator + related */}
            <aside className="space-y-8">
              <div className="lg:sticky lg:top-6">
                <CalculatorCard>
                  {ToolCalculator ? (
                    <ToolCalculator />
                  ) : (
                    <div className="text-center py-8 text-gray-400">
                      <CalcIcon className="w-8 h-8 mx-auto mb-2 opacity-50" />
                      <p className="text-sm">Calculator coming soon</p>
                    </div>
                  )}
                </CalculatorCard>

                <RelatedTools tools={relatedTools} />
              </div>
            </aside>
          </div>
        </div>
      </div>
    </>
  );
}
