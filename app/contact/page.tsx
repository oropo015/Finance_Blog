'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Mail, MessageSquare, Send, CircleCheck as CheckCircle } from 'lucide-react';
import { supabase } from '@/lib/supabase';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    const { error } = await supabase.from('contact_messages').insert({
      name: form.name.trim(),
      email: form.email.trim().toLowerCase(),
      subject: form.subject,
      message: form.message.trim(),
    });

    if (error) {
      setStatus('error');
    } else {
      setStatus('success');
      setForm({ name: '', email: '', subject: '', message: '' });
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="min-h-screen bg-white">
      <div className="bg-gradient-to-b from-green-50 to-white py-14 px-4">
        <div className="max-w-2xl mx-auto text-center">
          <nav className="text-xs text-gray-400 mb-6 flex items-center justify-center gap-1.5">
            <Link href="/" className="hover:text-green-700 transition-colors">Home</Link>
            <span>/</span>
            <span className="text-gray-600">Contact</span>
          </nav>
          <h1 className="text-4xl font-bold text-gray-900 mb-3">Get in Touch</h1>
          <p className="text-gray-500">Have a question, suggestion, or want to contribute? We would love to hear from you.</p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
          <div className="bg-green-50 rounded-2xl p-5 border border-green-100">
            <Mail className="w-5 h-5 text-green-700 mb-2" />
            <h3 className="font-semibold text-gray-900 text-sm mb-1">Email Us</h3>
            <p className="text-xs text-gray-500">hello@fin.assetclip.com</p>
          </div>
          <div className="bg-green-50 rounded-2xl p-5 border border-green-100">
            <MessageSquare className="w-5 h-5 text-green-700 mb-2" />
            <h3 className="font-semibold text-gray-900 text-sm mb-1">Response Time</h3>
            <p className="text-xs text-gray-500">We typically respond within 1–2 business days.</p>
          </div>
        </div>

        {status === 'success' ? (
          <div className="bg-green-50 rounded-2xl p-10 text-center border border-green-100">
            <div className="w-12 h-12 bg-green-700 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-6 h-6 text-white" />
            </div>
            <h2 className="text-xl font-bold text-gray-900 mb-2">Message Sent!</h2>
            <p className="text-gray-500 text-sm">Thank you for reaching out. We will get back to you soon.</p>
            <button
              onClick={() => setStatus('idle')}
              className="mt-6 inline-block text-sm text-green-700 font-medium hover:text-green-800 transition-colors"
            >
              Send another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            {status === 'error' && (
              <div className="bg-red-50 border border-red-100 text-red-600 text-sm px-4 py-3 rounded-xl">
                Something went wrong. Please try again.
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Name</label>
                <input type="text" name="name" value={form.name} onChange={handleChange} required placeholder="Your full name" className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-green-200 focus:border-green-400 transition-colors" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">Email</label>
                <input type="email" name="email" value={form.email} onChange={handleChange} required placeholder="your@email.com" className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-green-200 focus:border-green-400 transition-colors" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Subject</label>
              <select name="subject" value={form.subject} onChange={handleChange} required className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-green-200 focus:border-green-400 transition-colors bg-white">
                <option value="">Select a subject</option>
                <option value="General Inquiry">General Inquiry</option>
                <option value="Content Suggestion">Content Suggestion</option>
                <option value="Article Correction">Article Correction</option>
                <option value="Partnership / Advertising">Partnership / Advertising</option>
                <option value="Other">Other</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Message</label>
              <textarea name="message" value={form.message} onChange={handleChange} required rows={5} placeholder="Write your message here..." className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-green-200 focus:border-green-400 transition-colors resize-none" />
            </div>
            <button type="submit" disabled={status === 'loading'} className="w-full flex items-center justify-center gap-2 bg-green-700 text-white py-3 rounded-xl font-medium text-sm hover:bg-green-800 transition-colors disabled:opacity-60">
              <Send className="w-4 h-4" />
              {status === 'loading' ? 'Sending...' : 'Send Message'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
