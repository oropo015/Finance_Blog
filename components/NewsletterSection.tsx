'use client';

import { useState } from 'react';
import { Mail, ArrowRight, CircleCheck as CheckCircle } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export default function NewsletterSection() {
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
    } else if (error.code === '23505') {
      setStatus('duplicate');
    } else {
      setStatus('error');
    }
  };

  return (
    <section className="bg-green-700 rounded-2xl px-6 py-12 md:px-12 text-center">
      <div className="w-12 h-12 bg-white/15 rounded-full flex items-center justify-center mx-auto mb-5">
        <Mail className="w-6 h-6 text-white" />
      </div>
      <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">
        Get Finance Tips in Your Inbox
      </h2>
      <p className="text-green-100 mb-8 max-w-md mx-auto text-sm leading-relaxed">
        Join thousands of readers who receive our weekly guides on saving, budgeting, and building wealth.
      </p>

      {status === 'success' && (
        <div className="flex items-center justify-center gap-2 bg-white/15 rounded-xl px-6 py-4 inline-flex mx-auto">
          <CheckCircle className="w-5 h-5 text-white" />
          <p className="text-white font-medium">You&apos;re subscribed! Check your inbox soon.</p>
        </div>
      )}
      {status === 'duplicate' && (
        <div className="bg-white/15 rounded-xl px-6 py-4 inline-block">
          <p className="text-white font-medium">You&apos;re already subscribed!</p>
        </div>
      )}
      {status === 'error' && (
        <div className="bg-red-500/20 rounded-xl px-6 py-4 inline-block mb-4">
          <p className="text-white font-medium">Something went wrong. Please try again.</p>
        </div>
      )}

      {(status === 'idle' || status === 'loading' || status === 'error') && (
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Enter your email address"
            required
            className="flex-1 px-4 py-3 rounded-xl bg-white text-gray-900 placeholder-gray-400 text-sm focus:outline-none focus:ring-2 focus:ring-white/50"
          />
          <button
            type="submit"
            disabled={status === 'loading'}
            className="flex items-center justify-center gap-2 px-5 py-3 bg-white text-green-700 rounded-xl font-semibold text-sm hover:bg-green-50 transition-colors whitespace-nowrap disabled:opacity-70"
          >
            {status === 'loading' ? 'Subscribing...' : (
              <>Subscribe <ArrowRight className="w-4 h-4" /></>
            )}
          </button>
        </form>
      )}
      <p className="text-green-200 text-xs mt-4">No spam. Unsubscribe anytime.</p>
    </section>
  );
}
