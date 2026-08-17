import React, { useState, useEffect } from 'react';
import {
  X,
  Star,
  Heart,
  ShoppingCart,
  CheckCircle,
  Truck,
  Shield,
  RotateCcw,
  BookOpen,
  Send,
  Sparkles,
  Quote
} from 'lucide-react';
import { Book, BookFormat, Review, User } from '../types';
import { fetchReviews, submitReview } from '../services/api';

interface BookDetailModalProps {
  book: Book | null;
  onClose: () => void;
  onAddToCart: (book: Book, format: BookFormat, quantity: number) => void;
  onBuyNow: (book: Book, format: BookFormat, quantity: number) => void;
  onToggleWishlist: (bookId: string) => void;
  isWishlisted: boolean;
  onSelectAuthor: (authorId: string) => void;
  currentUser: User | null;
  onSelectRelatedBook: (book: Book) => void;
  allBooks: Book[];
}

export const BookDetailModal: React.FC<BookDetailModalProps> = ({
  book,
  onClose,
  onAddToCart,
  onBuyNow,
  onToggleWishlist,
  isWishlisted,
  onSelectAuthor,
  currentUser,
  onSelectRelatedBook,
  allBooks
}) => {
  const [selectedFormat, setSelectedFormat] = useState<BookFormat>('Hardcover');
  const [quantity, setQuantity] = useState<number>(1);
  const [activeTab, setActiveTab] = useState<'overview' | 'specs' | 'reviews'>('overview');
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loadingReviews, setLoadingReviews] = useState(false);

  // Review Form State
  const [reviewRating, setReviewRating] = useState<number>(5);
  const [reviewTitle, setReviewTitle] = useState<string>('');
  const [reviewComment, setReviewComment] = useState<string>('');
  const [submittingReview, setSubmittingReview] = useState<boolean>(false);
  const [reviewSuccess, setReviewSuccess] = useState<boolean>(false);

  useEffect(() => {
    if (book) {
      setSelectedFormat(book.formats[0] || 'Hardcover');
      setQuantity(1);
      setReviewSuccess(false);
      loadReviews(book.id);
    }
  }, [book]);

  const loadReviews = async (bookId: string) => {
    setLoadingReviews(true);
    try {
      const data = await fetchReviews(bookId);
      setReviews(data);
    } catch (e) {
      console.error('Failed to load reviews', e);
    } finally {
      setLoadingReviews(false);
    }
  };

  if (!book) return null;

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewTitle.trim() || !reviewComment.trim()) return;

    setSubmittingReview(true);
    try {
      const newRev = await submitReview(book.id, {
        userId: currentUser?.id || 'usr-customer-1',
        userName: currentUser?.fullName || 'Avid Reader',
        rating: reviewRating,
        title: reviewTitle.trim(),
        comment: reviewComment.trim()
      });
      setReviews([newRev, ...reviews]);
      setReviewTitle('');
      setReviewComment('');
      setReviewSuccess(true);
      setTimeout(() => setReviewSuccess(false), 4000);
    } catch (err) {
      console.error(err);
    } finally {
      setSubmittingReview(false);
    }
  };

  const relatedBooks = allBooks
    .filter((b) => b.id !== book.id && (b.category === book.category || b.author === book.author))
    .slice(0, 3);

  // Price adjustment according to format
  const formatPriceMultiplier: Record<BookFormat, number> = {
    Hardcover: 1.0,
    Paperback: 0.8,
    'E-Book': 0.55,
    Audiobook: 0.9
  };
  const calculatedPrice = book.price * (formatPriceMultiplier[selectedFormat] || 1.0);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-4xl rounded-3xl shadow-2xl border border-stone-200 overflow-hidden relative my-8 max-h-[90vh] flex flex-col">
        {/* Header close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 bg-stone-100 hover:bg-stone-200 text-stone-700 p-2 rounded-full transition cursor-pointer"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Scrollable Container */}
        <div className="overflow-y-auto p-6 sm:p-8 space-y-8">
          {/* Main Top Section: Visuals + Purchasing */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Left: Book Cover & Badges */}
            <div className="md:col-span-5 flex flex-col items-center">
              <div className="w-48 sm:w-60 h-72 sm:h-88 rounded-r-xl rounded-l-xs overflow-hidden book-cover-shadow book-spine-effect relative bg-stone-100 border border-stone-200">
                <img
                  src={book.coverImage}
                  alt={book.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Badges / Quotes */}
              <div className="mt-4 flex flex-wrap gap-2 justify-center">
                {book.isBestseller && (
                  <span className="bg-amber-600 text-white text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
                    <Sparkles className="w-3 h-3" /> #1 Bestseller
                  </span>
                )}
                <span className="bg-stone-100 text-stone-700 text-xs font-medium px-3 py-1 rounded-full border border-stone-200">
                  {book.category}
                </span>
                <span className="bg-stone-100 text-stone-700 text-xs font-medium px-3 py-1 rounded-full border border-stone-200">
                  {book.publishYear} Edition
                </span>
              </div>
            </div>

            {/* Right: Metadata, Pricing & Order Controls */}
            <div className="md:col-span-7 space-y-4">
              <div>
                <span className="text-xs font-bold text-amber-800 tracking-wider uppercase">
                  {book.publisher} • ISBN {book.isbn}
                </span>
                <h1 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900 mt-1 leading-tight">
                  {book.title}
                </h1>
                {book.subtitle && (
                  <p className="text-sm text-stone-600 mt-1 italic">{book.subtitle}</p>
                )}
                <div className="mt-2 flex items-center gap-2">
                  <span className="text-sm text-stone-600">By</span>
                  <button
                    onClick={() => {
                      onSelectAuthor(book.authorId);
                      onClose();
                    }}
                    className="text-sm font-semibold text-amber-800 hover:text-amber-950 underline cursor-pointer"
                  >
                    {book.author}
                  </button>
                </div>
              </div>

              {/* Star Rating summary */}
              <div className="flex items-center gap-3 py-2 border-y border-stone-100">
                <div className="flex items-center text-amber-500">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-4 h-4 ${
                        i < Math.floor(book.rating)
                          ? 'fill-amber-400 text-amber-400'
                          : 'text-stone-300'
                      }`}
                    />
                  ))}
                  <span className="ml-2 text-sm font-bold text-stone-900">{book.rating.toFixed(1)}</span>
                </div>
                <span className="text-xs text-stone-500">({book.reviewCount} customer reviews)</span>
                <span className="text-xs text-emerald-700 font-medium bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                  Verified In Stock ({book.stock} copies)
                </span>
              </div>

              {/* Format Selector */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-stone-500 mb-2">
                  Choose Edition / Format
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {book.formats.map((fmt) => {
                    const fmtPrice = book.price * (formatPriceMultiplier[fmt] || 1.0);
                    return (
                      <button
                        key={fmt}
                        onClick={() => setSelectedFormat(fmt)}
                        className={`p-2.5 rounded-xl border text-left transition cursor-pointer ${
                          selectedFormat === fmt
                            ? 'border-amber-800 bg-amber-50/70 ring-2 ring-amber-800/20'
                            : 'border-stone-200 hover:border-stone-300 bg-stone-50/50'
                        }`}
                      >
                        <span className="block text-xs font-bold text-stone-900">{fmt}</span>
                        <span className="block text-xs text-amber-800 font-semibold mt-0.5">
                          ${fmtPrice.toFixed(2)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Price & Quantity Box */}
              <div className="bg-stone-50 p-4 rounded-2xl border border-stone-200/80 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <span className="text-[11px] text-stone-500 block uppercase font-medium">Price</span>
                  <div className="flex items-baseline gap-2">
                    <span className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
                      ${calculatedPrice.toFixed(2)}
                    </span>
                    {book.originalPrice && (
                      <span className="text-sm text-stone-400 line-through">
                        ${(book.originalPrice * (formatPriceMultiplier[selectedFormat] || 1.0)).toFixed(2)}
                      </span>
                    )}
                  </div>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-stone-600">Qty:</span>
                  <div className="flex items-center border border-stone-300 rounded-lg bg-white overflow-hidden shadow-xs">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-2.5 py-1 text-sm font-bold text-stone-600 hover:bg-stone-100 transition cursor-pointer"
                    >
                      -
                    </button>
                    <span className="px-3 py-1 text-xs font-bold text-stone-900">{quantity}</span>
                    <button
                      onClick={() => setQuantity(Math.min(book.stock, quantity + 1))}
                      className="px-2.5 py-1 text-sm font-bold text-stone-600 hover:bg-stone-100 transition cursor-pointer"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  onClick={() => onAddToCart(book, selectedFormat, quantity)}
                  disabled={book.stock === 0}
                  className="flex-1 bg-amber-800 hover:bg-amber-900 active:scale-98 text-white font-bold py-3 px-6 rounded-xl shadow-md flex items-center justify-center gap-2 transition cursor-pointer text-sm"
                >
                  <ShoppingCart className="w-4 h-4" />
                  <span>Add to Cart</span>
                </button>

                <button
                  onClick={() => onBuyNow(book, selectedFormat, quantity)}
                  disabled={book.stock === 0}
                  className="flex-1 bg-stone-900 hover:bg-black active:scale-98 text-white font-bold py-3 px-6 rounded-xl shadow-md flex items-center justify-center gap-2 transition cursor-pointer text-sm"
                >
                  <CheckCircle className="w-4 h-4 text-amber-400" />
                  <span>Instant Checkout</span>
                </button>

                <button
                  onClick={() => onToggleWishlist(book.id)}
                  className={`p-3 rounded-xl border transition cursor-pointer ${
                    isWishlisted
                      ? 'bg-rose-50 text-rose-600 border-rose-200'
                      : 'bg-white text-stone-600 hover:text-rose-600 border-stone-300'
                  }`}
                  aria-label="Wishlist"
                  title={isWishlisted ? 'Saved in Wishlist' : 'Add to Wishlist'}
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-rose-600' : ''}`} />
                </button>
              </div>

              {/* Bookstore Guarantees */}
              <div className="grid grid-cols-3 gap-2 pt-3 text-[11px] text-stone-600 border-t border-stone-100">
                <div className="flex items-center gap-1.5">
                  <Truck className="w-3.5 h-3.5 text-amber-800" />
                  <span>Fast Courier Dispatch</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Shield className="w-3.5 h-3.5 text-amber-800" />
                  <span>Spring Auth Protected</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <RotateCcw className="w-3.5 h-3.5 text-amber-800" />
                  <span>30-Day Hassle Returns</span>
                </div>
              </div>
            </div>
          </div>

          {/* Section Tabs: Overview | Specifications | Reviews */}
          <div className="border-t border-stone-200 pt-6">
            <div className="flex border-b border-stone-200 gap-6">
              <button
                onClick={() => setActiveTab('overview')}
                className={`pb-3 text-sm font-bold tracking-wide transition cursor-pointer relative ${
                  activeTab === 'overview'
                    ? 'text-amber-900 border-b-2 border-amber-800'
                    : 'text-stone-500 hover:text-stone-800'
                }`}
              >
                Synopsis &amp; Excerpt
              </button>
              <button
                onClick={() => setActiveTab('specs')}
                className={`pb-3 text-sm font-bold tracking-wide transition cursor-pointer relative ${
                  activeTab === 'specs'
                    ? 'text-amber-900 border-b-2 border-amber-800'
                    : 'text-stone-500 hover:text-stone-800'
                }`}
              >
                Product Details
              </button>
              <button
                onClick={() => setActiveTab('reviews')}
                className={`pb-3 text-sm font-bold tracking-wide transition cursor-pointer relative flex items-center gap-1.5 ${
                  activeTab === 'reviews'
                    ? 'text-amber-900 border-b-2 border-amber-800'
                    : 'text-stone-500 hover:text-stone-800'
                }`}
              >
                <span>Customer Reviews</span>
                <span className="bg-stone-100 text-stone-700 text-xs px-2 py-0.5 rounded-full font-semibold">
                  {reviews.length}
                </span>
              </button>
            </div>

            {/* Tab 1: Overview */}
            {activeTab === 'overview' && (
              <div className="py-6 space-y-6">
                {book.featuredQuote && (
                  <div className="bg-amber-50/80 border-l-4 border-amber-700 p-4 rounded-r-xl relative">
                    <Quote className="w-6 h-6 text-amber-700/40 absolute top-3 right-3" />
                    <p className="font-serif italic text-base text-amber-950 font-medium leading-relaxed">
                      "{book.featuredQuote}"
                    </p>
                    <span className="text-xs text-amber-800 font-semibold block mt-1">
                      — Key Excerpt from {book.title}
                    </span>
                  </div>
                )}

                <div className="text-stone-700 text-sm leading-relaxed space-y-3 font-sans">
                  <p>{book.description}</p>
                </div>

                {/* Tags */}
                <div>
                  <span className="text-xs font-bold text-stone-500 uppercase tracking-wider block mb-2">
                    Subject Themes &amp; Tags
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {book.tags.map((t) => (
                      <span
                        key={t}
                        className="text-xs bg-stone-100 text-stone-700 px-2.5 py-1 rounded-full border border-stone-200 font-medium"
                      >
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Tab 2: Specs */}
            {activeTab === 'specs' && (
              <div className="py-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                  <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
                    <span className="text-stone-400 uppercase font-bold block text-[10px]">ISBN-13</span>
                    <span className="font-mono text-stone-800 font-medium text-sm">{book.isbn}</span>
                  </div>
                  <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
                    <span className="text-stone-400 uppercase font-bold block text-[10px]">Publisher</span>
                    <span className="text-stone-800 font-medium text-sm">{book.publisher}</span>
                  </div>
                  <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
                    <span className="text-stone-400 uppercase font-bold block text-[10px]">Print Length</span>
                    <span className="text-stone-800 font-medium text-sm">{book.pages} Pages</span>
                  </div>
                  <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
                    <span className="text-stone-400 uppercase font-bold block text-[10px]">Language</span>
                    <span className="text-stone-800 font-medium text-sm">{book.language}</span>
                  </div>
                  <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
                    <span className="text-stone-400 uppercase font-bold block text-[10px]">Genre Classification</span>
                    <span className="text-stone-800 font-medium text-sm">{book.category}</span>
                  </div>
                  <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
                    <span className="text-stone-400 uppercase font-bold block text-[10px]">Release Year</span>
                    <span className="text-stone-800 font-medium text-sm">{book.publishYear}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 3: Reviews */}
            {activeTab === 'reviews' && (
              <div className="py-6 space-y-8">
                {/* Write Review Form */}
                <div className="bg-stone-50 p-5 rounded-2xl border border-stone-200">
                  <h3 className="font-serif text-base font-bold text-stone-900 mb-1">
                    Write a Reader Review
                  </h3>
                  <p className="text-xs text-stone-500 mb-4">
                    Share your literary thoughts with fellow readers around the world.
                  </p>

                  {reviewSuccess && (
                    <div className="mb-4 bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs p-3 rounded-xl flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-emerald-600" />
                      <span>Thank you! Your verified purchase review has been published.</span>
                    </div>
                  )}

                  <form onSubmit={handleReviewSubmit} className="space-y-3">
                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1">
                        Your Star Rating
                      </label>
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            type="button"
                            key={star}
                            onClick={() => setReviewRating(star)}
                            className="p-1 text-amber-400 hover:scale-110 transition cursor-pointer"
                          >
                            <Star
                              className={`w-5 h-5 ${
                                star <= reviewRating ? 'fill-amber-400' : 'text-stone-300'
                              }`}
                            />
                          </button>
                        ))}
                        <span className="ml-2 text-xs font-bold text-stone-700">
                          {reviewRating} of 5 stars
                        </span>
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1">
                        Review Title
                      </label>
                      <input
                        type="text"
                        value={reviewTitle}
                        onChange={(e) => setReviewTitle(e.target.value)}
                        placeholder="e.g. Unforgettable prose and vivid characters"
                        required
                        className="w-full text-xs p-2.5 bg-white border border-stone-300 rounded-xl outline-none focus:border-amber-800 focus:ring-1 focus:ring-amber-800"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-stone-700 mb-1">
                        Detailed Review
                      </label>
                      <textarea
                        value={reviewComment}
                        onChange={(e) => setReviewComment(e.target.value)}
                        placeholder="What did you think of the themes, pacing, and message?"
                        rows={3}
                        required
                        className="w-full text-xs p-2.5 bg-white border border-stone-300 rounded-xl outline-none focus:border-amber-800 focus:ring-1 focus:ring-amber-800"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={submittingReview}
                      className="bg-amber-800 hover:bg-amber-900 text-white font-semibold text-xs px-4 py-2.5 rounded-xl transition flex items-center gap-1.5 shadow-sm cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      <span>{submittingReview ? 'Publishing...' : 'Submit Review'}</span>
                    </button>
                  </form>
                </div>

                {/* Reviews List */}
                <div className="space-y-4">
                  {loadingReviews ? (
                    <p className="text-xs text-stone-400 py-4 text-center">Loading reviews...</p>
                  ) : reviews.length === 0 ? (
                    <p className="text-xs text-stone-500 py-4 text-center">
                      No reviews yet for this edition. Be the first to share your thoughts!
                    </p>
                  ) : (
                    reviews.map((rev) => (
                      <div
                        key={rev.id}
                        className="p-4 bg-white rounded-2xl border border-stone-200/90 space-y-2 shadow-xs"
                      >
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2.5">
                            <img
                              src={rev.userAvatar}
                              alt={rev.userName}
                              className="w-7 h-7 rounded-full object-cover border border-stone-200"
                            />
                            <div>
                              <span className="text-xs font-bold text-stone-800 block leading-tight">
                                {rev.userName}
                              </span>
                              <span className="text-[10px] text-stone-400">{rev.date}</span>
                            </div>
                          </div>

                          <div className="flex items-center text-amber-500">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-3.5 h-3.5 ${
                                  i < rev.rating ? 'fill-amber-400 text-amber-400' : 'text-stone-300'
                                }`}
                              />
                            ))}
                          </div>
                        </div>

                        <h4 className="text-xs font-bold text-stone-900">{rev.title}</h4>
                        <p className="text-xs text-stone-600 leading-relaxed">{rev.comment}</p>

                        <div className="flex items-center justify-between pt-1 text-[11px] text-stone-400">
                          {rev.verifiedPurchase && (
                            <span className="text-emerald-700 font-medium flex items-center gap-1">
                              <CheckCircle className="w-3 h-3 text-emerald-600" /> Verified Purchase
                            </span>
                          )}
                          <span>{rev.helpfulVotes || 0} readers found this helpful</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Related Books Suggestions */}
          {relatedBooks.length > 0 && (
            <div className="border-t border-stone-200 pt-6">
              <h3 className="font-serif text-lg font-bold text-stone-900 mb-4">
                Readers Also Explored
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {relatedBooks.map((relBook) => (
                  <div
                    key={relBook.id}
                    onClick={() => onSelectRelatedBook(relBook)}
                    className="p-3 rounded-2xl bg-stone-50 hover:bg-amber-50/60 border border-stone-200/80 transition cursor-pointer flex gap-3 items-center group"
                  >
                    <img
                      src={relBook.coverImage}
                      alt={relBook.title}
                      className="w-12 h-16 object-cover rounded shadow-xs group-hover:scale-105 transition"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-stone-900 truncate group-hover:text-amber-800">
                        {relBook.title}
                      </p>
                      <p className="text-[11px] text-stone-500 truncate">{relBook.author}</p>
                      <span className="text-xs font-bold text-amber-800 mt-1 block">
                        ${relBook.price.toFixed(2)}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
