import React, { useState } from 'react';
import {
  BookOpen,
  Mail,
  Send,
  CheckCircle,
  ShieldCheck,
  Code2,
  Heart,
  Globe,
  Sparkles
} from 'lucide-react';
import { BookCategory } from '../types';

interface FooterProps {
  onNavigateCatalog: (category?: BookCategory | 'ALL') => void;
  onNavigateTracking: () => void;
  onNavigateAuthors: () => void;
  onNavigateClubs: () => void;
  onNavigateAdmin: () => void;
  onNavigateAi: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onNavigateCatalog,
  onNavigateTracking,
  onNavigateAuthors,
  onNavigateClubs,
  onNavigateAdmin,
  onNavigateAi
}) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail('');
    setTimeout(() => setSubscribed(false), 5000);
  };

  return (
    <footer className="bg-stone-950 text-stone-300 pt-16 pb-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Top Newsletter & Brand Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-stone-800 items-center">
          <div className="lg:col-span-6 space-y-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-amber-700 flex items-center justify-center text-stone-950 shadow-md">
                <BookOpen className="w-5 h-5 text-white" />
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight text-white">
                PageCraft <span className="text-amber-500 font-sans text-sm font-semibold">Bookstore</span>
              </span>
            </div>
            <p className="text-xs sm:text-sm text-stone-400 max-w-md leading-relaxed">
              Curated independently for passionate bibliophiles. Powered by Spring Boot REST services, MySQL persistence architecture, and Gemini AI narrative intelligence.
            </p>
          </div>

          {/* Newsletter Box */}
          <div className="lg:col-span-6">
            <div className="bg-stone-900/90 p-5 rounded-3xl border border-stone-800 space-y-3">
              <span className="text-xs font-bold text-amber-400 uppercase tracking-wider block flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5" /> Weekly Literary Gazette &amp; 20% Off Code
              </span>
              <p className="text-xs text-stone-400">
                Receive curated author interviews, first-edition announcements, and monthly discount vouchers via Spring Mail.
              </p>

              {subscribed ? (
                <div className="bg-emerald-950/80 border border-emerald-700/60 text-emerald-300 text-xs p-3 rounded-2xl flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-emerald-400" />
                  <span>Welcome! Check your inbox for your 20% welcome discount code.</span>
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your email address..."
                    required
                    className="flex-1 px-4 py-2.5 bg-stone-950 text-white rounded-2xl border border-stone-800 text-xs outline-none focus:border-amber-500"
                  />
                  <button
                    type="submit"
                    className="bg-amber-700 hover:bg-amber-600 active:scale-95 text-white font-bold text-xs px-5 py-2.5 rounded-2xl transition cursor-pointer flex items-center gap-1.5 shadow-sm"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Subscribe</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Multi-column Navigation Links */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-xs">
          {/* Col 1: Catalog Genres */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-white uppercase tracking-wider text-[11px]">
              Explore Genres
            </h4>
            <ul className="space-y-2 text-stone-400">
              <li>
                <button
                  onClick={() => onNavigateCatalog('Fiction')}
                  className="hover:text-amber-400 transition cursor-pointer"
                >
                  Contemporary Fiction
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateCatalog('Science Fiction & Fantasy')}
                  className="hover:text-amber-400 transition cursor-pointer"
                >
                  Sci-Fi &amp; Fantasy
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateCatalog('Mystery & Thriller')}
                  className="hover:text-amber-400 transition cursor-pointer"
                >
                  Mystery &amp; Suspense
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateCatalog('Biography & Memoir')}
                  className="hover:text-amber-400 transition cursor-pointer"
                >
                  Biography &amp; Memoirs
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateCatalog('Technology & Coding')}
                  className="hover:text-amber-400 transition cursor-pointer"
                >
                  Technology &amp; Engineering
                </button>
              </li>
            </ul>
          </div>

          {/* Col 2: Customer Care & Services */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-white uppercase tracking-wider text-[11px]">
              Customer Service
            </h4>
            <ul className="space-y-2 text-stone-400">
              <li>
                <button
                  onClick={onNavigateTracking}
                  className="hover:text-amber-400 transition cursor-pointer"
                >
                  Track Order &amp; Delivery
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateCatalog('ALL')}
                  className="hover:text-amber-400 transition cursor-pointer"
                >
                  Shipping Rates &amp; Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigateCatalog('ALL')}
                  className="hover:text-amber-400 transition cursor-pointer"
                >
                  30-Day Returns &amp; Exchanges
                </button>
              </li>
              <li>
                <button
                  onClick={onNavigateAi}
                  className="hover:text-amber-400 transition cursor-pointer"
                >
                  Personalized AI Matcher
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Literary Community */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-white uppercase tracking-wider text-[11px]">
              Literary Circles
            </h4>
            <ul className="space-y-2 text-stone-400">
              <li>
                <button
                  onClick={onNavigateClubs}
                  className="hover:text-amber-400 transition cursor-pointer"
                >
                  Monthly Book Clubs
                </button>
              </li>
              <li>
                <button
                  onClick={onNavigateAuthors}
                  className="hover:text-amber-400 transition cursor-pointer"
                >
                  Author Hall of Fame
                </button>
              </li>
              <li>
                <button
                  onClick={onNavigateClubs}
                  className="hover:text-amber-400 transition cursor-pointer"
                >
                  Reading Goal Trackers
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: System & REST Architecture */}
          <div className="space-y-3">
            <h4 className="font-serif font-bold text-white uppercase tracking-wider text-[11px]">
              System &amp; Administration
            </h4>
            <ul className="space-y-2 text-stone-400">
              <li>
                <button
                  onClick={onNavigateAdmin}
                  className="text-amber-400 hover:text-amber-300 font-semibold transition cursor-pointer flex items-center gap-1"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  <span>Admin Dashboard</span>
                </button>
              </li>
              <li className="flex items-center gap-1.5 text-stone-500 font-mono text-[11px]">
                <Code2 className="w-3.5 h-3.5 text-amber-500" />
                <span>REST API v1 Active</span>
              </li>
              <li className="text-[11px] text-stone-500">
                Spring Security 6.2 Simulation
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 border-t border-stone-800/80 flex flex-wrap items-center justify-between gap-4 text-xs text-stone-500">
          <p>© 2026 PageCraft Bookstore Inc. All literary rights reserved.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1">
              Crafted with <Heart className="w-3 h-3 text-rose-500 fill-rose-500 inline" /> for readers
            </span>
            <span>•</span>
            <span className="font-mono text-[11px]">Spring Boot + MySQL + React</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
