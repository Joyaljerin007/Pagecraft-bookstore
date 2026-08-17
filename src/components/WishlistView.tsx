import React from 'react';
import { Book, BookFormat } from '../types';
import { Heart, ShoppingCart, Trash2, ArrowRight, BookOpen } from 'lucide-react';

interface WishlistViewProps {
  wishlistBooks: Book[];
  onSelectBook: (book: Book) => void;
  onAddToCart: (book: Book, format: BookFormat) => void;
  onRemoveWishlist: (bookId: string) => void;
  onMoveAllToCart: () => void;
  onExploreCatalog: () => void;
}

export const WishlistView: React.FC<WishlistViewProps> = ({
  wishlistBooks,
  onSelectBook,
  onAddToCart,
  onRemoveWishlist,
  onMoveAllToCart,
  onExploreCatalog
}) => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in duration-200">
      {/* Top Banner */}
      <div className="bg-stone-900 text-stone-100 rounded-3xl p-6 sm:p-8 shadow-xl flex flex-wrap items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-rose-400 text-xs font-bold uppercase tracking-wider mb-2">
            <Heart className="w-4 h-4 fill-rose-400" /> Saved For Later
          </div>
          <h1 className="font-serif text-2xl sm:text-4xl font-bold tracking-tight">
            Your Personal Wishlist ({wishlistBooks.length})
          </h1>
          <p className="text-stone-300 text-xs sm:text-sm mt-1 max-w-xl">
            Keep track of titles you wish to read, gift to friends, or purchase during promotional discount events.
          </p>
        </div>

        {wishlistBooks.length > 0 && (
          <button
            onClick={onMoveAllToCart}
            className="bg-amber-700 hover:bg-amber-600 active:scale-95 text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-2xl transition cursor-pointer shadow-md flex items-center gap-2"
          >
            <ShoppingCart className="w-4 h-4" />
            <span>Move All to Bag</span>
          </button>
        )}
      </div>

      {/* Wishlist Items List */}
      {wishlistBooks.length === 0 ? (
        <div className="bg-white rounded-3xl border border-stone-200 p-12 text-center space-y-4 shadow-xs">
          <div className="w-16 h-16 rounded-full bg-rose-50 text-rose-500 mx-auto flex items-center justify-center">
            <Heart className="w-8 h-8" />
          </div>
          <div>
            <h3 className="font-serif text-xl font-bold text-stone-900">Your wishlist is empty</h3>
            <p className="text-xs text-stone-500 max-w-xs mx-auto mt-1">
              Tap the heart icon on any publication in the bookstore to save it to your wishlist.
            </p>
          </div>
          <button
            onClick={onExploreCatalog}
            className="bg-amber-800 hover:bg-amber-900 text-white text-xs font-bold px-6 py-3 rounded-xl transition cursor-pointer shadow-sm"
          >
            Explore Bookstore Catalog
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {wishlistBooks.map((book) => (
            <div
              key={book.id}
              className="bg-white rounded-3xl border border-stone-200 p-4 shadow-sm hover:shadow-md transition flex flex-col justify-between"
            >
              <div
                onClick={() => onSelectBook(book)}
                className="cursor-pointer space-y-3"
              >
                <div className="w-36 h-52 mx-auto rounded-r-lg rounded-l-xs overflow-hidden book-cover-shadow book-spine-effect">
                  <img
                    src={book.coverImage}
                    alt={book.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <span className="text-[10px] font-bold text-amber-800 uppercase block">
                    {book.category}
                  </span>
                  <h3 className="font-serif text-sm font-bold text-stone-900 line-clamp-1 hover:text-amber-800">
                    {book.title}
                  </h3>
                  <p className="text-xs text-stone-500 truncate">by {book.author}</p>
                  <div className="font-serif text-base font-bold text-stone-900 mt-1">
                    ${book.price.toFixed(2)}
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
                <button
                  onClick={() => onRemoveWishlist(book.id)}
                  className="p-2 text-stone-400 hover:text-rose-600 rounded-xl hover:bg-rose-50 transition cursor-pointer"
                  title="Remove from wishlist"
                >
                  <Trash2 className="w-4 h-4" />
                </button>

                <button
                  onClick={() => onAddToCart(book, 'Hardcover')}
                  className="flex-1 bg-amber-800 hover:bg-amber-900 active:scale-95 text-white text-xs font-semibold py-2 px-3 rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer shadow-xs"
                >
                  <ShoppingCart className="w-3.5 h-3.5" />
                  <span>Add to Bag</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
