import React from 'react';
import { Star, Heart, ShoppingCart, Eye, Sparkles } from 'lucide-react';
import { Book, BookFormat } from '../types';

interface BookCardProps {
  book: Book;
  onSelect: (book: Book) => void;
  onAddToCart: (book: Book, format: BookFormat) => void;
  onToggleWishlist: (bookId: string) => void;
  isWishlisted: boolean;
}

export const BookCard: React.FC<BookCardProps> = ({
  book,
  onSelect,
  onAddToCart,
  onToggleWishlist,
  isWishlisted
}) => {
  const defaultFormat: BookFormat = book.formats[0] || 'Hardcover';

  return (
    <div className="group bg-white rounded-2xl border border-stone-200/80 hover:border-amber-700/40 p-4 transition-all duration-300 hover:shadow-xl flex flex-col justify-between relative overflow-hidden">
      {/* Badges */}
      <div className="absolute top-6 left-6 z-20 flex flex-col gap-1 pointer-events-none">
        {book.isBestseller && (
          <span className="bg-amber-600/95 text-white text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm flex items-center gap-1 backdrop-blur-xs">
            <Sparkles className="w-2.5 h-2.5" /> Bestseller
          </span>
        )}
        {book.isNewArrival && (
          <span className="bg-stone-800 text-stone-100 text-[10px] font-bold px-2 py-0.5 rounded-full shadow-sm">
            New Arrival
          </span>
        )}
      </div>

      {/* Wishlist button */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggleWishlist(book.id);
        }}
        className={`absolute top-6 right-6 z-20 p-2 rounded-full backdrop-blur-md transition cursor-pointer ${
          isWishlisted
            ? 'bg-rose-50 text-rose-600 border border-rose-200'
            : 'bg-white/90 text-stone-500 hover:text-rose-600 hover:bg-white border border-stone-200/60 shadow-sm'
        }`}
        aria-label="Toggle wishlist"
        title={isWishlisted ? 'Remove from Wishlist' : 'Add to Wishlist'}
      >
        <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-rose-600 text-rose-600' : ''}`} />
      </button>

      {/* Top Cover Image Area */}
      <div
        onClick={() => onSelect(book)}
        className="cursor-pointer flex flex-col items-center pt-2 pb-4 relative"
      >
        <div className="w-38 sm:w-44 h-56 sm:h-64 rounded-r-lg rounded-l-xs overflow-hidden book-cover-shadow book-spine-effect relative bg-stone-100 flex items-center justify-center">
          <img
            src={book.coverImage}
            alt={book.title}
            className="w-full h-full object-cover group-hover:scale-102 transition duration-300"
            loading="lazy"
          />
          {/* Hover Overlay with Quick View button */}
          <div className="absolute inset-0 bg-stone-900/30 opacity-0 group-hover:opacity-100 transition flex items-center justify-center backdrop-blur-[1px]">
            <span className="bg-white/95 text-stone-900 text-xs font-semibold px-3 py-1.5 rounded-full shadow-lg flex items-center gap-1.5">
              <Eye className="w-3.5 h-3.5" /> View Details
            </span>
          </div>
        </div>

        {/* Stock warning pill */}
        {book.stock <= 5 && book.stock > 0 && (
          <span className="mt-3 text-[10px] font-semibold text-amber-700 bg-amber-50 border border-amber-200 px-2 py-0.5 rounded-full">
            Only {book.stock} left in stock
          </span>
        )}
        {book.stock === 0 && (
          <span className="mt-3 text-[10px] font-semibold text-rose-700 bg-rose-50 border border-rose-200 px-2 py-0.5 rounded-full">
            Temporarily Backordered
          </span>
        )}
      </div>

      {/* Book Metadata & Description */}
      <div className="flex flex-col flex-1">
        <div className="text-[11px] font-semibold text-amber-800 uppercase tracking-wider mb-1">
          {book.category}
        </div>

        <h3
          onClick={() => onSelect(book)}
          className="font-serif text-base font-bold text-stone-900 line-clamp-1 hover:text-amber-800 transition cursor-pointer"
          title={book.title}
        >
          {book.title}
        </h3>

        <p className="text-xs text-stone-600 mb-2 truncate">
          by <span className="font-medium text-stone-800">{book.author}</span>
        </p>

        {/* Star Rating */}
        <div className="flex items-center gap-1.5 mb-3">
          <div className="flex items-center text-amber-500">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span className="ml-1 text-xs font-bold text-stone-800">{book.rating.toFixed(1)}</span>
          </div>
          <span className="text-[11px] text-stone-400">({book.reviewCount})</span>
        </div>

        {/* Formats Tags */}
        <div className="flex flex-wrap gap-1 mb-4">
          {book.formats.map((fmt) => (
            <span
              key={fmt}
              className="text-[10px] text-stone-600 bg-stone-100 px-1.5 py-0.5 rounded border border-stone-200/60"
            >
              {fmt}
            </span>
          ))}
        </div>

        {/* Price & Action Row */}
        <div className="mt-auto pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="font-serif text-lg font-bold text-stone-900">
                ${book.price.toFixed(2)}
              </span>
              {book.originalPrice && book.originalPrice > book.price && (
                <span className="text-xs text-stone-400 line-through">
                  ${book.originalPrice.toFixed(2)}
                </span>
              )}
            </div>
            <span className="text-[10px] text-emerald-700 font-medium">In Stock</span>
          </div>

          <button
            onClick={() => onAddToCart(book, defaultFormat)}
            disabled={book.stock === 0}
            className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-xl transition cursor-pointer shadow-sm ${
              book.stock === 0
                ? 'bg-stone-200 text-stone-400 cursor-not-allowed'
                : 'bg-amber-800 hover:bg-amber-900 active:scale-95 text-white'
            }`}
            title="Add to Cart"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </div>
  );
};
