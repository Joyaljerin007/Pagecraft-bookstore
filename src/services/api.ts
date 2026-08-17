import {
  Author,
  Book,
  BookCategory,
  BookClub,
  CartItem,
  EmailNotification,
  Order,
  PromoCode,
  ReadingList,
  Review,
  User,
  BookFormat
} from '../types';

export const API_BASE = '/api/v1';

// Local storage keys for client session fallback
const CART_STORAGE_KEY = 'pagecraft_cart_items';
const WISHLIST_STORAGE_KEY = 'pagecraft_wishlist_ids';
const USER_STORAGE_KEY = 'pagecraft_user_session';

// Books
export async function fetchBooks(params?: {
  category?: string;
  search?: string;
  author?: string;
  minPrice?: number;
  maxPrice?: number;
  rating?: number;
  inStockOnly?: boolean;
  sort?: string;
  isBestseller?: boolean;
  isNewArrival?: boolean;
}): Promise<Book[]> {
  const searchParams = new URLSearchParams();
  if (params?.category && params.category !== 'ALL' && params.category !== 'All') searchParams.set('category', params.category);
  if (params?.search) searchParams.set('search', params.search);
  if (params?.author) searchParams.set('author', params.author);
  if (params?.minPrice !== undefined) searchParams.set('minPrice', String(params.minPrice));
  if (params?.maxPrice !== undefined) searchParams.set('maxPrice', String(params.maxPrice));
  if (params?.rating !== undefined) searchParams.set('rating', String(params.rating));
  if (params?.inStockOnly) searchParams.set('inStockOnly', 'true');
  if (params?.sort) searchParams.set('sort', params.sort);
  if (params?.isBestseller) searchParams.set('isBestseller', 'true');
  if (params?.isNewArrival) searchParams.set('isNewArrival', 'true');

  const res = await fetch(`${API_BASE}/books?${searchParams.toString()}`);
  if (!res.ok) throw new Error('Failed to fetch books');
  const data = await res.json();
  return Array.isArray(data) ? data : data.books || [];
}

export async function fetchBookById(id: string): Promise<Book> {
  const res = await fetch(`${API_BASE}/books/${id}`);
  if (!res.ok) throw new Error('Failed to fetch book');
  return res.json();
}

export async function createBook(bookData: Partial<Book>): Promise<Book> {
  const res = await fetch(`${API_BASE}/books`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(bookData)
  });
  if (!res.ok) throw new Error('Failed to create book');
  return res.json();
}

export async function updateBook(id: string, bookData: Partial<Book>): Promise<Book> {
  const res = await fetch(`${API_BASE}/books/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(bookData)
  });
  if (!res.ok) throw new Error('Failed to update book');
  return res.json();
}

export async function deleteBook(id: string): Promise<{ success: boolean }> {
  const res = await fetch(`${API_BASE}/books/${id}`, {
    method: 'DELETE'
  });
  if (!res.ok) throw new Error('Failed to delete book');
  return res.json();
}

export async function updateStock(id: string, newStock: number): Promise<Book> {
  const res = await fetch(`${API_BASE}/books/${id}/stock`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ newStock })
  });
  if (!res.ok) throw new Error('Failed to update stock');
  return res.json();
}

// Authors
export async function fetchAuthors(): Promise<Author[]> {
  const res = await fetch(`${API_BASE}/authors`);
  if (!res.ok) throw new Error('Failed to fetch authors');
  return res.json();
}

export async function fetchAuthorById(id: string): Promise<Author & { books: Book[] }> {
  const res = await fetch(`${API_BASE}/authors/${id}`);
  if (!res.ok) throw new Error('Failed to fetch author details');
  return res.json();
}

// Reviews
export async function fetchReviews(bookId: string): Promise<Review[]> {
  const res = await fetch(`${API_BASE}/reviews/${bookId}`);
  if (!res.ok) throw new Error('Failed to fetch reviews');
  return res.json();
}

export async function submitReview(
  bookId: string,
  reviewData: {
    userId?: string;
    userName: string;
    rating: number;
    title: string;
    comment: string;
  }
): Promise<Review> {
  const res = await fetch(`${API_BASE}/reviews/${bookId}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(reviewData)
  });
  if (!res.ok) throw new Error('Failed to submit review');
  return res.json();
}

// Orders
export async function createOrder(orderPayload: any): Promise<Order> {
  const res = await fetch(`${API_BASE}/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(orderPayload)
  });
  if (!res.ok) throw new Error('Failed to place order');
  return res.json();
}

export async function fetchOrders(userId?: string, role?: string): Promise<Order[]> {
  const searchParams = new URLSearchParams();
  if (userId) searchParams.set('userId', userId);
  if (role) searchParams.set('role', role);

  const res = await fetch(`${API_BASE}/orders?${searchParams.toString()}`);
  if (!res.ok) throw new Error('Failed to fetch orders');
  return res.json();
}

export async function fetchOrderById(id: string): Promise<Order> {
  const res = await fetch(`${API_BASE}/orders/${id}`);
  if (!res.ok) throw new Error('Failed to fetch order');
  return res.json();
}

export async function updateOrderStatus(
  orderId: string,
  status: string,
  description?: string
): Promise<Order> {
  const res = await fetch(`${API_BASE}/orders/${orderId}/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status, description })
  });
  if (!res.ok) throw new Error('Failed to update order status');
  return res.json();
}

// Promos
export async function fetchPromos(): Promise<PromoCode[]> {
  const res = await fetch(`${API_BASE}/promos`);
  if (!res.ok) return [];
  return res.json();
}

export async function validatePromoCode(
  code: string
): Promise<{ valid: boolean; promo?: PromoCode; message?: string }> {
  try {
    const res = await fetch(`${API_BASE}/promos/validate/${encodeURIComponent(code)}`);
    return await res.json();
  } catch {
    return { valid: false, message: 'Invalid or expired promo code.' };
  }
}

// Emails (Spring Mail Simulator)
export async function fetchEmails(email?: string): Promise<EmailNotification[]> {
  const res = await fetch(`${API_BASE}/emails`);
  if (!res.ok) return [];
  const list = await res.json();
  if (email) {
    return list.filter((m: any) => m.recipientEmail?.toLowerCase() === email.toLowerCase() || m.to?.toLowerCase() === email.toLowerCase());
  }
  return list;
}

export async function markEmailRead(id: string): Promise<void> {
  await fetch(`${API_BASE}/emails/${id}/read`, { method: 'PATCH' });
}

// Book Clubs & Community
export async function fetchBookClubs(): Promise<BookClub[]> {
  const res = await fetch(`${API_BASE}/bookclub`);
  if (!res.ok) throw new Error('Failed to fetch book club');
  const club = await res.json();
  return Array.isArray(club) ? club : [club];
}

export async function postBookClubDiscussion(content: string, authorName: string): Promise<any> {
  const res = await fetch(`${API_BASE}/bookclub/discuss`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ content, authorName })
  });
  return res.json();
}

export async function fetchReadingLists(): Promise<ReadingList[]> {
  const res = await fetch(`${API_BASE}/reading-lists`);
  if (!res.ok) return [];
  return res.json();
}

// AI Services
export async function getAiRecommendations(params: {
  currentMood?: string;
  targetGenre?: string;
  favoriteBooks?: string;
  userPreferences?: string;
}): Promise<any> {
  const res = await fetch(`${API_BASE}/recommendations/ai`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params)
  });
  if (!res.ok) throw new Error('AI recommendation failed');
  return res.json();
}

export async function generateAiBlurb(params: {
  title: string;
  author: string;
  category: string;
  keyThemes?: string;
}): Promise<any> {
  const res = await fetch(`${API_BASE}/ai/generate-blurb`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(params)
  });
  if (!res.ok) throw new Error('AI blurb generation failed');
  return res.json();
}

export async function fetchApiDocs(): Promise<any> {
  const res = await fetch(`${API_BASE}/docs`);
  if (!res.ok) throw new Error('Failed to fetch docs');
  return res.json();
}

// Auth Services
export async function loginUser(payload: { email: string; password?: string }): Promise<{ user: User; token: string }> {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) throw new Error('Login failed');
  const data = await res.json();
  localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(data.user));
  return data;
}

export async function registerUser(payload: {
  fullName: string;
  email: string;
  password?: string;
  role?: string;
}): Promise<{ user: User; token: string }> {
  const res = await fetch(`${API_BASE}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });
  if (!res.ok) {
    const err = await res.json();
    throw new Error(err.error || 'Registration failed');
  }
  const data = await res.json();
  localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(data.user));
  return data;
}

export async function getCurrentUser(): Promise<User | null> {
  const stored = localStorage.getItem(USER_STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {
      // Fallback
    }
  }
  // Default Customer Session
  return {
    id: 'usr-customer-1',
    fullName: 'Sophia Bennett',
    email: 'sophia.reader@pagecraft.com',
    role: 'CUSTOMER',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80',
    memberSince: 'March 2024',
    savedWishlistIds: ['book-1', 'book-4']
  };
}

export async function logoutUser(): Promise<void> {
  localStorage.removeItem(USER_STORAGE_KEY);
}

// Cart Management (Frontend + LocalStorage synchronization)
export async function fetchCart(userId: string): Promise<CartItem[]> {
  const stored = localStorage.getItem(CART_STORAGE_KEY);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch {}
  }
  return [];
}

export async function addToCart(
  userId: string,
  book: Book,
  format: BookFormat = 'Hardcover',
  quantity: number = 1
): Promise<CartItem[]> {
  const current = await fetchCart(userId);
  const existingIdx = current.findIndex(
    (item) => item.bookId === book.id && item.format === format
  );

  let updated: CartItem[];
  if (existingIdx > -1) {
    updated = [...current];
    updated[existingIdx].quantity += quantity;
  } else {
    const newItem: CartItem = {
      id: `cart-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      bookId: book.id,
      book,
      quantity,
      format
    };
    updated = [...current, newItem];
  }

  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(updated));
  return updated;
}

export async function updateCartItem(
  userId: string,
  itemId: string,
  quantity: number
): Promise<CartItem[]> {
  const current = await fetchCart(userId);
  let updated: CartItem[];
  if (quantity <= 0) {
    updated = current.filter((it) => it.id !== itemId);
  } else {
    updated = current.map((it) => (it.id === itemId ? { ...it, quantity } : it));
  }
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(updated));
  return updated;
}

export async function removeFromCart(userId: string, itemId: string): Promise<CartItem[]> {
  return updateCartItem(userId, itemId, 0);
}

// Wishlist Management
export async function fetchWishlist(userId: string): Promise<Book[]> {
  const stored = localStorage.getItem(WISHLIST_STORAGE_KEY);
  let ids: string[] = ['book-1', 'book-4'];
  if (stored) {
    try {
      ids = JSON.parse(stored);
    } catch {}
  }
  // Return book shells or ids
  return ids.map((id) => ({ id } as Book));
}

export async function toggleWishlist(
  userId: string,
  bookId: string
): Promise<{ wishlistIds: string[] }> {
  const stored = localStorage.getItem(WISHLIST_STORAGE_KEY);
  let ids: string[] = ['book-1', 'book-4'];
  if (stored) {
    try {
      ids = JSON.parse(stored);
    } catch {}
  }

  if (ids.includes(bookId)) {
    ids = ids.filter((id) => id !== bookId);
  } else {
    ids.push(bookId);
  }

  localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(ids));
  return { wishlistIds: ids };
}
