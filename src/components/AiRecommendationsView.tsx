import React, { useState } from 'react';
import {
  Sparkles,
  BookOpen,
  Sliders,
  Heart,
  ShoppingCart,
  CheckCircle2,
  RefreshCw,
  Compass,
  Zap,
  Star
} from 'lucide-react';
import { Book, BookCategory, BookFormat } from '../types';
import { getAiRecommendations } from '../services/api';

interface AiRecommendationsViewProps {
  allBooks: Book[];
  onSelectBook: (book: Book) => void;
  onAddToCart: (book: Book, format: BookFormat) => void;
  onToggleWishlist: (bookId: string) => void;
  wishlistIds: string[];
}

export const AiRecommendationsView: React.FC<AiRecommendationsViewProps> = ({
  allBooks,
  onSelectBook,
  onAddToCart,
  onToggleWishlist,
  wishlistIds
}) => {
  const [selectedGenres, setSelectedGenres] = useState<BookCategory[]>([
    'Fiction',
    'Science Fiction & Fantasy'
  ]);
  const [selectedMood, setSelectedMood] = useState<string>('Thought-provoking & Philosophical');
  const [favoriteAuthors, setFavoriteAuthors] = useState<string>('Ted Chiang, Donna Tartt, Haruki Murakami');
  const [recentlyRead, setRecentlyRead] = useState<string>('Klara and the Sun, Project Hail Mary');

  const [loading, setLoading] = useState(false);
  const [aiGreeting, setAiGreeting] = useState<string | null>(
    "Welcome! Tell me about your mood, recent favorite authors, and genres — I'll analyze our literary catalog to craft your ideal reading queue."
  );
  const [readingTip, setReadingTip] = useState<string | null>(
    'Tip: Pair dense philosophical novels with a quiet 20-minute evening session for maximum immersion.'
  );
  const [aiSuggestions, setAiSuggestions] = useState<
    {
      title: string;
      author: string;
      category: string;
      matchPercentage: number;
      whyYouWillLoveIt: string;
      vibeTags: string[];
    }[]
  >([
    {
      title: 'Sea of Tranquility',
      author: 'Emily St. John Mandel',
      category: 'Science Fiction & Fantasy',
      matchPercentage: 98,
      whyYouWillLoveIt:
        'A dazzling meditation on art, time travel, and memory that will linger in your thoughts long after the final chapter.',
      vibeTags: ['Atmospheric', 'Poetic', 'Timeless']
    },
    {
      title: 'The Secret History',
      author: 'Donna Tartt',
      category: 'Mystery & Thriller',
      matchPercentage: 95,
      whyYouWillLoveIt:
        'An engrossing psychological masterpiece filled with classical academia, intellectual obsession, and moral suspense.',
      vibeTags: ['Dark Academia', 'Gripping', 'Classic']
    },
    {
      title: 'Designing Data-Intensive Applications',
      author: 'Martin Kleppmann',
      category: 'Technology & Coding',
      matchPercentage: 91,
      whyYouWillLoveIt:
        'The definitive architectural guide that brings clarity and elegance to complex distributed system challenges.',
      vibeTags: ['System Design', 'In-Depth', 'Essential']
    }
  ]);

  const availableGenres: BookCategory[] = [
    'Fiction',
    'Non-Fiction',
    'Science Fiction & Fantasy',
    'Mystery & Thriller',
    'Biography & Memoir',
    'Technology & Coding',
    'Self-Help & Mindset',
    'History & Philosophy'
  ];

  const moodOptions = [
    'Thought-provoking & Philosophical',
    'Gripping & Fast-Paced Suspense',
    'Cozy, Warm & Heartwarming',
    'Melancholic & Poetic',
    'Intellectually Challenging & Technical',
    'Whimsical & Magical'
  ];

  const handleToggleGenre = (genre: BookCategory) => {
    if (selectedGenres.includes(genre)) {
      setSelectedGenres(selectedGenres.filter((g) => g !== genre));
    } else {
      setSelectedGenres([...selectedGenres, genre]);
    }
  };

  const handleGenerateRecommendations = async () => {
    setLoading(true);
    try {
      const res = await getAiRecommendations({
        currentMood: selectedMood,
        targetGenre: selectedGenres.join(', '),
        favoriteBooks: `${favoriteAuthors}, ${recentlyRead}`,
        userPreferences: `Interested in ${selectedGenres.join(' and ')} with a ${selectedMood} tone.`
      });

      if (res.personalizedGreeting) {
        setAiGreeting(res.personalizedGreeting);
      }
      if (res.readingTip) {
        setReadingTip(res.readingTip);
      }
      if (res.recommendations && res.recommendations.length > 0) {
        setAiSuggestions(res.recommendations);
      }
    } catch (err) {
      console.error('AI match error:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in duration-200">
      {/* Header */}
      <div className="bg-stone-900 text-stone-100 rounded-3xl p-6 sm:p-10 shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-3xl">
          <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-4 h-4" /> Gemini Cognitive Literary Matcher
          </div>
          <h1 className="font-serif text-2xl sm:text-4xl font-bold tracking-tight">
            Personalized AI Reading Concierge
          </h1>
          <p className="text-stone-300 text-xs sm:text-sm mt-2 leading-relaxed">
            Harnessing advanced natural language understanding to evaluate themes, prose tone, and emotional resonance across thousands of bookstore titles.
          </p>
        </div>
      </div>

      {/* AI Controls & Matching Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Preferences Form */}
        <div className="lg:col-span-4 bg-white rounded-3xl border border-stone-200 p-6 shadow-sm space-y-6 sticky top-24">
          <div className="flex items-center gap-2 pb-3 border-b border-stone-100">
            <Sliders className="w-4 h-4 text-amber-800" />
            <h3 className="font-serif text-base font-bold text-stone-900">Your Reading Profile</h3>
          </div>

          {/* Desired Mood */}
          <div>
            <label className="block text-xs font-bold text-stone-600 uppercase tracking-wider mb-2">
              Current Reading Mood
            </label>
            <select
              value={selectedMood}
              onChange={(e) => setSelectedMood(e.target.value)}
              className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-xl text-xs text-stone-800 font-semibold outline-none focus:border-amber-800 cursor-pointer"
            >
              {moodOptions.map((m) => (
                <option key={m} value={m}>
                  {m}
                </option>
              ))}
            </select>
          </div>

          {/* Preferred Genres */}
          <div>
            <label className="block text-xs font-bold text-stone-600 uppercase tracking-wider mb-2">
              Preferred Genres
            </label>
            <div className="flex flex-wrap gap-1.5">
              {availableGenres.map((g) => {
                const isSelected = selectedGenres.includes(g);
                return (
                  <button
                    key={g}
                    onClick={() => handleToggleGenre(g)}
                    className={`px-2.5 py-1 rounded-lg text-xs transition cursor-pointer ${
                      isSelected
                        ? 'bg-amber-800 text-white font-semibold shadow-2xs'
                        : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                    }`}
                  >
                    {g}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Favorite Authors Input */}
          <div>
            <label className="block text-xs font-bold text-stone-600 uppercase tracking-wider mb-1">
              Favorite Authors &amp; Influences
            </label>
            <input
              type="text"
              value={favoriteAuthors}
              onChange={(e) => setFavoriteAuthors(e.target.value)}
              placeholder="e.g. Donna Tartt, Ted Chiang, Murakami"
              className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-xl text-xs outline-none focus:border-amber-800"
            />
          </div>

          {/* Recently Read Books */}
          <div>
            <label className="block text-xs font-bold text-stone-600 uppercase tracking-wider mb-1">
              Recent Books You Enjoyed
            </label>
            <input
              type="text"
              value={recentlyRead}
              onChange={(e) => setRecentlyRead(e.target.value)}
              placeholder="e.g. Klara and the Sun, Project Hail Mary"
              className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-xl text-xs outline-none focus:border-amber-800"
            />
          </div>

          {/* Trigger Button */}
          <button
            onClick={handleGenerateRecommendations}
            disabled={loading}
            className="w-full bg-amber-800 hover:bg-amber-900 active:scale-98 disabled:opacity-50 text-white font-bold text-xs py-3.5 rounded-2xl transition shadow-md flex items-center justify-center gap-2 cursor-pointer"
          >
            {loading ? (
              <>
                <RefreshCw className="w-4 h-4 animate-spin" />
                <span>Analyzing Literary Graph...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Generate AI Recommendations</span>
              </>
            )}
          </button>
        </div>

        {/* Right: AI Output & Book Match Cards */}
        <div className="lg:col-span-8 space-y-6">
          {/* AI Curator Note Card */}
          {aiGreeting && (
            <div className="bg-amber-50/80 border border-amber-200/80 rounded-3xl p-6 shadow-2xs space-y-3">
              <div className="flex items-center gap-2 text-amber-900 text-xs font-bold uppercase tracking-wider">
                <Compass className="w-4 h-4 text-amber-800" /> Librarian's Literary Assessment
              </div>
              <p className="font-serif text-sm sm:text-base text-stone-800 italic leading-relaxed">
                "{aiGreeting}"
              </p>
              {readingTip && (
                <div className="pt-2 text-xs text-amber-950/80 font-medium flex items-center gap-1.5 border-t border-amber-200/60">
                  <Zap className="w-3.5 h-3.5 text-amber-700 flex-shrink-0" />
                  <span>{readingTip}</span>
                </div>
              )}
            </div>
          )}

          {/* AI Suggestions Cards */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-bold text-stone-900 flex items-center justify-between">
              <span>Tailored Curations ({aiSuggestions.length})</span>
              <span className="text-xs text-amber-800 font-sans font-semibold">Gemini 3.7 Intelligence</span>
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {aiSuggestions.map((sug, idx) => {
                const matchedCatalogBook = allBooks.find(
                  (b) => b.title.toLowerCase() === sug.title.toLowerCase()
                ) || allBooks[idx % allBooks.length];

                return (
                  <div
                    key={idx}
                    className="bg-white rounded-3xl border border-stone-200 p-5 shadow-sm hover:shadow-md transition space-y-4 flex flex-col justify-between"
                  >
                    <div>
                      {/* Top Match Badge */}
                      <div className="flex items-center justify-between gap-2 mb-3">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-md bg-stone-100 text-stone-700">
                          {sug.category}
                        </span>
                        <span className="bg-emerald-50 border border-emerald-200 text-emerald-800 text-[11px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600" />
                          <span>{sug.matchPercentage}% Match</span>
                        </span>
                      </div>

                      <div className="flex gap-4">
                        <div
                          onClick={() => onSelectBook(matchedCatalogBook)}
                          className="w-20 h-28 flex-shrink-0 rounded-r-lg rounded-l-xs overflow-hidden book-cover-shadow cursor-pointer hover:scale-105 transition"
                        >
                          <img
                            src={matchedCatalogBook?.coverImage || 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=300&q=80'}
                            alt={sug.title}
                            className="w-full h-full object-cover"
                          />
                        </div>

                        <div className="space-y-1 min-w-0">
                          <h4
                            onClick={() => onSelectBook(matchedCatalogBook)}
                            className="font-serif text-sm font-bold text-stone-900 hover:text-amber-800 transition cursor-pointer line-clamp-2"
                          >
                            {sug.title}
                          </h4>
                          <p className="text-xs text-stone-500 truncate">by {sug.author}</p>
                          <div className="font-serif text-sm font-bold text-stone-900 pt-1">
                            ${matchedCatalogBook?.price?.toFixed(2) || '24.99'}
                          </div>
                        </div>
                      </div>

                      {/* Why you'll love it */}
                      <p className="text-xs text-stone-600 bg-stone-50 p-3 rounded-2xl mt-3 leading-relaxed">
                        {sug.whyYouWillLoveIt}
                      </p>

                      {/* Vibe Tags */}
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {(sug.vibeTags || []).map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="text-[10px] font-semibold bg-amber-50 text-amber-900 border border-amber-200/60 px-2 py-0.5 rounded-md"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="pt-3 border-t border-stone-100 flex items-center gap-2">
                      <button
                        onClick={() => onToggleWishlist(matchedCatalogBook.id)}
                        className={`p-2 rounded-xl border transition cursor-pointer ${
                          wishlistIds.includes(matchedCatalogBook.id)
                            ? 'border-rose-300 bg-rose-50 text-rose-600'
                            : 'border-stone-200 text-stone-400 hover:text-stone-700'
                        }`}
                        title="Save to Wishlist"
                      >
                        <Heart className="w-4 h-4 fill-current" />
                      </button>

                      <button
                        onClick={() => onAddToCart(matchedCatalogBook, 'Hardcover')}
                        className="flex-1 bg-amber-800 hover:bg-amber-900 text-white text-xs font-semibold py-2 px-3 rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs"
                      >
                        <ShoppingCart className="w-3.5 h-3.5" />
                        <span>Add to Bag</span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
