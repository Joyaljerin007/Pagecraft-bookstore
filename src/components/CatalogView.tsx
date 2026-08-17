import React, { useState, useMemo } from 'react';
import { Book, BookCategory, BookFormat } from '../types';
import { BookCard } from './BookCard';
import {
  Search,
  SlidersHorizontal,
  ArrowUpDown,
  Filter,
  Sparkles,
  BookOpen,
  X,
  Check
} from 'lucide-react';

interface CatalogViewProps {
  books: Book[];
  selectedCategory: BookCategory | 'ALL';
  onSelectCategory: (cat: BookCategory | 'ALL') => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
  onSelectBook: (book: Book) => void;
  onAddToCart: (book: Book, format: BookFormat) => void;
  onToggleWishlist: (bookId: string) => void;
  wishlistIds: string[];
}

export const CatalogView: React.FC<CatalogViewProps> = ({
  books,
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  onSelectBook,
  onAddToCart,
  onToggleWishlist,
  wishlistIds
}) => {
  const [selectedFormat, setSelectedFormat] = useState<string>('ALL');
  const [inStockOnly, setInStockOnly] = useState<boolean>(false);
  const [bestsellersOnly, setBestsellersOnly] = useState<boolean>(false);
  const [priceMax, setPriceMax] = useState<number>(50);
  const [minRating, setMinRating] = useState<number>(0);
  const [sortBy, setSortBy] = useState<'featured' | 'price-low' | 'price-high' | 'rating' | 'newest'>('featured');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  const categories: (BookCategory | 'ALL')[] = [
    'ALL',
    'Fiction',
    'Non-Fiction',
    'Science Fiction & Fantasy',
    'Mystery & Thriller',
    'Biography & Memoir',
    'Technology & Coding',
    'Self-Help & Mindset',
    'History & Philosophy'
  ];

  const formats = ['ALL', 'Hardcover', 'Paperback', 'E-Book', 'Audiobook'];

  // Filter & Sort Logic
  const filteredBooks = useMemo(() => {
    return books
      .filter((book) => {
        // Category
        if (selectedCategory !== 'ALL' && book.category !== selectedCategory) return false;
        // Format
        if (selectedFormat !== 'ALL' && !book.formats.includes(selectedFormat as any)) return false;
        // In stock
        if (inStockOnly && book.stock <= 0) return false;
        // Bestsellers
        if (bestsellersOnly && !book.isBestseller) return false;
        // Price Max
        if (book.price > priceMax) return false;
        // Rating
        if (book.rating < minRating) return false;
        // Search
        if (searchQuery.trim()) {
          const q = searchQuery.toLowerCase();
          const matchTitle = book.title.toLowerCase().includes(q);
          const matchAuthor = book.author.toLowerCase().includes(q);
          const matchCategory = book.category.toLowerCase().includes(q);
          const matchIsbn = book.isbn.toLowerCase().includes(q);
          const matchTag = book.tags.some((t) => t.toLowerCase().includes(q));
          if (!matchTitle && !matchAuthor && !matchCategory && !matchIsbn && !matchTag) {
            return false;
          }
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'rating') return b.rating - a.rating;
        if (sortBy === 'newest') return b.publishYear - a.publishYear;
        return 0; // featured
      });
  }, [books, selectedCategory, selectedFormat, inStockOnly, bestsellersOnly, priceMax, minRating, searchQuery, sortBy]);

  const resetFilters = () => {
    onSelectCategory('ALL');
    setSelectedFormat('ALL');
    setInStockOnly(false);
    setBestsellersOnly(false);
    setPriceMax(50);
    setMinRating(0);
    onSearchChange('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in duration-200">
      {/* Header Banner */}
      <div className="bg-stone-900 text-stone-100 rounded-3xl p-6 sm:p-8 shadow-xl flex flex-wrap items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
            <BookOpen className="w-4 h-4" /> Global Catalog &amp; Editions
          </div>
          <h1 className="font-serif text-2xl sm:text-4xl font-bold tracking-tight">
            Browse Our Literary Collection
          </h1>
          <p className="text-stone-300 text-xs sm:text-sm mt-1 max-w-xl">
            Explore thousands of curated titles across all genres. Filter by format, publication year, author, and price.
          </p>
        </div>

        {/* Quick Search inside banner */}
        <div className="w-full sm:w-80 relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search by title, author, genre..."
            className="w-full pl-10 pr-4 py-2.5 bg-stone-800/90 text-white rounded-2xl border border-stone-700 outline-none text-xs focus:border-amber-400 font-sans"
          />
          <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        </div>
      </div>

      {/* Main Catalog Grid & Side Filter Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Desktop Filters Sidebar */}
        <div className="hidden lg:block lg:col-span-3 bg-white rounded-3xl border border-stone-200 p-6 shadow-sm space-y-6 sticky top-24">
          <div className="flex items-center justify-between border-b border-stone-100 pb-3">
            <h3 className="font-serif text-base font-bold text-stone-900 flex items-center gap-2">
              <Filter className="w-4 h-4 text-amber-800" />
              <span>Filters</span>
            </h3>
            <button
              onClick={resetFilters}
              className="text-xs text-amber-800 hover:text-amber-950 font-semibold cursor-pointer"
            >
              Reset All
            </button>
          </div>

          {/* Categories */}
          <div>
            <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">
              Category / Genre
            </label>
            <div className="space-y-1">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => onSelectCategory(cat)}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition cursor-pointer flex items-center justify-between ${
                    selectedCategory === cat
                      ? 'bg-amber-800 text-white shadow-2xs'
                      : 'text-stone-600 hover:bg-stone-100'
                  }`}
                >
                  <span className="truncate">{cat === 'ALL' ? 'All Genres' : cat}</span>
                  {selectedCategory === cat && <Check className="w-3.5 h-3.5 flex-shrink-0" />}
                </button>
              ))}
            </div>
          </div>

          {/* Book Format */}
          <div>
            <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">
              Edition Format
            </label>
            <div className="grid grid-cols-2 gap-1.5">
              {formats.map((fmt) => (
                <button
                  key={fmt}
                  onClick={() => setSelectedFormat(fmt)}
                  className={`py-1.5 px-2 rounded-lg text-xs font-medium border text-center transition cursor-pointer ${
                    selectedFormat === fmt
                      ? 'border-amber-800 bg-amber-50 text-amber-900 font-bold'
                      : 'border-stone-200 text-stone-600 hover:border-stone-300'
                  }`}
                >
                  {fmt}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Slider */}
          <div>
            <div className="flex justify-between text-xs font-semibold text-stone-700 mb-2">
              <span>Max Price</span>
              <span className="text-amber-900 font-bold">${priceMax.toFixed(2)}</span>
            </div>
            <input
              type="range"
              min={10}
              max={50}
              step={1}
              value={priceMax}
              onChange={(e) => setPriceMax(Number(e.target.value))}
              className="w-full accent-amber-800 cursor-pointer"
            />
          </div>

          {/* Star Rating Filter */}
          <div>
            <label className="block text-xs font-bold text-stone-500 uppercase tracking-wider mb-2">
              Minimum Rating
            </label>
            <div className="flex gap-1">
              {[0, 4, 4.5, 4.8].map((rat) => (
                <button
                  key={rat}
                  onClick={() => setMinRating(rat)}
                  className={`flex-1 py-1 text-xs rounded-lg border font-semibold transition cursor-pointer ${
                    minRating === rat
                      ? 'border-amber-800 bg-amber-50 text-amber-900'
                      : 'border-stone-200 text-stone-600'
                  }`}
                >
                  {rat === 0 ? 'All' : `${rat}★+`}
                </button>
              ))}
            </div>
          </div>

          {/* Quick Toggle Checks */}
          <div className="space-y-2 pt-2 border-t border-stone-100 text-xs">
            <label className="flex items-center gap-2 cursor-pointer text-stone-700">
              <input
                type="checkbox"
                checked={inStockOnly}
                onChange={(e) => setInStockOnly(e.target.checked)}
                className="rounded text-amber-800"
              />
              <span>In Stock Only</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer text-stone-700">
              <input
                type="checkbox"
                checked={bestsellersOnly}
                onChange={(e) => setBestsellersOnly(e.target.checked)}
                className="rounded text-amber-800"
              />
              <span>Bestsellers Only</span>
            </label>
          </div>
        </div>

        {/* Right: Books Grid & Controls */}
        <div className="lg:col-span-9 space-y-6">
          {/* Top Bar: Count & Sort Dropdown */}
          <div className="bg-white p-4 rounded-2xl border border-stone-200 flex flex-wrap items-center justify-between gap-4 shadow-2xs">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsMobileFilterOpen(!isMobileFilterOpen)}
                className="lg:hidden bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-semibold px-3 py-2 rounded-xl flex items-center gap-1.5 transition cursor-pointer"
              >
                <Filter className="w-3.5 h-3.5" /> Filters
              </button>
              <span className="text-xs font-semibold text-stone-600">
                Showing <strong className="text-stone-900">{filteredBooks.length}</strong> publications
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <span className="text-stone-500 font-medium">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="p-2 bg-stone-50 border border-stone-300 rounded-xl outline-none font-semibold text-stone-800 cursor-pointer focus:border-amber-800"
              >
                <option value="featured">Featured Curations</option>
                <option value="rating">Highest Rated</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="newest">Publication Date</option>
              </select>
            </div>
          </div>

          {/* Mobile Filter Drawer / Collapse */}
          {isMobileFilterOpen && (
            <div className="lg:hidden bg-white p-5 rounded-3xl border border-stone-200 shadow-lg space-y-4 text-xs">
              <div className="flex justify-between items-center border-b pb-2">
                <span className="font-bold text-stone-900">Filter Options</span>
                <button onClick={() => setIsMobileFilterOpen(false)}>
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div>
                <label className="font-bold block mb-1">Category</label>
                <select
                  value={selectedCategory}
                  onChange={(e) => onSelectCategory(e.target.value as any)}
                  className="w-full p-2 border rounded-xl"
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          )}

          {/* Books Result Grid */}
          {filteredBooks.length === 0 ? (
            <div className="bg-white rounded-3xl border border-stone-200 p-12 text-center space-y-3">
              <BookOpen className="w-12 h-12 text-stone-300 mx-auto" />
              <h3 className="font-serif text-lg font-bold text-stone-800">
                No books match your criteria
              </h3>
              <p className="text-xs text-stone-500 max-w-sm mx-auto">
                Try resetting your filters, expanding your price range, or searching with broader keywords.
              </p>
              <button
                onClick={resetFilters}
                className="bg-amber-800 text-white text-xs font-bold px-4 py-2 rounded-xl mt-2 cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredBooks.map((book) => (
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
  );
};
