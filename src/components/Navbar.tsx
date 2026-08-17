import React, { useState, useRef, useEffect } from 'react';
import {
  BookOpen,
  Search,
  Heart,
  ShoppingCart,
  Mail,
  Sparkles,
  ShieldCheck,
  User as UserIcon,
  LogOut,
  Layers,
  Compass,
  Users,
  Package,
  Code2,
  ChevronDown,
  Menu,
  X
} from 'lucide-react';
import { Book, User } from '../types';

interface NavbarProps {
  currentView: string;
  onNavigate: (view: string, payload?: any) => void;
  cartCount: number;
  wishlistCount: number;
  unreadEmailCount: number;
  currentUser: User | null;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenEmailInbox: () => void;
  onOpenAiModal: () => void;
  onOpenAuthModal: () => void;
  onLogout: () => void;
  onToggleUserRole: () => void;
  books: Book[];
  onSelectBook: (book: Book) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentView,
  onNavigate,
  cartCount,
  wishlistCount,
  unreadEmailCount,
  currentUser,
  onOpenCart,
  onOpenWishlist,
  onOpenEmailInbox,
  onOpenAiModal,
  onOpenAuthModal,
  onLogout,
  onToggleUserRole,
  books,
  onSelectBook
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  // Filtered live search suggestions
  const searchSuggestions = searchQuery.trim()
    ? books
        .filter(
          (b) =>
            b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            b.author.toLowerCase().includes(searchQuery.toLowerCase()) ||
            b.category.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .slice(0, 5)
    : [];

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (searchContainerRef.current && !searchContainerRef.current.contains(e.target as Node)) {
        setSearchFocused(false);
      }
      if (profileRef.current && !profileRef.current.contains(e.target as Node)) {
        setProfileDropdownOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      onNavigate('catalog', { search: searchQuery.trim() });
      setSearchFocused(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-stone-50/95 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 gap-4">
          {/* Logo */}
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-3 group text-left cursor-pointer focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-700 to-amber-900 text-amber-100 flex items-center justify-center shadow-md shadow-amber-900/20 group-hover:scale-105 transition">
              <BookOpen className="w-5 h-5" />
            </div>
            <div>
              <span className="font-serif text-xl font-bold tracking-tight text-stone-900 block leading-tight group-hover:text-amber-800 transition">
                PageCraft
              </span>
              <span className="text-[10px] text-stone-500 font-medium uppercase tracking-widest block">
                DATA ALCOTT SYSTEMS
              </span>
            </div>
          </button>

          {/* Search Bar with Instant Autocomplete */}
          <div ref={searchContainerRef} className="hidden md:flex flex-1 max-w-md relative">
            <form onSubmit={handleSearchSubmit} className="w-full relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setSearchFocused(true)}
                placeholder="Search by title, author, genre, ISBN..."
                className="w-full pl-10 pr-24 py-2 text-sm bg-stone-100/90 hover:bg-stone-100 focus:bg-white text-stone-800 placeholder-stone-400 rounded-full border border-stone-300/80 focus:border-amber-700 focus:ring-2 focus:ring-amber-700/20 transition outline-none"
              />
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <button
                type="submit"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 bg-amber-800 hover:bg-amber-900 text-white text-xs px-3 py-1 rounded-full font-medium transition cursor-pointer"
              >
                Search
              </button>
            </form>

            {/* Live Autocomplete Dropdown */}
            {searchFocused && searchSuggestions.length > 0 && (
              <div className="absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-stone-200 py-2 z-50 overflow-hidden">
                <div className="px-3 py-1 text-[11px] font-semibold text-stone-400 uppercase tracking-wider">
                  Matching Books &amp; Authors
                </div>
                {searchSuggestions.map((book) => (
                  <button
                    key={book.id}
                    onClick={() => {
                      onSelectBook(book);
                      setSearchFocused(false);
                      setSearchQuery('');
                    }}
                    className="w-full px-3 py-2 text-left hover:bg-stone-50 flex items-center gap-3 transition cursor-pointer"
                  >
                    <img
                      src={book.coverImage}
                      alt={book.title}
                      className="w-8 h-11 object-cover rounded shadow-sm flex-shrink-0"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-stone-800 truncate">{book.title}</p>
                      <p className="text-[11px] text-stone-500 truncate">{book.author} • <span className="text-amber-800 font-medium">${book.price.toFixed(2)}</span></p>
                    </div>
                  </button>
                ))}
                <div className="border-t border-stone-100 mt-1 pt-1 px-3">
                  <button
                    onClick={() => {
                      onNavigate('catalog', { search: searchQuery.trim() });
                      setSearchFocused(false);
                    }}
                    className="text-xs text-amber-800 hover:text-amber-900 font-medium py-1 block w-full text-center cursor-pointer"
                  >
                    View all matching results &rarr;
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1 text-sm font-medium text-stone-700">
            <button
              onClick={() => onNavigate('home')}
              className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
                currentView === 'home'
                  ? 'text-amber-900 bg-amber-100/70 font-semibold'
                  : 'hover:text-stone-900 hover:bg-stone-100'
              }`}
            >
              Home
            </button>
            <button
              onClick={() => onNavigate('catalog')}
              className={`px-3 py-1.5 rounded-lg transition cursor-pointer flex items-center gap-1.5 ${
                currentView === 'catalog'
                  ? 'text-amber-900 bg-amber-100/70 font-semibold'
                  : 'hover:text-stone-900 hover:bg-stone-100'
              }`}
            >
              <Compass className="w-4 h-4 text-stone-500" />
              Catalog
            </button>
            <button
              onClick={() => onNavigate('authors')}
              className={`px-3 py-1.5 rounded-lg transition cursor-pointer flex items-center gap-1.5 ${
                currentView === 'authors'
                  ? 'text-amber-900 bg-amber-100/70 font-semibold'
                  : 'hover:text-stone-900 hover:bg-stone-100'
              }`}
            >
              <Users className="w-4 h-4 text-stone-500" />
              Authors
            </button>
            <button
              onClick={() => onNavigate('bookclub')}
              className={`px-3 py-1.5 rounded-lg transition cursor-pointer flex items-center gap-1.5 ${
                currentView === 'bookclub'
                  ? 'text-amber-900 bg-amber-100/70 font-semibold'
                  : 'hover:text-stone-900 hover:bg-stone-100'
              }`}
            >
              <Layers className="w-4 h-4 text-stone-500" />
              Book Club
            </button>
            <button
              onClick={() => onNavigate('orders')}
              className={`px-3 py-1.5 rounded-lg transition cursor-pointer flex items-center gap-1.5 ${
                currentView === 'orders'
                  ? 'text-amber-900 bg-amber-100/70 font-semibold'
                  : 'hover:text-stone-900 hover:bg-stone-100'
              }`}
            >
              <Package className="w-4 h-4 text-stone-500" />
              Tracking
            </button>
            <button
              onClick={() => onNavigate('apidocs')}
              className={`px-3 py-1.5 rounded-lg transition cursor-pointer flex items-center gap-1.5 ${
                currentView === 'apidocs'
                  ? 'text-amber-900 bg-amber-100/70 font-semibold'
                  : 'hover:text-stone-900 hover:bg-stone-100'
              }`}
              title="REST API Documentation for Mobile & Client Integration"
            >
              <Code2 className="w-4 h-4 text-stone-500" />
              REST API
            </button>

            {currentUser?.role === 'ADMIN' && (
              <button
                onClick={() => onNavigate('admin')}
                className={`px-3 py-1.5 rounded-lg transition cursor-pointer flex items-center gap-1.5 font-semibold ${
                  currentView === 'admin'
                    ? 'text-amber-900 bg-amber-200/80'
                    : 'text-amber-800 bg-amber-50 hover:bg-amber-100'
                }`}
              >
                <ShieldCheck className="w-4 h-4 text-amber-700" />
                Admin Suite
              </button>
            )}
          </nav>

          {/* Right Action Icons */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* AI Concierge Trigger */}
            <button
              onClick={onOpenAiModal}
              className="flex items-center gap-1.5 bg-gradient-to-r from-amber-700 to-amber-900 hover:from-amber-800 hover:to-amber-950 text-amber-50 text-xs font-semibold px-3 py-2 rounded-xl shadow-sm hover:shadow transition cursor-pointer"
              title="Personalized AI Book Concierge"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
              <span className="hidden sm:inline">AI Concierge</span>
            </button>

            {/* Wishlist Button */}
            <button
              onClick={onOpenWishlist}
              className="relative p-2 text-stone-600 hover:text-rose-700 hover:bg-rose-50 rounded-xl transition cursor-pointer"
              aria-label="Wishlist"
              title="Saved Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlistCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-rose-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center shadow-sm">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              className="relative p-2 text-stone-700 hover:text-amber-900 hover:bg-amber-50 rounded-xl transition cursor-pointer"
              aria-label="Shopping Cart"
              title="Shopping Cart"
            >
              <ShoppingCart className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-amber-800 text-white text-[10px] font-bold w-4.5 h-4.5 rounded-full flex items-center justify-center shadow-sm">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Spring Mail Simulated Inbox Bell */}
            <button
              onClick={onOpenEmailInbox}
              className="relative p-2 text-stone-600 hover:text-blue-700 hover:bg-blue-50 rounded-xl transition cursor-pointer"
              aria-label="Spring Mail Notifications"
              title="Spring Mail Dispatch Inbox"
            >
              <Mail className="w-5 h-5" />
              {unreadEmailCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-bounce shadow-sm">
                  {unreadEmailCount}
                </span>
              )}
            </button>

            {/* User Account / Profile Menu */}
            {currentUser ? (
              <div ref={profileRef} className="relative">
                <button
                  onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                  className="flex items-center gap-2 p-1.5 hover:bg-stone-100 rounded-xl transition cursor-pointer"
                >
                  <img
                    src={currentUser.avatar}
                    alt={currentUser.fullName}
                    className="w-7 h-7 rounded-full object-cover border border-amber-800/30"
                  />
                  <ChevronDown className="w-3.5 h-3.5 text-stone-500 hidden sm:inline" />
                </button>

                {profileDropdownOpen && (
                  <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-xl border border-stone-200 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150">
                    <div className="px-4 py-2 border-b border-stone-100">
                      <p className="text-xs font-bold text-stone-900">{currentUser.fullName}</p>
                      <p className="text-[11px] text-stone-500 truncate">{currentUser.email}</p>
                      <div className="mt-1 flex items-center justify-between">
                        <span className="inline-block text-[10px] font-semibold bg-amber-100 text-amber-900 px-2 py-0.5 rounded">
                          {currentUser.role === 'ADMIN' ? 'Administrator' : 'Verified Reader'}
                        </span>
                        <button
                          onClick={() => {
                            onToggleUserRole();
                            setProfileDropdownOpen(false);
                          }}
                          className="text-[10px] text-amber-800 hover:text-amber-950 font-medium underline cursor-pointer"
                        >
                          Switch to {currentUser.role === 'ADMIN' ? 'Customer' : 'Admin'}
                        </button>
                      </div>
                    </div>

                    <div className="py-1">
                      <button
                        onClick={() => {
                          onNavigate('orders');
                          setProfileDropdownOpen(false);
                        }}
                        className="w-full px-4 py-2 text-xs text-left text-stone-700 hover:bg-stone-50 flex items-center gap-2 cursor-pointer"
                      >
                        <Package className="w-4 h-4 text-stone-400" />
                        My Orders &amp; Tracking
                      </button>
                      <button
                        onClick={() => {
                          onNavigate('bookclub');
                          setProfileDropdownOpen(false);
                        }}
                        className="w-full px-4 py-2 text-xs text-left text-stone-700 hover:bg-stone-50 flex items-center gap-2 cursor-pointer"
                      >
                        <Layers className="w-4 h-4 text-stone-400" />
                        Reading Goals (2026 Challenge)
                      </button>
                      {currentUser.role === 'ADMIN' && (
                        <button
                          onClick={() => {
                            onNavigate('admin');
                            setProfileDropdownOpen(false);
                          }}
                          className="w-full px-4 py-2 text-xs text-left text-amber-900 font-semibold hover:bg-amber-50 flex items-center gap-2 cursor-pointer"
                        >
                          <ShieldCheck className="w-4 h-4 text-amber-700" />
                          Admin Management Dashboard
                        </button>
                      )}
                    </div>

                    <div className="border-t border-stone-100 pt-1">
                      <button
                        onClick={() => {
                          onLogout();
                          setProfileDropdownOpen(false);
                        }}
                        className="w-full px-4 py-2 text-xs text-left text-rose-600 hover:bg-rose-50 flex items-center gap-2 cursor-pointer"
                      >
                        <LogOut className="w-4 h-4" />
                        Sign Out
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                onClick={onOpenAuthModal}
                className="flex items-center gap-1 text-xs font-semibold text-stone-700 hover:text-amber-900 px-3 py-2 rounded-xl hover:bg-stone-100 transition cursor-pointer"
              >
                <UserIcon className="w-4 h-4" />
                <span>Sign In</span>
              </button>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-stone-700 hover:bg-stone-100 rounded-lg cursor-pointer"
              aria-label="Toggle navigation"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-stone-200 bg-stone-50 px-4 py-3 space-y-2">
          {/* Mobile search */}
          <form onSubmit={handleSearchSubmit} className="relative mb-3">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search books, authors..."
              className="w-full pl-9 pr-4 py-2 text-sm bg-white rounded-lg border border-stone-300 outline-none"
            />
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
          </form>

          <div className="grid grid-cols-2 gap-2 text-sm">
            <button
              onClick={() => {
                onNavigate('home');
                setMobileMenuOpen(false);
              }}
              className="px-3 py-2 text-left rounded-lg bg-white border border-stone-200 font-medium text-stone-800"
            >
              Home
            </button>
            <button
              onClick={() => {
                onNavigate('catalog');
                setMobileMenuOpen(false);
              }}
              className="px-3 py-2 text-left rounded-lg bg-white border border-stone-200 font-medium text-stone-800"
            >
              Catalog &amp; Filters
            </button>
            <button
              onClick={() => {
                onNavigate('authors');
                setMobileMenuOpen(false);
              }}
              className="px-3 py-2 text-left rounded-lg bg-white border border-stone-200 font-medium text-stone-800"
            >
              Authors Spotlight
            </button>
            <button
              onClick={() => {
                onNavigate('bookclub');
                setMobileMenuOpen(false);
              }}
              className="px-3 py-2 text-left rounded-lg bg-white border border-stone-200 font-medium text-stone-800"
            >
              Book Club &amp; Goals
            </button>
            <button
              onClick={() => {
                onNavigate('orders');
                setMobileMenuOpen(false);
              }}
              className="px-3 py-2 text-left rounded-lg bg-white border border-stone-200 font-medium text-stone-800"
            >
              Order Tracking
            </button>
            <button
              onClick={() => {
                onNavigate('apidocs');
                setMobileMenuOpen(false);
              }}
              className="px-3 py-2 text-left rounded-lg bg-white border border-stone-200 font-medium text-stone-800"
            >
              REST API Swagger
            </button>
          </div>

          {currentUser?.role === 'ADMIN' && (
            <button
              onClick={() => {
                onNavigate('admin');
                setMobileMenuOpen(false);
              }}
              className="w-full px-3 py-2 text-left rounded-lg bg-amber-100 border border-amber-300 font-semibold text-amber-950 flex items-center justify-between"
            >
              <span>Admin Management Dashboard</span>
              <ShieldCheck className="w-4 h-4" />
            </button>
          )}
        </div>
      )}
    </header>
  );
};
