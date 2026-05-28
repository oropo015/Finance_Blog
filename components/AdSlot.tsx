'use client';

import { ADS_ENABLED, AD_SLOT_SIZES, AdSlot } from '@/lib/ads';

interface Props {
  slot: AdSlot;
  className?: string;
}

// Lazy-loaded ad placeholder — replace inner div content with actual ad network tag
// e.g. Google AdSense: <ins className="adsbygoogle" ... />
export default function AdSlotComponent({ slot, className = '' }: Props) {
  if (!ADS_ENABLED) return null;

  const size = AD_SLOT_SIZES[slot];

  if (slot === 'mobile-sticky') {
    return (
      <div
        className={`fixed bottom-0 left-0 right-0 z-40 flex items-center justify-center bg-white border-t border-gray-200 md:hidden ${className}`}
        style={{ minHeight: 64 }}
      >
        <p className="text-[10px] text-gray-400 absolute top-1 left-1/2 -translate-x-1/2 uppercase tracking-wide">
          Advertisement
        </p>
        <div
          className="bg-gray-100 flex items-center justify-center"
          style={{ width: size.width, height: size.height, maxWidth: '100%' }}
        >
          {/* AD NETWORK CODE HERE */}
          <span className="text-xs text-gray-400">{size.label}</span>
        </div>
      </div>
    );
  }

  if (slot === 'sidebar') {
    return (
      <div className={`w-full ${className}`}>
        <p className="text-[10px] text-gray-400 uppercase tracking-wide text-center mb-1">Advertisement</p>
        <div
          className="bg-gray-100 rounded-xl flex items-center justify-center mx-auto"
          style={{ width: size.width, height: size.height, maxWidth: '100%' }}
        >
          {/* AD NETWORK CODE HERE */}
          <span className="text-xs text-gray-400">{size.label}</span>
        </div>
      </div>
    );
  }

  return (
    <div className={`w-full ${className}`}>
      <p className="text-[10px] text-gray-400 uppercase tracking-wide text-center mb-1">Advertisement</p>
      <div
        className="bg-gray-100 rounded-xl flex items-center justify-center mx-auto"
        style={{ width: size.width, height: size.height, maxWidth: '100%' }}
      >
        {/* AD NETWORK CODE HERE */}
        <span className="text-xs text-gray-400">{size.label}</span>
      </div>
    </div>
  );
}
