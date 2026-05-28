import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import PublicLayout from '@/components/PublicLayout';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

// Analytics IDs — configure via environment variables:
// NEXT_PUBLIC_GA_ID     → Google Analytics 4 Measurement ID (e.g. G-XXXXXXXXXX)
// NEXT_PUBLIC_GSC_TOKEN → Google Search Console HTML meta tag token
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const GSC_TOKEN = process.env.NEXT_PUBLIC_GSC_TOKEN;

export const metadata: Metadata = {
  metadataBase: new URL('https://fin.assetclip.com'),
  title: {
    default: 'AssetClip Finance — Simple Finance Guides for Smarter Money Decisions',
    template: '%s | AssetClip Finance',
  },
  description:
    'Simple, practical finance guides covering personal finance, budgeting, saving, investing, and debt management. Make smarter money decisions today.',
  keywords: ['personal finance', 'budgeting', 'saving money', 'investing basics', 'financial education'],
  authors: [{ name: 'AssetClip Finance', url: 'https://fin.assetclip.com' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://fin.assetclip.com',
    siteName: 'AssetClip Finance',
    title: 'AssetClip Finance — Simple Finance Guides',
    description: 'Simple, practical finance guides for smarter money decisions.',
    images: [{ url: '/og-default.png', width: 1200, height: 630, alt: 'AssetClip Finance' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AssetClip Finance',
    description: 'Simple finance guides for smarter money decisions.',
    images: ['/og-default.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  // Google Search Console site verification (set NEXT_PUBLIC_GSC_TOKEN)
  ...(GSC_TOKEN && { verification: { google: GSC_TOKEN } }),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <head>
        {/* Google Analytics 4 — activated when NEXT_PUBLIC_GA_ID is set */}
        {GA_ID && (
          <>
            <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
            <script
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}',{page_path:window.location.pathname});`,
              }}
            />
          </>
        )}
      </head>
      <body className="font-sans bg-white text-gray-900 min-h-screen">
        {/* Accessibility: skip navigation link for keyboard and screen reader users */}
        <a href="#main-content" className="skip-link">Skip to main content</a>
        <PublicLayout>{children}</PublicLayout>
      </body>
    </html>
  );
}
