// Ad system configuration — set ADS_ENABLED=true in .env to activate
// When disabled, ad slots render nothing (no layout shift, no empty space)

export const ADS_ENABLED = process.env.NEXT_PUBLIC_ADS_ENABLED === 'true';

export type AdSlot =
  | 'header'
  | 'in-article-top'
  | 'in-article-mid'
  | 'in-article-bottom'
  | 'sidebar'
  | 'footer'
  | 'mobile-sticky';

// Slot dimensions for future ad network integration
export const AD_SLOT_SIZES: Record<AdSlot, { width: number; height: number; label: string }> = {
  'header':           { width: 728, height: 90,  label: 'Leaderboard (728x90)' },
  'in-article-top':   { width: 728, height: 90,  label: 'In-Article Top (728x90)' },
  'in-article-mid':   { width: 336, height: 280, label: 'In-Article Mid (336x280)' },
  'in-article-bottom':{ width: 336, height: 280, label: 'In-Article Bottom (336x280)' },
  'sidebar':          { width: 300, height: 250, label: 'Sidebar (300x250)' },
  'footer':           { width: 728, height: 90,  label: 'Footer (728x90)' },
  'mobile-sticky':    { width: 320, height: 50,  label: 'Mobile Sticky (320x50)' },
};
