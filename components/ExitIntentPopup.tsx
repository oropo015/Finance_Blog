'use client';

import { useState, useEffect, useRef } from 'react';
import { X, Mail, ArrowRight, CircleCheck as CheckCircle } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { trackNewsletterSignup } from '@/lib/tracking';

const STORAGE_KEY = 'assetclip_exit_popup_dismissed';
const COOLDOWN_DAYS = 7;

export default function ExitIntentPopup() {
  const [visible, setVisible] = useState(false);
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'duplicate' | 'error'>('idle');
  const triggered = useRef(false);

  useEffect(() => {
    // Desktop only — skip on narrow viewports
    if (window.innerWidth < 768) return;

    // Respect cooldown
    const dismissed = localStorage.getItem(STORAGE_KEY);
    if (dismissed) {
      const ts = parseInt(dismissed, 10);
      if (!isNaN(ts) && Date.now() - ts < COOLDOWN_DAYS * 24 * 60 * 60 * 1000) return;
    }

    // Delay activation so the popup doesn't fire immediately
    const activation = setTimeout(() => {
      const handleMouseLeave = (e: MouseEvent) => {
        if (e.clientY <= 20 && !triggered.current) {
          triggered.current = true;
          setVisible(true);
        }
      };
      document.addEventListener('mouseleave', handleMouseLeave);
      return () => document.removeEventListener('mouseleave', handleMouseLeave);
    }, 8000);

    return () => clearTimeout(activation);
  }, []);

  const dismiss = () => {
    setVisible(false);
    localStorage.setItem(STORAGE_KEY, String(Date.now()));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus('loading');

    const { error } = await supabase
      .from('newsletter_subscribers')
      .insert({ email: email.trim().toLowerCase() });

    if (!error) {
      setStatus('success');
      setEmail('');
      trackNewsletterSignup('exit-intent');
      setTimeout(dismiss, 3000);
    } else if (error.code === '23505') {
      setStatus('duplicate');
    } else {
      setStatus('error');
    }
  };

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="exit-popup-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={dismiss}
        aria-hidden="true"
      />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        <button
          onClick={dismiss}
          className="absolute top-4 right-4 p-1.5 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors z-10"
          aria-label="Close"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="bg-gradient-to-br from-green-700 to-green-800 px-8 pt-8 pb-6 text-center">
          <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
            <Mail className="w-6 h-6 text-white" />
          </div>
          <h2 id="exit-popup-title" className="text-xl font-bold text-white mb-2">
            Wait — grab our free finance tips!
          </h2>
          <p className="text-green-100 text-sm leading-relaxed">
            Join readers who get practical money guides every week. No fluff, just useful content.
          </p>
        </div>

        <div className="px-8 py-6">
          {status === 'success' && (
            <div className="flex items-center gap-2 justify-center text-green-700 font-medium py-2">
              <CheckCircle className="w-5 h-5" /> You&apos;re subscribed! Check your inbox.
            </div>
          )}
          {status === 'duplicate' && (
            <p className="text-center text-gray-700 font-medium py-2">You&apos;re already subscribed!</p>
          )}

          {(status === 'idle' || status === 'loading' || status === 'error') && (
            <form onSubmit={handleSubmit} className="space-y-3">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                required
                autoFocus
                className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-green-400 focus:ring-2 focus:ring-green-100"
              />
              {status === 'error' && (
                <p className="text-xs text-red-600">Something went wrong. Please try again.</p>
              )}
              <button
                type="submit"
                disabled={status === 'loading'}
                className="w-full flex items-center justify-center gap-2 py-3 bg-green-700 text-white rounded-xl font-semibold text-sm hover:bg-green-800 transition-colors disabled:opacity-70"
              >
                {status === 'loading' ? 'Subscribing...' : <>Get Free Finance Tips <ArrowRight className="w-4 h-4" /></>}
              </button>
            </form>
          )}

          <p className="text-[11px] text-gray-400 text-center mt-3">
            No spam. Unsubscribe anytime. We respect your privacy.
          </p>
          <button
            onClick={dismiss}
            className="block w-full text-center text-xs text-gray-400 hover:text-gray-600 mt-2 transition-colors"
          >
            No thanks, I&apos;ll pass
          </button>
        </div>
      </div>
    </div>
  );
}
