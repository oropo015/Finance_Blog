'use client';

import { useState } from 'react';
import { Download, Mail, ArrowRight, CircleCheck as CheckCircle, Lock } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { trackLeadMagnetDownload } from '@/lib/tracking';

type Magnet = {
  id: string;
  title: string;
  description: string;
  category: string;
  file_path: string;
  file_name: string;
};

export default function LeadMagnetDownloadForm({ magnet }: { magnet: Magnet }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus('loading');

    try {
      // Save email gate (upsert — allow re-download)
      await supabase.from('lead_magnet_requests').upsert(
        { lead_magnet_id: magnet.id, email: email.trim().toLowerCase() },
        { onConflict: 'lead_magnet_id,email' }
      );

      // Increment download count
      await supabase.rpc('increment_lead_magnet_downloads', { magnet_id: magnet.id });

      // Generate signed URL (1 hour expiry)
      if (magnet.file_path) {
        const { data: signed } = await supabase.storage
          .from('lead-magnets')
          .createSignedUrl(magnet.file_path, 3600, { download: magnet.file_name || true });
        if (signed?.signedUrl) {
          setDownloadUrl(signed.signedUrl);
        }
      }

      trackLeadMagnetDownload(magnet.title);
      setStatus('success');
    } catch {
      setStatus('error');
    }
  };

  return (
    <div className="w-full max-w-md">
      <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
        <div className="bg-gradient-to-br from-green-700 to-green-800 px-8 py-8 text-center">
          <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <Download className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-xl font-bold text-white mb-2">{magnet.title}</h1>
          <p className="text-green-100 text-sm leading-relaxed">{magnet.description}</p>
        </div>

        <div className="px-8 py-8">
          {status === 'success' ? (
            <div className="text-center">
              <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
              <h2 className="text-lg font-bold text-gray-900 mb-2">You&apos;re all set!</h2>
              <p className="text-sm text-gray-500 mb-6">
                Your free resource is ready to download.
              </p>
              {downloadUrl ? (
                <a
                  href={downloadUrl}
                  download={magnet.file_name}
                  className="inline-flex items-center gap-2 bg-green-700 text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-green-800 transition-colors"
                >
                  <Download className="w-4 h-4" /> Download Now
                </a>
              ) : (
                <p className="text-sm text-gray-400">
                  Your download link will be emailed to you shortly.
                </p>
              )}
            </div>
          ) : (
            <>
              <div className="flex items-center gap-2 text-xs text-gray-500 bg-gray-50 rounded-xl px-4 py-3 mb-6">
                <Lock className="w-3.5 h-3.5 text-green-600 flex-shrink-0" />
                Free download — just enter your email to access
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="dl-email" className="block text-xs font-medium text-gray-600 mb-1.5">
                    Email address
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <input
                      id="dl-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      required
                      autoFocus
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-100"
                    />
                  </div>
                </div>

                {status === 'error' && (
                  <p className="text-xs text-red-600">Something went wrong. Please try again.</p>
                )}

                <button
                  type="submit"
                  disabled={status === 'loading'}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-green-700 text-white rounded-xl font-semibold text-sm hover:bg-green-800 transition-colors disabled:opacity-70"
                >
                  {status === 'loading' ? 'Preparing download...' : (
                    <>Get Free Download <ArrowRight className="w-4 h-4" /></>
                  )}
                </button>
              </form>

              <p className="text-[11px] text-gray-400 text-center mt-4">
                By downloading you agree to receive occasional finance tips. Unsubscribe anytime.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
