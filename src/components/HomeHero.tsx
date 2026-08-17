import React from 'react';
import { Book, BookCategory, BookFormat } from '../types';
import { BookCard } from './BookCard';
import {
  Sparkles,
  ArrowRight,
  BookOpen,
  Award,
  Truck,
  ShieldCheck,
  RotateCcw,
  Heart,
  TrendingUp,
  Flame,
  Star,
  Quote
} from 'lucide-react';

interface HomeHeroProps {
  books: Book[];
  onSelectBook: (book: Book) => void;
  onAddToCart: (book: Book, format: BookFormat) => void;
  onToggleWishlist: (bookId: string) => void;
  wishlistIds: string[];
  onNavigateCatalog: (category?: BookCategory | 'ALL') => void;
  onNavigateAi: () => void;
  onNavigateClubs: () => void;
}

export const HomeHero: React.FC<HomeHeroProps> = ({
  books,
  onSelectBook,
  onAddToCart,
  onToggleWishlist,
  wishlistIds,
  onNavigateCatalog,
  onNavigateAi,
  onNavigateClubs
}) => {
  // Highlight Book of the month
  const featuredHeroBook = books.find((b) => b.isBestseller) || books[0];

  // Bestsellers & New Arrivals
  const bestsellers = books.filter((b) => b.isBestseller).slice(0, 4);
  const newArrivals = books.filter((b) => b.isNewArrival).slice(0, 4);

  const curatedGenres: { category: BookCategory; image: string; blurb: string }[] = [
    {
      category: 'Fiction',
      image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=400&q=80',
      blurb: 'Award-winning contemporary narratives and modern classics.'
    },
    {
      category: 'Science Fiction & Fantasy',
      image: 'https://images.unsplash.com/photo-1532012164546-f432f2e3edd8?auto=format&fit=crop&w=400&q=80',
      blurb: 'Cosmic odysseys, multiverse epics, and technological futures.'
    },
    {
      category: 'Technology & Coding',
      image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=400&q=80',
      blurb: 'Software engineering craft, system architecture, and AI.'
    },
    {
      category: 'Biography & Memoir',
      image: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=400&q=80',
      blurb: 'Profound journeys, historical memoirs, and cultural icons.'
    }
  ];

  return (
    <div className="space-y-12 animate-in fade-in duration-200">
      {/* 1. Main Hero Spotlight Section */}
      <section className="bg-stone-900 text-stone-100 rounded-3xl p-6 sm:p-12 shadow-2xl relative overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 bg-amber-900/60 border border-amber-700/60 text-amber-300 text-xs font-bold px-3.5 py-1.5 rounded-full backdrop-blur-xs">
              <Sparkles className="w-3.5 h-3.5" /> Book of the Month Curation
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight">
              Stories that resonate across generations.
            </h1>

            <p className="text-stone-300 text-xs sm:text-base leading-relaxed font-sans max-w-xl">
              Welcome to <strong>PageCraft Bookstore</strong> — an independent haven for avid bibliophiles, thoughtful writers, and curious minds. Discover hand-picked literature, exclusive collector editions, and personalized AI recommendations.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={() => onNavigateCatalog('ALL')}
                className="bg-amber-700 hover:bg-amber-600 active:scale-95 text-white font-bold text-xs sm:text-sm px-6 py-3.5 rounded-2xl shadow-lg transition flex items-center gap-2 cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>Explore Full Catalog</span>
              </button>

              <button
                onClick={onNavigateAi}
                className="bg-stone-800 hover:bg-stone-700 active:scale-95 text-stone-200 border border-stone-700 font-semibold text-xs sm:text-sm px-6 py-3.5 rounded-2xl shadow-md transition flex items-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-amber-400" />
                <span>AI Book Matcher</span>
              </button>
            </div>

            {/* Quick Metrics */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-stone-800 text-xs">
              <div>
                <span className="font-serif text-xl sm:text-2xl font-bold text-white block">15,000+</span>
                <span className="text-stone-400 text-[11px]">Curated Volumes</span>
              </div>
              <div>
                <span className="font-serif text-xl sm:text-2xl font-bold text-amber-400 block">4.9 / 5</span>
                <span className="text-stone-400 text-[11px]">Reader Satisfaction</span>
              </div>
              <div>
                <span className="font-serif text-xl sm:text-2xl font-bold text-white block">24h</span>
                <span className="text-stone-400 text-[11px]">Courier Dispatch</span>
              </div>
            </div>
          </div>

          {/* Right: Featured Book Card in Hero */}
          {featuredHeroBook && (
            <div className="lg:col-span-5 flex flex-col items-center">
              <div
                onClick={() => onSelectBook(featuredHeroBook)}
                className="bg-stone-800/80 p-6 rounded-3xl border border-stone-700 hover:border-amber-500/50 transition cursor-pointer shadow-2xl group max-w-sm w-full relative"
              >
                <div className="absolute top-4 right-4 bg-amber-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
                  Featured Pick
                </div>

                <div className="w-40 sm:w-48 h-60 sm:h-72 mx-auto rounded-r-xl rounded-l-xs overflow-hidden book-cover-shadow book-spine-effect mb-4 group-hover:scale-103 transition duration-300">
                  <img
                    src={featuredHeroBook.coverImage}
                    alt={featuredHeroBook.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="text-center space-y-1.5">
                  <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider">
                    {featuredHeroBook.category}
                  </span>
                  <h3 className="font-serif text-lg font-bold text-white group-hover:text-amber-300 transition">
                    {featuredHeroBook.title}
                  </h3>
                  <p className="text-xs text-stone-400">by {featuredHeroBook.author}</p>

                  <div className="flex items-center justify-center gap-1 text-amber-400 py-1">
                    <Star className="w-3.5 h-3.5 fill-amber-400" />
                    <span className="text-xs font-bold text-white">{featuredHeroBook.rating.toFixed(1)}</span>
                    <span className="text-[11px] text-stone-400">({featuredHeroBook.reviewCount})</span>
                  </div>

                  <div className="pt-2 flex items-center justify-between">
                    <span className="font-serif text-lg font-bold text-white">
                      ${featuredHeroBook.price.toFixed(2)}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onAddToCart(featuredHeroBook, 'Hardcover');
                      }}
                      className="bg-amber-700 hover:bg-amber-600 text-white text-xs font-bold px-4 py-2 rounded-xl transition cursor-pointer"
                    >
                      Add to Bag
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 2. Trust Features Banner */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 bg-white rounded-3xl border border-stone-200 shadow-2xs flex items-center gap-4">
          <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-800 flex items-center justify-center flex-shrink-0">
            <Truck className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-stone-900">Free Express Delivery</h4>
            <p className="text-[11px] text-stone-500">On all literary orders over $35</p>
          </div>
        </div>

        <div className="p-5 bg-white rounded-3xl border border-stone-200 shadow-2xs flex items-center gap-4">
          <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-800 flex items-center justify-center flex-shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-stone-900">Spring Auth Security</h4>
            <p className="text-[11px] text-stone-500">Role-based encrypted customer sessions</p>
          </div>
        </div>

        <div className="p-5 bg-white rounded-3xl border border-stone-200 shadow-2xs flex items-center gap-4">
          <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-800 flex items-center justify-center flex-shrink-0">
            <RotateCcw className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-stone-900">30-Day Easy Returns</h4>
            <p className="text-[11px] text-stone-500">Hassle-free collector book exchanges</p>
          </div>
        </div>

        <div className="p-5 bg-white rounded-3xl border border-stone-200 shadow-2xs flex items-center gap-4">
          <div className="w-10 h-10 rounded-2xl bg-amber-50 text-amber-800 flex items-center justify-center flex-shrink-0">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <h4 className="text-xs font-bold text-stone-900">First-Print Quality</h4>
            <p className="text-[11px] text-stone-500">Verified archival bindings &amp; dust jackets</p>
          </div>
        </div>
      </section>

      {/* 3. Bestsellers Section */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-1.5 text-amber-800 text-xs font-bold uppercase tracking-wider mb-1">
              <Flame className="w-4 h-4 text-amber-600" /> Readers' Favorites
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
              National &amp; Global Bestsellers
            </h2>
          </div>
          <button
            onClick={() => onNavigateCatalog('ALL')}
            className="text-xs font-bold text-amber-800 hover:text-amber-950 flex items-center gap-1 cursor-pointer"
          >
            <span>View all bestsellers</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {bestsellers.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onSelect={onSelectBook}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
              isWishlisted={wishlistIds.includes(book.id)}
            />
          ))}
        </div>
      </section>

      {/* 4. Curated Genres Showcase */}
      <section className="space-y-6">
        <div>
          <span className="text-xs font-bold text-amber-800 uppercase tracking-wider block mb-1">
            Discover by Subject
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
            Curated Literary Collections
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {curatedGenres.map((g) => (
            <div
              key={g.category}
              onClick={() => onNavigateCatalog(g.category)}
              className="group bg-white rounded-3xl border border-stone-200/90 overflow-hidden shadow-xs hover:shadow-md transition cursor-pointer p-4 flex flex-col justify-between"
            >
              <div className="w-full h-36 rounded-2xl overflow-hidden mb-3 bg-stone-100">
                <img
                  src={g.image}
                  alt={g.category}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>
              <div>
                <h3 className="font-serif text-base font-bold text-stone-900 group-hover:text-amber-800 transition">
                  {g.category}
                </h3>
                <p className="text-xs text-stone-500 mt-1 leading-relaxed">{g.blurb}</p>
              </div>
              <div className="pt-3 mt-2 border-t border-stone-100 flex items-center text-xs font-bold text-amber-800 group-hover:text-amber-950">
                <span>Browse Category &rarr;</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. New Arrivals Section */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-1.5 text-stone-700 text-xs font-bold uppercase tracking-wider mb-1">
              <Sparkles className="w-4 h-4 text-amber-700" /> Hot Off the Press
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
              New Arrivals &amp; Fresh Publications
            </h2>
          </div>
          <button
            onClick={() => onNavigateCatalog('ALL')}
            className="text-xs font-bold text-amber-800 hover:text-amber-950 flex items-center gap-1 cursor-pointer"
          >
            <span>View all new releases</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {newArrivals.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onSelect={onSelectBook}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
              isWishlisted={wishlistIds.includes(book.id)}
            />
          ))}
        </div>
      </section>

      {/* 6. Book Club CTA Callout */}
      <section className="bg-gradient-to-br from-amber-900 to-stone-900 text-white rounded-3xl p-8 sm:p-12 shadow-xl flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="space-y-3 max-w-xl">
          <span className="text-amber-400 text-xs font-bold uppercase tracking-wider block">
            Community &amp; Discussion
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold">
            Join the PageCraft Monthly Book Club
          </h2>
          <p className="text-stone-300 text-xs sm:text-sm leading-relaxed">
            Read alongside 2,400+ fellow members, join live author AMAs, share insightful essays, and receive exclusive reading guides.
          </p>
        </div>
        <button
          onClick={onNavigateClubs}
          className="bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs sm:text-sm px-8 py-4 rounded-2xl transition cursor-pointer shadow-lg whitespace-nowrap"
        >
          Join Literary Circles
        </button>
      </section>
    </div>
  );
};
