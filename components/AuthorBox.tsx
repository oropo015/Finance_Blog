import { Shield } from 'lucide-react';
import type { Profile } from '@/lib/supabase';

interface Props {
  author: Profile;
}

export default function AuthorBox({ author }: Props) {
  const initials = author.full_name
    ? author.full_name.split(' ').map((n) => n[0]).join('').toUpperCase().slice(0, 2)
    : 'AC';

  return (
    <div className="mt-10 border border-gray-100 rounded-2xl p-6 bg-white">
      <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-4">About the Author</p>
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">
          {author.avatar_url ? (
            <img
              src={author.avatar_url}
              alt={author.full_name}
              className="w-14 h-14 rounded-full object-cover border-2 border-green-100"
            />
          ) : (
            <div className="w-14 h-14 rounded-full bg-green-700 flex items-center justify-center text-white font-bold text-lg">
              {initials}
            </div>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-bold text-gray-900 text-base">{author.full_name}</p>
          <div className="flex items-center gap-1.5 mt-0.5 mb-2">
            <Shield className="w-3.5 h-3.5 text-green-600" />
            <span className="text-xs text-green-700 font-medium">Finance Content Writer</span>
          </div>
          {author.bio ? (
            <p className="text-sm text-gray-500 leading-relaxed">{author.bio}</p>
          ) : (
            <p className="text-sm text-gray-500 leading-relaxed">
              Writing practical, beginner-friendly finance guides to help readers make smarter money decisions.
              All content is for educational purposes only.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
