import React, { useState, useEffect } from 'react';
import { PromoBanner } from './components/PromoBanner';
import { Navbar } from './components/Navbar';
import { HomeHero } from './components/HomeHero';
import { CatalogView } from './components/CatalogView';
import { OrderTrackingView } from './components/OrderTrackingView';
import { AuthorSpotlightView } from './components/AuthorSpotlightView';
import { BookClubView } from './components/BookClubView';
import { AiRecommendationsView } from './components/AiRecommendationsView';
import { WishlistView } from './components/WishlistView';
import { AdminDashboard } from './components/AdminDashboard';
import { BookDetailModal } from './components/BookDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { AuthModal } from './components/AuthModal';
import { SimulatedMailboxModal } from './components/SimulatedMailboxModal';
import { Footer } from './components/Footer';

import {
  Book,
  Author,
  BookClub,
  ReadingList,
  PromoCode,
  CartItem,
  User,
  BookCategory,
  BookFormat,
  Order
} from './types';

import {
  fetchBooks,
  fetchAuthors,
  fetchBookClubs,
  fetchReadingLists,
  fetchPromos,
  fetchCart,
  addToCart as apiAddToCart,
  updateCartItem as apiUpdateCartItem,
  removeFromCart as apiRemoveFromCart,
  fetchWishlist,
  toggleWishlist as apiToggleWishlist,
  getCurrentUser,
  logoutUser
} from './services/api';

import { CheckCircle2, Heart, ShoppingBag, Sparkles, X } from 'lucide-react';

export default function App() {
  // Navigation & View State
  const [activeView, setActiveView] = useState<
    'home' | 'catalog' | 'tracking' | 'authors' | 'clubs' | 'ai' | 'wishlist' | 'admin'
  >('home');
  const [selectedCatalogCategory, setSelectedCatalogCategory] = useState<BookCategory | 'ALL'>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [trackingOrderNumber, setTrackingOrderNumber] = useState<string>('');
  const [selectedAuthorId, setSelectedAuthorId] = useState<string | null>(null);

  // Core Data States
  const [books, setBooks] = useState<Book[]>([]);
  const [authors, setAuthors] = useState<Author[]>([]);
  const [bookClubs, setBookClubs] = useState<BookClub[]>([]);
  const [readingLists, setReadingLists] = useState<ReadingList[]>([]);
  const [promos, setPromos] = useState<PromoCode[]>([]);
  const [loadingInitial, setLoadingInitial] = useState(true);

  // User & Session State
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlistIds, setWishlistIds] = useState<string[]>([]);
  const [appliedPromo, setAppliedPromo] = useState<PromoCode | null>(null);
  const [userJoinedClubIds, setUserJoinedClubIds] = useState<string[]>(['bc-1']);

  // Modals & Drawers
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isMailboxOpen, setIsMailboxOpen] = useState(false);
  const [selectedBookForModal, setSelectedBookForModal] = useState<Book | null>(null);

  // Toast Notification State
  const [toastMessage, setToastMessage] = useState<{ title: string; desc?: string; type?: 'success' | 'info' } | null>(null);

  useEffect(() => {
    loadAllData();
  }, []);

  const loadAllData = async () => {
    setLoadingInitial(true);
    try {
      const [
        booksData,
        authorsData,
        clubsData,
        listsData,
        promosData,
        userData,
        cartData,
        wishlistData
      ] = await Promise.all([
        fetchBooks(),
        fetchAuthors(),
        fetchBookClubs(),
        fetchReadingLists(),
        fetchPromos(),
        getCurrentUser().catch(() => null),
        fetchCart('usr-customer-1').catch(() => []),
        fetchWishlist('usr-customer-1').catch(() => [])
      ]);

      setBooks(booksData);
      setAuthors(authorsData);
      setBookClubs(clubsData);
      setReadingLists(listsData);
      setPromos(promosData);
      if (userData) setCurrentUser(userData);
      setCartItems(cartData);
      setWishlistIds(wishlistData.map((b) => b.id));
    } catch (err) {
      console.error('Error loading initial bookstore data:', err);
    } finally {
      setLoadingInitial(false);
    }
  };

  const showToast = (title: string, desc?: string, type: 'success' | 'info' = 'success') => {
    setToastMessage({ title, desc, type });
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // Cart Operations
  const handleAddToCart = async (book: Book, format: BookFormat = 'Hardcover', quantity: number = 1) => {
    try {
      const updatedCart = await apiAddToCart(currentUser?.id || 'usr-customer-1', book, format, quantity);
      setCartItems(updatedCart);
      showToast('Added to Reading Bag', `"${book.title}" (${format}) has been added.`);
    } catch (err) {
      console.error('Cart add error:', err);
    }
  };

  const handleBuyNow = async (book: Book, format: BookFormat = 'Hardcover', quantity: number = 1) => {
    await handleAddToCart(book, format, quantity);
    setSelectedBookForModal(null);
    setIsCheckoutOpen(true);
  };

  const handleUpdateCartQuantity = async (itemId: string, newQty: number) => {
    const updated = await apiUpdateCartItem(currentUser?.id || 'usr-customer-1', itemId, newQty);
    setCartItems(updated);
  };

  const handleRemoveCartItem = async (itemId: string) => {
    const updated = await apiRemoveFromCart(currentUser?.id || 'usr-customer-1', itemId);
    setCartItems(updated);
  };

  // Wishlist Operations
  const handleToggleWishlist = async (bookId: string) => {
    try {
      const isCurrentlySaved = wishlistIds.includes(bookId);
      const res = await apiToggleWishlist(currentUser?.id || 'usr-customer-1', bookId);
      setWishlistIds(res.wishlistIds);
      const targetBook = books.find((b) => b.id === bookId);
      if (isCurrentlySaved) {
        showToast('Removed from Wishlist', targetBook ? `"${targetBook.title}" removed.` : undefined, 'info');
      } else {
        showToast('Saved to Wishlist', targetBook ? `"${targetBook.title}" saved for later.` : undefined);
      }
    } catch (err) {
      console.error('Wishlist error:', err);
    }
  };

  const handleMoveAllWishlistToCart = async () => {
    const wishlistBooks = books.filter((b) => wishlistIds.includes(b.id));
    for (const b of wishlistBooks) {
      await handleAddToCart(b, 'Hardcover', 1);
    }
    showToast('Moved to Reading Bag', `${wishlistBooks.length} items moved to your bag.`);
    setIsCartOpen(true);
  };

  // Navigation Handlers
  const handleNavigateCatalog = (category?: BookCategory | 'ALL') => {
    if (category) setSelectedCatalogCategory(category);
    setActiveView('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchSubmit = (query: string) => {
    setSearchQuery(query);
    setActiveView('catalog');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectAuthor = (authorId: string) => {
    setSelectedAuthorId(authorId);
    setActiveView('authors');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleTrackOrderFromAnywhere = (orderNumber: string) => {
    setTrackingOrderNumber(orderNumber);
    setActiveView('tracking');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJoinClub = (clubId: string) => {
    if (userJoinedClubIds.includes(clubId)) {
      setUserJoinedClubIds(userJoinedClubIds.filter((id) => id !== clubId));
      showToast('Left Book Club', 'You have unsubscribed from club meetings.', 'info');
    } else {
      setUserJoinedClubIds([...userJoinedClubIds, clubId]);
      showToast('Welcome to the Book Club!', 'You will receive monthly discussion alerts via Spring Mail.');
    }
  };

  const handleLogout = async () => {
    await logoutUser();
    setCurrentUser(null);
    showToast('Signed Out', 'You have been logged out of Spring Security session.', 'info');
    setActiveView('home');
  };

  const wishlistBooks = books.filter((b) => wishlistIds.includes(b.id));

  return (
    <div className="min-h-screen bg-stone-100/70 text-stone-900 flex flex-col font-sans selection:bg-amber-800 selection:text-white">
      {/* Top Notification Promo Banner */}
      <PromoBanner
        onApplyCode={(code) => {
          const match = promos.find((p) => p.code.toLowerCase() === code.toLowerCase());
          if (match) {
            setAppliedPromo(match);
            showToast('Promotion Applied', `Coupon ${code} applied to your bag.`);
          }
        }}
      />

      {/* Main Global Navigation */}
      <Navbar
        currentUser={currentUser}
        cartCount={cartItems.reduce((acc, it) => acc + it.quantity, 0)}
        wishlistCount={wishlistIds.length}
        activeView={activeView}
        onNavigate={(view) => {
          setActiveView(view);
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenMailbox={() => setIsMailboxOpen(true)}
        onSearch={handleSearchSubmit}
        onLogout={handleLogout}
      />

      {/* Main Body Content according to active view */}
      <main className="flex-1 pb-16">
        {loadingInitial ? (
          <div className="max-w-7xl mx-auto px-4 py-24 text-center space-y-3">
            <div className="w-12 h-12 border-4 border-amber-800 border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="font-serif text-lg font-bold text-stone-800">
              Initializing PageCraft Bookstore...
            </p>
            <p className="text-xs text-stone-500">
              Connecting to Spring Boot REST endpoints &amp; MySQL catalog structures.
            </p>
          </div>
        ) : (
          <>
            {/* VIEW 1: HOMEPAGE */}
            {activeView === 'home' && (
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <HomeHero
                  books={books}
                  onSelectBook={(book) => setSelectedBookForModal(book)}
                  onAddToCart={handleAddToCart}
                  onToggleWishlist={handleToggleWishlist}
                  wishlistIds={wishlistIds}
                  onNavigateCatalog={handleNavigateCatalog}
                  onNavigateAi={() => {
                    setActiveView('ai');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  onNavigateClubs={() => {
                    setActiveView('clubs');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                />
              </div>
            )}

            {/* VIEW 2: CATALOG / SEARCH */}
            {activeView === 'catalog' && (
              <CatalogView
                books={books}
                selectedCategory={selectedCatalogCategory}
                onSelectCategory={setSelectedCatalogCategory}
                searchQuery={searchQuery}
                onSearchChange={setSearchQuery}
                onSelectBook={(book) => setSelectedBookForModal(book)}
                onAddToCart={handleAddToCart}
                onToggleWishlist={handleToggleWishlist}
                wishlistIds={wishlistIds}
              />
            )}

            {/* VIEW 3: ORDER TRACKING */}
            {activeView === 'tracking' && (
              <OrderTrackingView
                initialOrderNumber={trackingOrderNumber}
                onSelectBookByTitle={(title) => {
                  const match = books.find((b) => b.title.toLowerCase() === title.toLowerCase());
                  if (match) setSelectedBookForModal(match);
                }}
              />
            )}

            {/* VIEW 4: AUTHOR SPOTLIGHT */}
            {activeView === 'authors' && (
              <AuthorSpotlightView
                authors={authors}
                books={books}
                selectedAuthorId={selectedAuthorId}
                onSelectBook={(book) => setSelectedBookForModal(book)}
                onAddToCart={handleAddToCart}
                onToggleWishlist={handleToggleWishlist}
                wishlistIds={wishlistIds}
              />
            )}

            {/* VIEW 5: BOOK CLUBS & READING LISTS */}
            {activeView === 'clubs' && (
              <BookClubView
                bookClubs={bookClubs}
                readingLists={readingLists}
                allBooks={books}
                onSelectBook={(book) => setSelectedBookForModal(book)}
                onJoinClub={handleJoinClub}
                userJoinedClubIds={userJoinedClubIds}
              />
            )}

            {/* VIEW 6: AI RECOMMENDATIONS */}
            {activeView === 'ai' && (
              <AiRecommendationsView
                allBooks={books}
                onSelectBook={(book) => setSelectedBookForModal(book)}
                onAddToCart={handleAddToCart}
                onToggleWishlist={handleToggleWishlist}
                wishlistIds={wishlistIds}
              />
            )}

            {/* VIEW 7: WISHLIST */}
            {activeView === 'wishlist' && (
              <WishlistView
                wishlistBooks={wishlistBooks}
                onSelectBook={(book) => setSelectedBookForModal(book)}
                onAddToCart={handleAddToCart}
                onRemoveWishlist={handleToggleWishlist}
                onMoveAllToCart={handleMoveAllWishlistToCart}
                onExploreCatalog={() => handleNavigateCatalog('ALL')}
              />
            )}

            {/* VIEW 8: ADMIN DASHBOARD */}
            {activeView === 'admin' && (
              <AdminDashboard
                books={books}
                onRefreshCatalog={loadAllData}
                promos={promos}
                onRefreshPromos={loadAllData}
              />
            )}
          </>
        )}
      </main>

      {/* Global Interactive Modals */}
      {/* 1. Book Detail Modal */}
      <BookDetailModal
        book={selectedBookForModal}
        onClose={() => setSelectedBookForModal(null)}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
        onToggleWishlist={handleToggleWishlist}
        isWishlisted={Boolean(selectedBookForModal && wishlistIds.includes(selectedBookForModal.id))}
        onSelectAuthor={handleSelectAuthor}
        currentUser={currentUser}
        onSelectRelatedBook={(relBook) => setSelectedBookForModal(relBook)}
        allBooks={books}
      />

      {/* 2. Shopping Bag Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
        appliedPromo={appliedPromo}
        onApplyPromo={setAppliedPromo}
        onExploreCatalog={() => handleNavigateCatalog('ALL')}
      />

      {/* 3. Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        appliedPromo={appliedPromo}
        currentUser={currentUser}
        onOrderCompleted={(newOrder) => {
          setCartItems([]);
          setAppliedPromo(null);
          showToast(
            'Order Confirmed!',
            `Order #${newOrder.orderNumber} placed. Spring Mail confirmation sent.`
          );
        }}
      />

      {/* 4. Spring Security Auth Modal */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        onAuthSuccess={(user) => {
          setCurrentUser(user);
          showToast('Welcome!', `Logged in as ${user.fullName} (${user.role}).`);
          if (user.role === 'ADMIN') {
            setActiveView('admin');
          }
        }}
      />

      {/* 5. Simulated Spring Mailbox Modal */}
      <SimulatedMailboxModal
        isOpen={isMailboxOpen}
        onClose={() => setIsMailboxOpen(false)}
        userEmail={currentUser?.email}
        onTrackOrder={handleTrackOrderFromAnywhere}
      />

      {/* Toast Notification Container */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-bottom-5 duration-300">
          <div className="bg-stone-900 text-white px-4 py-3 rounded-2xl shadow-2xl border border-stone-700 flex items-center gap-3 max-w-sm">
            <div className="w-8 h-8 rounded-full bg-amber-800 text-white flex items-center justify-center flex-shrink-0">
              <CheckCircle2 className="w-4 h-4 text-amber-300" />
            </div>
            <div className="min-w-0 flex-1">
              <h4 className="text-xs font-bold text-white truncate">{toastMessage.title}</h4>
              {toastMessage.desc && (
                <p className="text-[11px] text-stone-300 truncate">{toastMessage.desc}</p>
              )}
            </div>
            <button
              onClick={() => setToastMessage(null)}
              className="text-stone-400 hover:text-white p-1 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Global Footer */}
      <Footer
        onNavigateCatalog={handleNavigateCatalog}
        onNavigateTracking={() => {
          setActiveView('tracking');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onNavigateAuthors={() => {
          setActiveView('authors');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onNavigateClubs={() => {
          setActiveView('clubs');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onNavigateAdmin={() => {
          setActiveView('admin');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onNavigateAi={() => {
          setActiveView('ai');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />
    </div>
  );
}
