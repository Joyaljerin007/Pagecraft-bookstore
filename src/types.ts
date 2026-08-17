export type BookCategory =
  | 'Fiction'
  | 'Non-Fiction'
  | 'Science Fiction & Fantasy'
  | 'Mystery & Thriller'
  | 'Biography & Memoir'
  | 'Technology & Coding'
  | 'Self-Help & Mindset'
  | 'History & Philosophy';

export type BookFormat = 'Hardcover' | 'Paperback' | 'E-Book' | 'Audiobook';
export type UserRole = 'CUSTOMER' | 'ADMIN';

export interface Review {
  id: string;
  bookId: string;
  userId: string;
  userName: string;
  userAvatar: string;
  rating: number;
  title: string;
  comment: string;
  date: string;
  verifiedPurchase: boolean;
  helpfulVotes: number;
}

export interface Book {
  id: string;
  title: string;
  subtitle?: string;
  author: string;
  authorId: string;
  isbn: string;
  category: BookCategory;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCount: number;
  stock: number;
  coverImage: string;
  description: string;
  publishYear: number;
  pages: number;
  publisher: string;
  language: string;
  isBestseller?: boolean;
  isNewArrival?: boolean;
  tags: string[];
  formats: BookFormat[];
  featuredQuote?: string;
}

export interface Author {
  id: string;
  name: string;
  avatar: string;
  bio: string;
  bornYear?: number;
  birthPlace?: string;
  nationality: string;
  booksCount: number;
  genres: string[];
  followersCount: number;
  awards?: string[];
  featuredQuote?: string;
}

export interface CartItem {
  id: string;
  bookId: string;
  book: Book;
  quantity: number;
  format: BookFormat;
}

export type OrderStatus =
  | 'ORDER_PLACED'
  | 'PROCESSING'
  | 'DISPATCHED'
  | 'OUT_FOR_DELIVERY'
  | 'DELIVERED'
  | 'CANCELLED';

export interface OrderStatusHistoryItem {
  status: OrderStatus;
  timestamp: string;
  title: string;
  description: string;
  location?: string;
}

export interface Order {
  id: string;
  orderNumber: string;
  userId: string;
  customerName: string;
  customerEmail: string;
  date: string;
  items: CartItem[];
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  promoCode?: string;
  status: OrderStatus;
  trackingNumber: string;
  carrier: string;
  shippingAddress: {
    street: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
  };
  paymentMethod: {
    type: 'CREDIT_CARD' | 'PAYPAL' | 'APPLE_PAY';
    lastFour?: string;
    cardBrand?: string;
  };
  estimatedDelivery: string;
  statusHistory: OrderStatusHistoryItem[];
}

export interface PromoCode {
  code: string;
  discountPercent?: number;
  discountFixed?: number;
  minSpend: number;
  description: string;
  active: boolean;
  usageCount: number;
}

export interface User {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  avatar: string;
  memberSince?: string;
  readingGoal?: {
    target: number;
    completed: number;
    currentBookTitle?: string;
  };
  savedWishlistIds?: string[];
}

export interface BookClubDiscussion {
  id: string;
  authorName?: string;
  authorAvatar?: string;
  userName?: string;
  userAvatar?: string;
  topic?: string;
  comment?: string;
  content?: string;
  timestamp?: string;
  date?: string;
  likes: number;
}

export interface BookClub {
  id: string;
  name?: string;
  title?: string;
  tagline?: string;
  genre?: string;
  description?: string;
  currentBook?: Book;
  meetingDate?: string;
  nextMeetingDate?: string;
  hostName?: string;
  membersCount?: number;
  memberCount?: number;
  discussions: BookClubDiscussion[];
}

export interface ReadingListItem {
  bookId: string;
  book?: Book;
  addedAt: string;
  status: 'WANT_TO_READ' | 'CURRENTLY_READING' | 'COMPLETED';
}

export interface ReadingList {
  id: string;
  userId?: string;
  title: string;
  description: string;
  coverImage?: string;
  curator?: string;
  likes?: number;
  isPublic?: boolean;
  bookIds?: string[];
  items?: ReadingListItem[];
}

export interface EmailNotification {
  id: string;
  recipientEmail?: string;
  recipientName?: string;
  to?: string;
  subject: string;
  type:
    | 'ORDER_CONFIRMATION'
    | 'SHIPPING_UPDATE'
    | 'STATUS_UPDATE'
    | 'DELIVERY_CONFIRMATION'
    | 'PROMO_WELCOME'
    | 'PROMO'
    | 'CLUB_REMINDER'
    | 'GENERAL';
  sentAt: string;
  read?: boolean;
  orderNumber?: string;
  htmlContent?: string;
  body?: string;
}
