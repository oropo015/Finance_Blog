import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { supabase } from '@/lib/supabase';
import LeadMagnetDownloadForm from './DownloadForm';

type Props = { params: { id: string } };

type LeadMagnet = {
  id: string;
  title: string;
  description: string;
  category: string;
  file_path: string;
  file_name: string;
};

async function getMagnet(id: string): Promise<LeadMagnet | null> {
  const { data } = await supabase
    .from('lead_magnets')
    .select('id, title, description, category, file_path, file_name')
    .eq('id', id)
    .eq('is_active', true)
    .maybeSingle();
  return data as LeadMagnet | null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const magnet = await getMagnet(params.id);
  if (!magnet) return { title: 'Resource Not Found' };
  return {
    title: `Download: ${magnet.title}`,
    description: magnet.description,
    robots: { index: false },
  };
}

export default async function ResourceDownloadPage({ params }: Props) {
  const magnet = await getMagnet(params.id);
  if (!magnet) notFound();

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white flex items-center justify-center px-4 py-20">
      <LeadMagnetDownloadForm magnet={magnet} />
    </div>
  );
}
