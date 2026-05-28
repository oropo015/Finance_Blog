'use client';

import { useEffect, useState } from 'react';
import { Mail, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { supabase, ContactMessage, formatDateShort } from '@/lib/supabase';

export default function AdminMessagesPage() {
  const [messages, setMessages] = useState<ContactMessage[]>([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [deleting, setDeleting] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      const { data } = await supabase
        .from('contact_messages')
        .select('*')
        .order('created_at', { ascending: false });
      setMessages(data || []);
      setLoading(false);
    };
    load();
  }, []);

  const handleDelete = async (id: string) => {
    if (!confirm('Delete this message?')) return;
    setDeleting(id);
    await supabase.from('contact_messages').delete().eq('id', id);
    setMessages((prev) => prev.filter((m) => m.id !== id));
    setDeleting(null);
  };

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Contact Messages</h1>
        <p className="text-sm text-gray-500 mt-1">
          {messages.length} message{messages.length !== 1 ? 's' : ''}
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center h-48">
            <div className="w-6 h-6 border-2 border-green-700 border-t-transparent rounded-full animate-spin" />
          </div>
        ) : messages.length > 0 ? (
          <div className="divide-y divide-gray-50">
            {messages.map((msg) => (
              <div key={msg.id} className="px-5 py-4">
                <div
                  className="flex items-start justify-between gap-4 cursor-pointer"
                  onClick={() => setExpanded(expanded === msg.id ? null : msg.id)}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div className="w-8 h-8 bg-green-50 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Mail className="w-4 h-4 text-green-600" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <p className="text-sm font-semibold text-gray-900">{msg.name}</p>
                        <span className="text-xs text-gray-400">{msg.email}</span>
                      </div>
                      <p className="text-xs text-gray-600 mt-0.5 font-medium">{msg.subject}</p>
                      {expanded !== msg.id && (
                        <p className="text-xs text-gray-400 mt-1 line-clamp-1">{msg.message}</p>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 flex-shrink-0">
                    <span className="text-xs text-gray-400 hidden sm:block">{formatDateShort(msg.created_at)}</span>
                    <button
                      onClick={(e) => { e.stopPropagation(); handleDelete(msg.id); }}
                      disabled={deleting === msg.id}
                      className="p-1.5 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors disabled:opacity-50"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                    {expanded === msg.id ? (
                      <ChevronUp className="w-4 h-4 text-gray-400" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-gray-400" />
                    )}
                  </div>
                </div>
                {expanded === msg.id && (
                  <div className="mt-4 ml-11">
                    <div className="bg-gray-50 rounded-xl p-4 text-sm text-gray-700 whitespace-pre-wrap leading-relaxed">
                      {msg.message}
                    </div>
                    <p className="text-xs text-gray-400 mt-2">{formatDateShort(msg.created_at)}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-3">
              <Mail className="w-5 h-5 text-green-400" />
            </div>
            <p className="text-sm text-gray-400">No messages yet.</p>
            <p className="text-xs text-gray-400 mt-1">Messages submitted via the contact form will appear here.</p>
          </div>
        )}
      </div>
    </div>
  );
}
