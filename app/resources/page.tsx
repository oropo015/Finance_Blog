import { Metadata } from 'next';
import Link from 'next/link';
import { Download, FileText, ChartBar as BarChart2, SquareCheck as CheckSquare, ArrowRight } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Free Finance Resources',
  description: 'Download free budget templates, savings trackers, and financial checklists to help you take control of your money.',
  alternates: { canonical: 'https://fin.assetclip.com/resources' },
};

type LeadMagnet = {
  id: string;
  title: string;
  description: string;
  category: string;
  download_count: number;
};

const categoryIcons: Record<string, React.ReactNode> = {
  'budget-template': <FileText className="w-5 h-5 text-green-700" />,
  'savings-tracker': <BarChart2 className="w-5 h-5 text-green-700" />,
  'checklist':       <CheckSquare className="w-5 h-5 text-green-700" />,
  'general':         <Download className="w-5 h-5 text-green-700" />,
};

const categoryLabels: Record<string, string> = {
  'budget-template': 'Budget Template',
  'savings-tracker': 'Savings Tracker',
  'checklist':       'Checklist',
  'general':         'Resource',
};

async function getLeadMagnets(): Promise<LeadMagnet[]> {
  const { data } = await supabase
    .from('lead_magnets')
    .select('id, title, description, category, download_count')
    .eq('is_active', true)
    .order('created_at', { ascending: false });
  return data || [];
}

export default async function ResourcesPage() {
  const resources = await getLeadMagnets();

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-b from-green-50 to-white pt-14 pb-12 px-4 text-center">
        <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 text-xs font-semibold px-3 py-1.5 rounded-full mb-5">
          <Download className="w-3.5 h-3.5" /> Free Downloads
        </div>
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
          Free Finance Resources
        </h1>
        <p className="text-gray-500 max-w-xl mx-auto text-sm leading-relaxed">
          Download free templates, trackers, and checklists to help you budget, save, and manage money with confidence.
        </p>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 pb-20">
        {resources.length === 0 ? (
          <div className="text-center py-20">
            <div className="w-16 h-16 bg-green-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Download className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-lg font-semibold text-gray-900 mb-2">Resources Coming Soon</h2>
            <p className="text-gray-500 text-sm max-w-sm mx-auto mb-6">
              We&apos;re preparing practical finance tools and templates. Subscribe to be first to know.
            </p>
            <Link
              href="/#newsletter"
              className="inline-flex items-center gap-2 bg-green-700 text-white px-5 py-2.5 rounded-xl text-sm font-semibold hover:bg-green-800 transition-colors"
            >
              Get notified <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8">
            {resources.map((resource) => (
              <div
                key={resource.id}
                className="bg-white border border-gray-100 rounded-2xl p-6 hover:border-green-200 hover:shadow-sm transition-all group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-50 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-green-100 transition-colors">
                    {categoryIcons[resource.category] || categoryIcons.general}
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] font-semibold uppercase tracking-wide text-green-600 mb-1 block">
                      {categoryLabels[resource.category] || 'Resource'}
                    </span>
                    <h2 className="text-base font-bold text-gray-900 mb-1">{resource.title}</h2>
                    <p className="text-sm text-gray-500 leading-relaxed mb-4">{resource.description}</p>
                    <div className="flex items-center justify-between">
                      <Link
                        href={`/resources/${resource.id}`}
                        className="inline-flex items-center gap-1.5 text-sm font-semibold text-green-700 hover:text-green-800 transition-colors"
                      >
                        <Download className="w-4 h-4" /> Free Download
                      </Link>
                      {resource.download_count > 0 && (
                        <span className="text-xs text-gray-400">
                          {resource.download_count.toLocaleString()} downloads
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
