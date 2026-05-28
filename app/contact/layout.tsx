import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact Us — AssetClip Finance',
  description: 'Get in touch with AssetClip Finance. Send us a question, suggestion, or partnership inquiry.',
  alternates: { canonical: 'https://fin.assetclip.com/contact' },
  openGraph: {
    type: 'website',
    title: 'Contact Us — AssetClip Finance',
    description: 'Get in touch with AssetClip Finance. Send us a question, suggestion, or partnership inquiry.',
    url: 'https://fin.assetclip.com/contact',
  },
};

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
