'use client';

import { useState } from 'react';
import { Mail, ArrowRight, CircleCheck as CheckCircle } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { trackNewsletterSignup } from '@/lib/tracking';

interface Props {
  source?: string;
  title?: string;
  description?: string;
  compact?: boolean;
}

export default function InlineNewsletterSignup({
  source = 'inline-article',
  title = 'Enjoying this guide?',
  description = 'Get weekly finance tips delivered to your inbox.',
  compact = false,
}: Props) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'duplicate' | 'error'>('idle');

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
      trackNewsletterSignup(source);
    } else if (error.code === '23505') {
      setStatus('duplicate');
    } else {
      setStatus('error');
    }
  };

  if (compact) {
    return (
      <div className="my-8 bg-green-50 border border-green-100 rounded-2xl p-5">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-8 h-8 bg-green-700 rounded-lg flex items-center justify-center flex-shrink-0">
            <Mail className="w-4 h-4 text-white" />
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-900">{title}</p>
            <p className="text-xs text-gray-500">{description}</p>
          </div>
        </div>

        {status === 'success' && (
          <div className="flex items-center gap-2 text-green-700 text-sm font-medium">
            <CheckCircle className="w-4 h-4" /> You&apos;re subscribed!
          </div>
        )}
        {status === 'duplicate' && (
          <p className="text-sm text-gray-600">You&apos;re already subscribed!</p>
        )}

        {(status === 'idle' || status === 'loading' || status === 'error') && (
          <form onSubmit={handleSubmit} className="flex gap-2 mt-1">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email"
              required
              className="flex-1 px-3 py-2 rounded-xl border border-green-200 bg-white text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:border-green-400 min-w-0"
            />
            <button
              type="submit"
              disabled={status === 'loading'}
              className="flex items-center gap-1.5 px-4 py-2 bg-green-700 text-white rounded-xl text-sm font-semibold hover:bg-green-800 transition-colors disabled:opacity-70 whitespace-nowrap"
            >
              {status === 'loading' ? '...' : <><span>Join</span><ArrowRight className="w-3.5 h-3.5" /></>}
            </button>
          </form>
        )}
        {status === 'error' && (
          <p className="text-xs text-red-600 mt-1">Something went wrong. Try again.</p>
        )}
      </div>
    );
  }

  return (
    <div className="my-10 bg-gradient-to-br from-green-700 to-green-800 rounded-2xl p-8 text-center">
      <div className="w-10 h-10 bg-white/15 rounded-full flex items-center justify-center mx-auto mb-4">
        <Mail className="w-5 h-5 text-white" />
      </div>
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className="text-green-100 text-sm mb-6 max-w-sm mx-auto">{description}</p>

      {status === 'success' && (
        <div className="flex items-center justify-center gap-2 text-white font-medium">
          <CheckCircle className="w-5 h-5" /> You&apos;re subscribed! Check your inbox soon.
        </div>
      )}
      {status === 'duplicate' && (
        <p className="text-white font-medium">You&apos;re already subscribed!</p>
      )}

      {(status === 'idle' || status === 'loading' || status === 'error') && (
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2.5 max-w-sm mx-auto">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email"
            required
            className="flex-1 px-4 py-2.5 rounded-xl bg-white text-gray-900 text-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-white/40"
          />
          <button
            type="submit"
            disabled={status === 'loading'}
            className="flex items-center justify-center gap-2 px-5 py-2.5 bg-white text-green-700 rounded-xl font-semibold text-sm hover:bg-green-50 transition-colors disabled:opacity-70 whitespace-nowrap"
          >
            {status === 'loading' ? 'Subscribing...' : <>Subscribe <ArrowRight className="w-4 h-4" /></>}
          </button>
        </form>
      )}
      {status === 'error' && (
        <p className="text-white/70 text-xs mt-2">Something went wrong. Please try again.</p>
      )}
      <p className="text-green-200/70 text-xs mt-4">No spam. Unsubscribe anytime.</p>
    </div>
  );
}
