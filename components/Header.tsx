'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import {
  Menu, X, TrendingUp, Search, ChevronDown,
  Wallet, PiggyBank, CreditCard, BookOpen, DollarSign, Wrench,
} from 'lucide-react';

const categories = [
  { href: '/category/budgeting',          label: 'Budgeting',           icon: Wallet },
  { href: '/category/saving-money',       label: 'Saving Money',        icon: PiggyBank },
  { href: '/category/debt-management',    label: 'Debt Management',     icon: CreditCard },
  { href: '/category/credit-scores',      label: 'Credit Scores',       icon: TrendingUp },
  { href: '/category/beginner-investing', label: 'Beginner Investing',  icon: BookOpen },
  { href: '/category/side-income',        label: 'Side Income',         icon: DollarSign },
  { href: '/category/money-tools',        label: 'Money Tools',         icon: Wrench },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const catRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLInputElement>(null);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    setMobileOpen(false);
    setCatOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setCatOpen(false); setSearchOpen(false); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      if (catRef.current && !catRef.current.contains(e.target as Node)) {
        setCatOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  useEffect(() => {
    if (searchOpen) setTimeout(() => searchRef.current?.focus(), 50);
  }, [searchOpen]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/blog?q=${encodeURIComponent(query.trim())}`);
      setQuery('');
      setSearchOpen(false);
    }
  };

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-200 ${
        scrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm border-b border-gray-100' : 'bg-white border-b border-gray-100/50'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group flex-shrink-0" aria-label="AssetClip Finance Home">
            <div className="w-8 h-8 bg-green-700 rounded-lg flex items-center justify-center shadow-sm group-hover:bg-green-800 transition-colors">
              <TrendingUp className="w-4 h-4 text-white" strokeWidth={2.5} />
            </div>
            <div className="leading-tight">
              <span className="font-bold text-gray-900 text-base">AssetClip</span>
              <span className="font-bold text-green-700 text-base"> Finance</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden lg:flex items-center gap-0.5" role="navigation" aria-label="Main navigation">
            <Link
              href="/"
              className={`px-3 py-2 text-sm rounded-lg transition-colors font-medium ${isActive('/') ? 'text-green-700 bg-green-50' : 'text-gray-600 hover:text-green-700 hover:bg-green-50/60'}`}
            >
              Home
            </Link>
            <Link
              href="/blog"
              className={`px-3 py-2 text-sm rounded-lg transition-colors font-medium ${isActive('/blog') ? 'text-green-700 bg-green-50' : 'text-gray-600 hover:text-green-700 hover:bg-green-50/60'}`}
            >
              Blog
            </Link>

            {/* Categories Dropdown */}
            <div className="relative" ref={catRef}>
              <button
                onClick={() => setCatOpen((o) => !o)}
                aria-expanded={catOpen}
                aria-haspopup="true"
                className={`flex items-center gap-1 px-3 py-2 text-sm rounded-lg transition-colors font-medium ${catOpen ? 'text-green-700 bg-green-50' : 'text-gray-600 hover:text-green-700 hover:bg-green-50/60'}`}
              >
                Categories
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-150 ${catOpen ? 'rotate-180' : ''}`} />
              </button>

              {catOpen && (
                <div className="absolute left-0 top-full mt-1.5 w-64 bg-white border border-gray-100 rounded-2xl shadow-xl shadow-gray-100/80 py-2 z-50">
                  {categories.map((cat) => {
                    const Icon = cat.icon;
                    return (
                      <Link
                        key={cat.href}
                        href={cat.href}
                        className="flex items-center gap-3 px-4 py-2.5 text-sm text-gray-700 hover:bg-green-50 hover:text-green-700 transition-colors"
                      >
                        <Icon className="w-4 h-4 text-green-600 flex-shrink-0" />
                        {cat.label}
                      </Link>
                    );
                  })}
                  <div className="border-t border-gray-100 mt-2 pt-2 px-4">
                    <Link href="/blog" className="text-xs font-semibold text-green-700 hover:text-green-800 transition-colors">
                      Browse all articles →
                    </Link>
                  </div>
                </div>
              )}
            </div>

            <Link
              href="/tools"
              className={`px-3 py-2 text-sm rounded-lg transition-colors font-medium ${isActive('/tools') ? 'text-green-700 bg-green-50' : 'text-gray-600 hover:text-green-700 hover:bg-green-50/60'}`}
            >
              Tools
            </Link>
            <Link
              href="/start-here"
              className={`px-3 py-2 text-sm rounded-lg transition-colors font-medium ${isActive('/start-here') ? 'text-green-700 bg-green-50' : 'text-gray-600 hover:text-green-700 hover:bg-green-50/60'}`}
            >
              Start Here
            </Link>
            <Link
              href="/resources"
              className={`px-3 py-2 text-sm rounded-lg transition-colors font-medium ${isActive('/resources') ? 'text-green-700 bg-green-50' : 'text-gray-600 hover:text-green-700 hover:bg-green-50/60'}`}
            >
              Free Resources
            </Link>
            <Link
              href="/about"
              className={`px-3 py-2 text-sm rounded-lg transition-colors font-medium ${isActive('/about') ? 'text-green-700 bg-green-50' : 'text-gray-600 hover:text-green-700 hover:bg-green-50/60'}`}
            >
              About
            </Link>
          </nav>

          {/* Desktop Right */}
          <div className="hidden lg:flex items-center gap-2">
            {/* Search toggle */}
            {searchOpen ? (
              <form onSubmit={handleSearch} className="flex items-center gap-1">
                <div className="flex items-center bg-gray-50 border border-gray-200 rounded-xl focus-within:border-green-400 focus-within:ring-2 focus-within:ring-green-100 transition-all">
                  <Search className="w-4 h-4 text-gray-400 ml-3 flex-shrink-0" />
                  <input
                    ref={searchRef}
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search articles…"
                    className="w-48 px-2 py-2 text-sm bg-transparent focus:outline-none text-gray-700 placeholder-gray-400"
                    aria-label="Search articles"
                  />
                  <button type="submit" className="mr-2 px-3 py-1 bg-green-700 text-white text-xs font-medium rounded-lg hover:bg-green-800 transition-colors">
                    Go
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => { setSearchOpen(false); setQuery(''); }}
                  className="p-2 text-gray-400 hover:text-gray-600 rounded-lg transition-colors"
                  aria-label="Close search"
                >
                  <X className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <button
                onClick={() => setSearchOpen(true)}
                className="p-2 text-gray-500 hover:text-green-700 hover:bg-green-50 rounded-lg transition-colors"
                aria-label="Open search"
              >
                <Search className="w-4 h-4" />
              </button>
            )}
            <Link
              href="/contact"
              className="px-4 py-2 text-sm font-medium text-white bg-green-700 rounded-xl hover:bg-green-800 transition-colors"
            >
              Contact
            </Link>
          </div>

          {/* Mobile controls */}
          <div className="flex items-center gap-1 lg:hidden">
            <Link
              href="/blog?q="
              className="p-2 text-gray-500 hover:text-green-700 rounded-lg transition-colors"
              aria-label="Search"
              onClick={(e) => { e.preventDefault(); router.push('/blog'); }}
            >
              <Search className="w-5 h-5" />
            </Link>
            <button
              className="p-2 rounded-lg text-gray-600 hover:bg-gray-100 transition-colors"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-gray-100 bg-white shadow-lg">
          <div className="max-w-6xl mx-auto px-4 py-3">
            {/* Mobile search */}
            <form onSubmit={handleSearch} className="flex items-center gap-2 mb-4">
              <div className="flex-1 flex items-center bg-gray-50 border border-gray-200 rounded-xl focus-within:border-green-400 transition-all px-3 gap-2">
                <Search className="w-4 h-4 text-gray-400 flex-shrink-0" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search articles…"
                  className="flex-1 py-2.5 text-sm bg-transparent focus:outline-none text-gray-700 placeholder-gray-400"
                />
              </div>
              <button type="submit" className="px-4 py-2.5 bg-green-700 text-white text-sm font-medium rounded-xl hover:bg-green-800 transition-colors">
                Search
              </button>
            </form>

            <nav className="space-y-0.5" role="navigation" aria-label="Mobile navigation">
              {[
                { href: '/', label: 'Home' },
                { href: '/blog', label: 'Blog' },
                { href: '/tools', label: 'Tools' },
                { href: '/start-here', label: 'Start Here' },
                { href: '/resources', label: 'Free Resources' },
                { href: '/about', label: 'About' },
                { href: '/contact', label: 'Contact' },
              ].map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`block px-3 py-2.5 text-sm rounded-xl font-medium transition-colors ${isActive(link.href) ? 'bg-green-50 text-green-700' : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'}`}
                  onClick={() => setMobileOpen(false)}
                >
                  {link.label}
                </Link>
              ))}

              <div className="pt-2 border-t border-gray-100 mt-2">
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 px-3 mb-2">Topics</p>
                {categories.map((cat) => {
                  const Icon = cat.icon;
                  return (
                    <Link
                      key={cat.href}
                      href={cat.href}
                      className="flex items-center gap-3 px-3 py-2.5 text-sm text-gray-700 hover:bg-green-50 hover:text-green-700 rounded-xl transition-colors"
                      onClick={() => setMobileOpen(false)}
                    >
                      <Icon className="w-4 h-4 text-green-600 flex-shrink-0" />
                      {cat.label}
                    </Link>
                  );
                })}
              </div>
            </nav>
          </div>
        </div>
      )}
    </header>
  );
}
