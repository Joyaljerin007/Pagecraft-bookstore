import React, { useState } from 'react';
import { Author, Book, BookFormat } from '../types';
import { BookCard } from './BookCard';
import { Award, BookOpen, Feather, Globe, MapPin, Sparkles } from 'lucide-react';

interface AuthorSpotlightViewProps {
  authors: Author[];
  books: Book[];
  selectedAuthorId: string | null;
  onSelectBook: (book: Book) => void;
  onAddToCart: (book: Book, format: BookFormat) => void;
  onToggleWishlist: (bookId: string) => void;
  wishlistIds: string[];
}

export const AuthorSpotlightView: React.FC<AuthorSpotlightViewProps> = ({
  authors,
  books,
  selectedAuthorId,
  onSelectBook,
  onAddToCart,
  onToggleWishlist,
  wishlistIds
}) => {
  const [activeAuthorId, setActiveAuthorId] = useState<string>(
    selectedAuthorId || (authors[0]?.id ?? '')
  );

  const activeAuthor = authors.find((a) => a.id === activeAuthorId) || authors[0];
  const authorBooks = books.filter((b) => b.authorId === activeAuthor?.id || b.author === activeAuthor?.name);

  if (!activeAuthor) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in duration-200">
      {/* Top Header Banner */}
      <div className="bg-stone-900 text-stone-100 rounded-3xl p-6 sm:p-10 shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
            <Feather className="w-4 h-4" /> Author Hall of Fame &amp; Biographies
          </div>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight mb-3">
            Voices of Literary Excellence
          </h1>
          <p className="text-stone-300 text-xs sm:text-sm leading-relaxed">
            Explore detailed biographical archives, literary philosophy, accolades, and bibliography catalogs from master storytellers across the globe.
          </p>
        </div>
      </div>

      {/* Author Selection Pills */}
      <div className="flex gap-2 sm:gap-3 overflow-x-auto pb-2 scrollbar-none">
        {authors.map((author) => {
          const isCurrent = author.id === activeAuthor.id;
          return (
            <button
              key={author.id}
              onClick={() => setActiveAuthorId(author.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-2xl border transition cursor-pointer whitespace-nowrap text-xs font-semibold ${
                isCurrent
                  ? 'bg-amber-800 text-white border-amber-900 shadow-md ring-2 ring-amber-700/20'
                  : 'bg-white text-stone-700 border-stone-200 hover:border-stone-300'
              }`}
            >
              <img
                src={author.avatar}
                alt={author.name}
                className="w-6 h-6 rounded-full object-cover border border-white/40"
              />
              <span>{author.name}</span>
            </button>
          );
        })}
      </div>

      {/* Active Author Detail Card */}
      <div className="bg-white rounded-3xl border border-stone-200 p-6 sm:p-8 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Author Avatar & Quick Facts */}
        <div className="md:col-span-4 flex flex-col items-center text-center space-y-4">
          <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden border-4 border-amber-100 shadow-lg">
            <img
              src={activeAuthor.avatar}
              alt={activeAuthor.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <h2 className="font-serif text-2xl font-bold text-stone-900">{activeAuthor.name}</h2>
            <div className="flex items-center justify-center gap-1.5 text-xs text-stone-500 mt-1">
              <MapPin className="w-3.5 h-3.5 text-amber-800" />
              <span>{activeAuthor.birthPlace}</span>
            </div>
          </div>

          {/* Literary Genres */}
          <div className="flex flex-wrap gap-1.5 justify-center">
            {activeAuthor.genres.map((genre) => (
              <span
                key={genre}
                className="text-[11px] font-semibold bg-stone-100 text-stone-700 px-2.5 py-0.5 rounded-full border border-stone-200"
              >
                {genre}
              </span>
            ))}
          </div>

          {/* Awards List */}
          {activeAuthor.awards && activeAuthor.awards.length > 0 && (
            <div className="w-full bg-amber-50/70 p-3.5 rounded-2xl border border-amber-200/80 text-left space-y-1.5">
              <span className="text-[10px] font-bold text-amber-900 uppercase flex items-center gap-1">
                <Award className="w-3.5 h-3.5 text-amber-700" /> Distinguished Honors
              </span>
              <ul className="text-xs text-stone-700 space-y-1">
                {activeAuthor.awards.map((aw, i) => (
                  <li key={i} className="flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-600" />
                    <span>{aw}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Author Bio & Notable Works */}
        <div className="md:col-span-8 space-y-6">
          <div className="space-y-3">
            <h3 className="font-serif text-lg font-bold text-stone-900">Biographical Narrative</h3>
            <p className="text-stone-700 text-xs sm:text-sm leading-relaxed font-sans">
              {activeAuthor.bio}
            </p>
          </div>

          {/* Author Quote */}
          {activeAuthor.featuredQuote && (
            <div className="p-4 bg-stone-50 border-l-4 border-amber-800 rounded-r-2xl italic font-serif text-sm sm:text-base text-stone-800">
              "{activeAuthor.featuredQuote}"
            </div>
          )}

          {/* Published Books by this Author in Catalog */}
          <div className="pt-4 border-t border-stone-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-serif text-base sm:text-lg font-bold text-stone-900 flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-amber-800" />
                <span>Published Works in Our Bookstore ({authorBooks.length})</span>
              </h3>
            </div>

            {authorBooks.length === 0 ? (
              <p className="text-xs text-stone-400">No books currently listed in catalog.</p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {authorBooks.map((book) => (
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
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
