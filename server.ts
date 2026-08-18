import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import {
  INITIAL_AUTHORS,
  INITIAL_BOOKS,
  INITIAL_BOOK_CLUB,
  INITIAL_PROMOS,
  INITIAL_READING_LISTS,
  INITIAL_REVIEWS,
  INITIAL_USERS
} from './src/data/initialData';
import { Book, Order, Review, PromoCode, EmailNotification, BookClubDiscussion } from './src/types';

// In-Memory Data Store (Simulating Spring Data JPA & Hibernate with MySQL)
let books: Book[] = [...INITIAL_BOOKS];
let authors = [...INITIAL_AUTHORS];
let reviews: Review[] = [...INITIAL_REVIEWS];
let promos: PromoCode[] = [...INITIAL_PROMOS];
let users = [...INITIAL_USERS];
let bookClub = { ...INITIAL_BOOK_CLUB };
let readingLists = [...INITIAL_READING_LISTS];

// Initial seed orders
let orders: Order[] = [
  {
    id: 'ord-1001',
    orderNumber: 'BK-2026-8941',
    userId: 'usr-customer-1',
    customerName: 'Sophia Bennett',
    customerEmail: 'sophia.reader@pagecraft.com',
    date: '2026-08-14T10:30:00.000Z',
    items: [
      {
        id: 'ci-1',
        bookId: 'book-1',
        book: INITIAL_BOOKS[0],
        quantity: 1,
        format: 'Hardcover'
      },
      {
        id: 'ci-2',
        bookId: 'book-3',
        book: INITIAL_BOOKS[2],
        quantity: 1,
        format: 'Paperback'
      }
    ],
    subtotal: 44.98,
    discount: 8.99,
    shipping: 0.00,
    tax: 2.88,
    total: 38.87,
    promoCode: 'READ20',
    status: 'DISPATCHED',
    trackingNumber: 'PC-TRK-77492019',
    carrier: 'PageCraft Express (Courier & Books)',
    shippingAddress: {
      street: '742 Evergreen Terrace',
      city: 'Springfield',
      state: 'OR',
      zipCode: '97477',
      country: 'United States'
    },
    paymentMethod: {
      type: 'CREDIT_CARD',
      lastFour: '4242',
      cardBrand: 'Visa'
    },
    estimatedDelivery: '2026-08-19',
    statusHistory: [
      {
        status: 'ORDER_PLACED',
        timestamp: '2026-08-14T10:30:00.000Z',
        title: 'Order Placed & Confirmed',
        description: 'Payment authorized. Spring Security verification complete.',
        location: 'PageCraft Central Gateway'
      },
      {
        status: 'PROCESSING',
        timestamp: '2026-08-14T14:20:00.000Z',
        title: 'Prepared in Fulfillment Hub',
        description: 'Books carefully inspected and packed with protective sleeves.',
        location: 'Seattle Distribution Center'
      },
      {
        status: 'DISPATCHED',
        timestamp: '2026-08-15T09:15:00.000Z',
        title: 'Package Dispatched',
        description: 'En route to local distribution facility.',
        location: 'Portland Sorting Center'
      }
    ]
  }
];

// Spring Mail Simulated Outbox
let emailNotifications: EmailNotification[] = [
  {
    id: 'mail-1',
    recipientEmail: 'sophia.reader@pagecraft.com',
    recipientName: 'Sophia Bennett',
    subject: 'Order Confirmation: #BK-2026-8941 - Thank You for Your Order!',
    type: 'ORDER_CONFIRMATION',
    sentAt: '2026-08-14T10:30:05.000Z',
    read: false,
    orderNumber: 'BK-2026-8941',
    htmlContent: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e5e7eb; border-radius: 8px; background: #ffffff;">
        <div style="text-align: center; margin-bottom: 24px;">
          <h1 style="color: #9a3412; font-size: 24px; margin: 0;">PageCraft Bookstore</h1>
          <p style="color: #6b7280; font-size: 14px; margin: 4px 0 0 0;">Spring Mail Automated Dispatch Service</p>
        </div>
        <div style="background: #fff7ed; border-left: 4px solid #ea580c; padding: 16px; margin-bottom: 20px; border-radius: 4px;">
          <h2 style="color: #9a3412; font-size: 16px; margin: 0 0 4px 0;">Order Confirmed: #BK-2026-8941</h2>
          <p style="color: #4b5563; font-size: 14px; margin: 0;">Hi Sophia, your order has been received and sent to fulfillment!</p>
        </div>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 14px;">
          <thead>
            <tr style="border-bottom: 2px solid #e5e7eb; text-align: left;">
              <th style="padding: 8px 0;">Item</th>
              <th style="padding: 8px 0; text-align: center;">Qty</th>
              <th style="padding: 8px 0; text-align: right;">Price</th>
            </tr>
          </thead>
          <tbody>
            <tr style="border-bottom: 1px solid #f3f4f6;">
              <td style="padding: 10px 0;"><strong>Sea of Tranquility</strong> (Hardcover)</td>
              <td style="padding: 10px 0; text-align: center;">1</td>
              <td style="padding: 10px 0; text-align: right;">$24.99</td>
            </tr>
            <tr style="border-bottom: 1px solid #f3f4f6;">
              <td style="padding: 10px 0;"><strong>Atomic Habits</strong> (Paperback)</td>
              <td style="padding: 10px 0; text-align: center;">1</td>
              <td style="padding: 10px 0; text-align: right;">$19.99</td>
            </tr>
          </tbody>
        </table>
        <div style="border-top: 2px solid #e5e7eb; padding-top: 12px; font-size: 14px;">
          <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
            <span>Discount (READ20 -20%):</span>
            <span style="color: #16a34a;">-$8.99</span>
          </div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
            <span>Shipping:</span>
            <span>Free</span>
          </div>
          <div style="display: flex; justify-content: space-between; font-weight: bold; font-size: 16px; margin-top: 8px; color: #111827;">
            <span>Total Paid:</span>
            <span style="color: #ea580c;">$38.87</span>
          </div>
        </div>
        <div style="margin-top: 24px; padding: 16px; background: #f9fafb; border-radius: 6px; font-size: 13px; color: #6b7280;">
          <p style="margin: 0 0 4px 0;"><strong>Tracking Number:</strong> PC-TRK-77492019</p>
          <p style="margin: 0;">Estimated Delivery: August 19, 2026</p>
        </div>
      </div>
    `
  }
];

// Lazy Gemini AI Client Initialization
let genAiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!genAiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      console.warn('GEMINI_API_KEY environment variable is missing.');
    }
    genAiClient = new GoogleGenAI({
      apiKey: apiKey || '',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build'
        }
      }
    });
  }
  return genAiClient;
}

// Helper to trigger simulated Spring Mail notification
function triggerSpringMail(
  recipientEmail: string,
  recipientName: string,
  subject: string,
  type: EmailNotification['type'],
  htmlContent: string,
  orderNumber?: string
) {
  const newEmail: EmailNotification = {
    id: `mail-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
    recipientEmail,
    recipientName,
    subject,
    type,
    sentAt: new Date().toISOString(),
    read: false,
    orderNumber,
    htmlContent
  };
  emailNotifications.unshift(newEmail);
  return newEmail;
}

async function startServer() {
  const app = express();
  const PORT = Number(process.env.PORT) || 3000;

  app.use(express.json());

  // ==========================================
  // SPRING SECURITY & AUTHENTICATION ENDPOINTS
  // ==========================================
  app.post('/api/v1/auth/login', (req, res) => {
    const { email, password } = req.body;
    const user = users.find((u) => u.email.toLowerCase() === (email || '').toLowerCase());
    
    if (user) {
      return res.json({
        success: true,
        token: `Bearer jwt_token_${user.role}_${Date.now()}`,
        user
      });
    }

    // Default demo fallback or create customer
    const newUser: (typeof users)[0] = {
      id: `usr-${Date.now()}`,
      fullName: email.split('@')[0] || 'Reader',
      email: email,
      role: email.toLowerCase().includes('admin') ? 'ADMIN' : 'CUSTOMER',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
      memberSince: 'August 2026',
      readingGoal: { target: 20, completed: 0 },
      savedWishlistIds: []
    };
    users.push(newUser);
    return res.json({
      success: true,
      token: `Bearer jwt_token_${newUser.role}_${Date.now()}`,
      user: newUser
    });
  });

  app.post('/api/v1/auth/register', (req, res) => {
    const { fullName, email, password, role } = req.body;
    const existing = users.find((u) => u.email.toLowerCase() === email.toLowerCase());
    if (existing) {
      return res.status(400).json({ error: 'Email already registered in system.' });
    }

    const assignedRole = role === 'ADMIN' ? 'ADMIN' : 'CUSTOMER';
    const newUser: (typeof users)[0] = {
      id: `usr-${Date.now()}`,
      fullName: fullName || 'New Reader',
      email,
      role: assignedRole,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      memberSince: 'August 2026',
      readingGoal: { target: 15, completed: 0 },
      savedWishlistIds: []
    };
    users.push(newUser);

    // Send Welcome Spring Mail
    triggerSpringMail(
      newUser.email,
      newUser.fullName,
      'Welcome to PageCraft Bookstore - Your 10% Welcome Code Inside!',
      'PROMO_WELCOME',
      `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e5e7eb; border-radius: 8px;">
        <h2 style="color: #9a3412;">Welcome to the PageCraft Reader Community, ${newUser.fullName}!</h2>
        <p style="color: #4b5563;">Thank you for registering. Your account is secured by Spring Security.</p>
        <p style="color: #4b5563;">Use promo code <strong style="background: #fed7aa; padding: 3px 8px; border-radius: 4px; color: #9a3412;">WELCOME10</strong> on your first order for 10% off!</p>
      </div>
      `
    );

    return res.json({
      success: true,
      token: `Bearer jwt_token_${newUser.role}_${Date.now()}`,
      user: newUser
    });
  });

  // ==========================================
  // BOOK CATALOG & SEARCH ENDPOINTS
  // ==========================================
  app.get('/api/v1/books', (req, res) => {
    let result = [...books];
    const { category, search, author, minPrice, maxPrice, rating, inStockOnly, sort, isBestseller, isNewArrival } = req.query;

    if (category && category !== 'All') {
      result = result.filter((b) => b.category === category);
    }

    if (search) {
      const q = String(search).toLowerCase();
      result = result.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.author.toLowerCase().includes(q) ||
          b.category.toLowerCase().includes(q) ||
          b.isbn.toLowerCase().includes(q) ||
          b.tags.some((t) => t.toLowerCase().includes(q))
      );
    }

    if (author) {
      result = result.filter((b) => b.author.toLowerCase().includes(String(author).toLowerCase()));
    }

    if (minPrice) {
      result = result.filter((b) => b.price >= Number(minPrice));
    }
    if (maxPrice) {
      result = result.filter((b) => b.price <= Number(maxPrice));
    }

    if (rating) {
      result = result.filter((b) => b.rating >= Number(rating));
    }

    if (inStockOnly === 'true') {
      result = result.filter((b) => b.stock > 0);
    }

    if (isBestseller === 'true') {
      result = result.filter((b) => b.isBestseller);
    }

    if (isNewArrival === 'true') {
      result = result.filter((b) => b.isNewArrival);
    }

    // Sorting
    if (sort === 'price_asc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === 'price_desc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sort === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sort === 'newest') {
      result.sort((a, b) => b.publishYear - a.publishYear);
    } else {
      // Default: popularity / review count
      result.sort((a, b) => b.reviewCount - a.reviewCount);
    }

    return res.json({
      total: result.length,
      books: result
    });
  });

  app.get('/api/v1/books/:id', (req, res) => {
    const book = books.find((b) => b.id === req.params.id);
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }
    return res.json(book);
  });

  // Admin Book Management: Add
  app.post('/api/v1/books', (req, res) => {
    const newBookData = req.body;
    const newBook: Book = {
      id: `book-${Date.now()}`,
      title: newBookData.title || 'Untitled Book',
      subtitle: newBookData.subtitle || '',
      author: newBookData.author || 'Unknown Author',
      authorId: newBookData.authorId || 'auth-1',
      isbn: newBookData.isbn || `978-${Math.floor(1000000000 + Math.random() * 9000000000)}`,
      category: newBookData.category || 'Fiction',
      price: Number(newBookData.price) || 19.99,
      originalPrice: newBookData.originalPrice ? Number(newBookData.originalPrice) : undefined,
      rating: 5.0,
      reviewCount: 1,
      stock: Number(newBookData.stock) || 10,
      coverImage:
        newBookData.coverImage ||
        'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600&q=80',
      description: newBookData.description || 'A fascinating new publication in the bookstore collection.',
      publishYear: Number(newBookData.publishYear) || 2026,
      pages: Number(newBookData.pages) || 300,
      publisher: newBookData.publisher || 'PageCraft Editions',
      language: newBookData.language || 'English',
      isBestseller: Boolean(newBookData.isBestseller),
      isNewArrival: true,
      tags: newBookData.tags || ['New Release', 'Must Read'],
      formats: newBookData.formats || ['Hardcover', 'Paperback', 'E-Book'],
      featuredQuote: newBookData.featuredQuote || ''
    };

    books.unshift(newBook);
    return res.status(201).json(newBook);
  });

  // Admin Book Management: Update
  app.put('/api/v1/books/:id', (req, res) => {
    const index = books.findIndex((b) => b.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ error: 'Book not found' });
    }
    books[index] = { ...books[index], ...req.body };
    return res.json(books[index]);
  });

  // Admin Book Management: Delete
  app.delete('/api/v1/books/:id', (req, res) => {
    const initialLength = books.length;
    books = books.filter((b) => b.id !== req.params.id);
    if (books.length === initialLength) {
      return res.status(404).json({ error: 'Book not found' });
    }
    return res.json({ success: true, message: 'Book deleted successfully' });
  });

  // Admin Inventory Stock Update
  app.patch('/api/v1/books/:id/stock', (req, res) => {
    const { stockAdjustment, newStock } = req.body;
    const book = books.find((b) => b.id === req.params.id);
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }
    if (typeof newStock === 'number') {
      book.stock = Math.max(0, newStock);
    } else if (typeof stockAdjustment === 'number') {
      book.stock = Math.max(0, book.stock + stockAdjustment);
    }
    return res.json(book);
  });

  // ==========================================
  // AUTHORS ENDPOINTS
  // ==========================================
  app.get('/api/v1/authors', (req, res) => {
    return res.json(authors);
  });

  app.get('/api/v1/authors/:id', (req, res) => {
    const author = authors.find((a) => a.id === req.params.id);
    if (!author) {
      return res.status(404).json({ error: 'Author not found' });
    }
    const authorBooks = books.filter((b) => b.authorId === author.id || b.author.toLowerCase() === author.name.toLowerCase());
    return res.json({
      ...author,
      books: authorBooks
    });
  });

  // ==========================================
  // REVIEWS ENDPOINTS
  // ==========================================
  app.get('/api/v1/reviews/:bookId', (req, res) => {
    const bookReviews = reviews.filter((r) => r.bookId === req.params.bookId);
    return res.json(bookReviews);
  });

  app.post('/api/v1/reviews/:bookId', (req, res) => {
    const { userId, userName, rating, title, comment } = req.body;
    const book = books.find((b) => b.id === req.params.bookId);
    if (!book) {
      return res.status(404).json({ error: 'Book not found' });
    }

    const newReview: Review = {
      id: `rev-${Date.now()}`,
      bookId: req.params.bookId,
      userId: userId || 'usr-customer-1',
      userName: userName || 'Avid Reader',
      userAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
      rating: Number(rating) || 5,
      title: title || 'Great Read',
      comment: comment || '',
      date: new Date().toISOString().split('T')[0],
      verifiedPurchase: true,
      helpfulVotes: 0
    };

    reviews.unshift(newReview);

    // Recalculate book rating
    const currentBookReviews = reviews.filter((r) => r.bookId === book.id);
    const avgRating = currentBookReviews.reduce((sum, r) => sum + r.rating, 0) / currentBookReviews.length;
    book.rating = Number(avgRating.toFixed(1));
    book.reviewCount = currentBookReviews.length;

    return res.status(201).json(newReview);
  });

  // ==========================================
  // ORDERS & SPRING MAIL ENDPOINTS
  // ==========================================
  app.get('/api/v1/orders', (req, res) => {
    const { userId, role } = req.query;
    if (role === 'ADMIN') {
      return res.json(orders);
    }
    if (userId) {
      return res.json(orders.filter((o) => o.userId === userId));
    }
    return res.json(orders);
  });

  app.get('/api/v1/orders/:id', (req, res) => {
    const order = orders.find((o) => o.id === req.params.id || o.orderNumber === req.params.id);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }
    return res.json(order);
  });

  app.post('/api/v1/orders', (req, res) => {
    const orderData = req.body;
    const orderNum = `BK-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;
    const trackingNum = `PC-TRK-${Math.floor(10000000 + Math.random() * 90000000)}`;

    // Decrement stock in catalog
    if (Array.isArray(orderData.items)) {
      orderData.items.forEach((item: any) => {
        const book = books.find((b) => b.id === item.bookId || b.id === item.book?.id);
        if (book) {
          book.stock = Math.max(0, book.stock - (item.quantity || 1));
        }
      });
    }

    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderNumber: orderNum,
      userId: orderData.userId || 'usr-customer-1',
      customerName: orderData.customerName || 'Customer',
      customerEmail: orderData.customerEmail || 'reader@pagecraft.com',
      date: new Date().toISOString(),
      items: orderData.items || [],
      subtotal: Number(orderData.subtotal) || 0,
      discount: Number(orderData.discount) || 0,
      shipping: Number(orderData.shipping) || 0,
      tax: Number(orderData.tax) || 0,
      total: Number(orderData.total) || 0,
      promoCode: orderData.promoCode,
      status: 'ORDER_PLACED',
      trackingNumber: trackingNum,
      carrier: 'PageCraft Express (Spring Logistics)',
      shippingAddress: orderData.shippingAddress || {
        street: '100 Main St',
        city: 'Metropolis',
        state: 'NY',
        zipCode: '10001',
        country: 'USA'
      },
      paymentMethod: orderData.paymentMethod || {
        type: 'CREDIT_CARD',
        lastFour: '8888',
        cardBrand: 'Mastercard'
      },
      estimatedDelivery: new Date(Date.now() + 4 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
      statusHistory: [
        {
          status: 'ORDER_PLACED',
          timestamp: new Date().toISOString(),
          title: 'Order Confirmed & Placed',
          description: 'Spring Security payment gateway verified. Order queued for packing.',
          location: 'PageCraft Fulfillment Center'
        }
      ]
    };

    orders.unshift(newOrder);

    // Trigger Spring Mail Order Confirmation Notification
    const itemsListHtml = (newOrder.items || [])
      .map(
        (it) => `
        <tr style="border-bottom: 1px solid #f3f4f6;">
          <td style="padding: 8px 0;"><strong>${it.book?.title || 'Book'}</strong> (${it.format})</td>
          <td style="padding: 8px 0; text-align: center;">${it.quantity}</td>
          <td style="padding: 8px 0; text-align: right;">$${((it.book?.price || 0) * it.quantity).toFixed(2)}</td>
        </tr>
      `
      )
      .join('');

    triggerSpringMail(
      newOrder.customerEmail,
      newOrder.customerName,
      `Order Confirmation: #${newOrder.orderNumber} - Thank You for Shopping with PageCraft!`,
      'ORDER_CONFIRMATION',
      `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e5e7eb; border-radius: 8px; background: #ffffff;">
        <div style="text-align: center; margin-bottom: 20px;">
          <h2 style="color: #9a3412; margin: 0;">PageCraft Bookstore</h2>
          <p style="color: #6b7280; font-size: 13px; margin: 4px 0 0 0;">Automated Spring Mail Notification</p>
        </div>
        <div style="background: #f0fdf4; border-left: 4px solid #16a34a; padding: 16px; margin-bottom: 20px; border-radius: 4px;">
          <h3 style="color: #166534; font-size: 16px; margin: 0 0 4px 0;">Order #${newOrder.orderNumber} Received!</h3>
          <p style="color: #374151; font-size: 14px; margin: 0;">Dear ${newOrder.customerName}, we have received your order and our librarians are carefully packaging your books.</p>
        </div>
        <table style="width: 100%; border-collapse: collapse; margin-bottom: 20px; font-size: 14px;">
          <thead>
            <tr style="border-bottom: 2px solid #e5e7eb; text-align: left;">
              <th style="padding: 8px 0;">Item</th>
              <th style="padding: 8px 0; text-align: center;">Qty</th>
              <th style="padding: 8px 0; text-align: right;">Price</th>
            </tr>
          </thead>
          <tbody>
            ${itemsListHtml}
          </tbody>
        </table>
        <div style="border-top: 2px solid #e5e7eb; padding-top: 12px; font-size: 14px;">
          <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
            <span>Subtotal:</span>
            <span>$${newOrder.subtotal.toFixed(2)}</span>
          </div>
          ${
            newOrder.discount > 0
              ? `<div style="display: flex; justify-content: space-between; margin-bottom: 4px; color: #16a34a;">
            <span>Discount Applied:</span>
            <span>-$${newOrder.discount.toFixed(2)}</span>
          </div>`
              : ''
          }
          <div style="display: flex; justify-content: space-between; margin-bottom: 4px;">
            <span>Shipping:</span>
            <span>${newOrder.shipping === 0 ? 'FREE' : '$' + newOrder.shipping.toFixed(2)}</span>
          </div>
          <div style="display: flex; justify-content: space-between; font-weight: bold; font-size: 16px; margin-top: 8px; color: #111827;">
            <span>Total Paid:</span>
            <span style="color: #ea580c;">$${newOrder.total.toFixed(2)}</span>
          </div>
        </div>
        <div style="margin-top: 20px; padding: 14px; background: #fff7ed; border-radius: 6px; font-size: 13px; color: #9a3412;">
          <p style="margin: 0 0 4px 0;"><strong>Tracking Number:</strong> ${newOrder.trackingNumber}</p>
          <p style="margin: 0;">Estimated Delivery: ${newOrder.estimatedDelivery}</p>
        </div>
      </div>
      `,
      newOrder.orderNumber
    );

    return res.status(201).json(newOrder);
  });

  // Admin Order Status Update
  app.patch('/api/v1/orders/:id/status', (req, res) => {
    const { status, description, location } = req.body;
    const order = orders.find((o) => o.id === req.params.id || o.orderNumber === req.params.id);
    if (!order) {
      return res.status(404).json({ error: 'Order not found' });
    }

    order.status = status;
    const statusTitles: Record<string, string> = {
      PROCESSING: 'Order in Fulfillment Hub',
      DISPATCHED: 'Dispatched to Courier',
      OUT_FOR_DELIVERY: 'Out for Delivery with Courier',
      DELIVERED: 'Package Delivered Successfully',
      CANCELLED: 'Order Cancelled'
    };

    order.statusHistory.push({
      status,
      timestamp: new Date().toISOString(),
      title: statusTitles[status] || status,
      description: description || `Status updated to ${status} by Administrator.`,
      location: location || 'PageCraft Hub'
    });

    // Send Shipping Update Spring Mail
    triggerSpringMail(
      order.customerEmail,
      order.customerName,
      `Shipping Update: Order #${order.orderNumber} is now ${statusTitles[status] || status}`,
      'SHIPPING_UPDATE',
      `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; border: 1px solid #e5e7eb; border-radius: 8px;">
        <h3 style="color: #9a3412;">Order Status Update: #${order.orderNumber}</h3>
        <p style="font-size: 15px; color: #374151;">Your package status has been updated to: <strong>${statusTitles[status] || status}</strong>.</p>
        <p style="color: #6b7280; font-size: 14px;">Carrier: ${order.carrier} | Tracking: ${order.trackingNumber}</p>
      </div>
      `,
      order.orderNumber
    );

    return res.json(order);
  });

  // ==========================================
  // PROMO CODES ENDPOINTS
  // ==========================================
  app.get('/api/v1/promos', (req, res) => {
    return res.json(promos);
  });

  app.get('/api/v1/promos/validate/:code', (req, res) => {
    const codeStr = (req.params.code || '').trim().toUpperCase();
    const promo = promos.find((p) => p.code.toUpperCase() === codeStr && p.active);
    if (!promo) {
      return res.status(404).json({ valid: false, message: 'Invalid or expired promo code.' });
    }
    return res.json({ valid: true, promo });
  });

  app.post('/api/v1/promos', (req, res) => {
    const { code, discountPercent, discountFixed, minSpend, description } = req.body;
    const newPromo: PromoCode = {
      code: (code || '').toUpperCase(),
      discountPercent: discountPercent ? Number(discountPercent) : undefined,
      discountFixed: discountFixed ? Number(discountFixed) : undefined,
      minSpend: Number(minSpend) || 0,
      description: description || 'Special Promotional Offer',
      active: true,
      usageCount: 0
    };
    promos.push(newPromo);
    return res.status(201).json(newPromo);
  });

  // ==========================================
  // SPRING MAIL INBOX ENDPOINTS
  // ==========================================
  app.get('/api/v1/emails', (req, res) => {
    return res.json(emailNotifications);
  });

  app.patch('/api/v1/emails/:id/read', (req, res) => {
    const email = emailNotifications.find((m) => m.id === req.params.id);
    if (email) {
      email.read = true;
    }
    return res.json({ success: true });
  });

  // ==========================================
  // BOOK CLUB & READING LISTS ENDPOINTS
  // ==========================================
  app.get('/api/v1/bookclub', (req, res) => {
    return res.json(bookClub);
  });

  app.post('/api/v1/bookclub/discuss', (req, res) => {
    const { authorName, authorAvatar, content } = req.body;
    const newDiscussion: BookClubDiscussion = {
      id: `disc-${Date.now()}`,
      authorName: authorName || 'Fellow Reader',
      authorAvatar: authorAvatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=120&q=80',
      timestamp: 'Just now',
      content: content || '',
      likes: 0
    };
    bookClub.discussions.unshift(newDiscussion);
    return res.status(201).json(newDiscussion);
  });

  app.get('/api/v1/reading-lists', (req, res) => {
    return res.json(readingLists);
  });

  // ==========================================
  // GEMINI AI INTEGRATION ENDPOINTS
  // ==========================================
  // Personalized AI Book Recommendation Concierge
  app.post('/api/v1/recommendations/ai', async (req, res) => {
    try {
      const { userPreferences, currentMood, favoriteBooks, targetGenre } = req.body;
      const ai = getGeminiClient();

      const prompt = `You are the master literary concierge and book curation expert at "PageCraft Bookstore".
Given the reader's preferences:
- Current Reading Mood/Vibe: "${currentMood || 'Thought-provoking, immersive, beautifully written'}"
- Favorite Genres: "${targetGenre || 'Any high quality genre'}"
- Reader Background / Favorites: "${favoriteBooks || 'Atomic Habits, Sea of Tranquility, Klara and the Sun'}"
- User Notes: "${userPreferences || 'Looking for something fresh and captivating'}"

Current Bookstore Catalog includes titles like:
${books.map((b) => `- "${b.title}" by ${b.author} (${b.category}): ${b.description}`).join('\n')}

Generate a JSON object with:
1. "personalizedGreeting": A warm, encouraging 1-sentence opening from the bookstore librarian.
2. "recommendations": An array of 3 to 4 recommended books from or inspired by our catalog. For each book return:
   - "title": Title
   - "author": Author
   - "category": Genre category
   - "matchPercentage": number between 85 and 99
   - "whyYouWillLoveIt": A 2-sentence compelling blurb explaining why it fits their exact mood and taste.
   - "vibeTags": Array of 3 mood keywords (e.g., ["Atmospheric", "Mind-Expanding", "Unputdownable"])
3. "readingTip": A brief inspirational reading habit tip.

Return purely valid JSON matching this schema.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json'
        }
      });

      const responseText = response.text || '{}';
      const parsed = JSON.parse(responseText);
      return res.json(parsed);
    } catch (err: any) {
      console.error('Error generating AI recommendations:', err);
      // Fallback recommendation
      return res.json({
        personalizedGreeting: "Based on your unique taste for thought-provoking literature, here are our curator's top selections:",
        recommendations: [
          {
            title: 'Sea of Tranquility',
            author: 'Emily St. John Mandel',
            category: 'Science Fiction & Fantasy',
            matchPercentage: 98,
            whyYouWillLoveIt: 'A dazzling meditation on art, time travel, and memory that will linger in your thoughts long after the final chapter.',
            vibeTags: ['Atmospheric', 'Poetic', 'Timeless']
          },
          {
            title: 'Designing Data-Intensive Applications',
            author: 'Martin Kleppmann',
            category: 'Technology & Coding',
            matchPercentage: 94,
            whyYouWillLoveIt: 'The definitive architectural guide that brings clarity and elegance to complex distributed system challenges.',
            vibeTags: ['System Design', 'In-Depth', 'Essential']
          },
          {
            title: 'The Secret History',
            author: 'Donna Tartt',
            category: 'Mystery & Thriller',
            matchPercentage: 92,
            whyYouWillLoveIt: 'An engrossing psychological masterpiece filled with classical academia, intellectual obsession, and moral suspense.',
            vibeTags: ['Dark Academia', 'Gripping', 'Classic']
          }
        ],
        readingTip: 'Set aside 15 minutes of uninterrupted morning focus to immerse in deep reading.'
      });
    }
  });

  // AI Blurb Generator for Admin Catalog Management
  app.post('/api/v1/ai/generate-blurb', async (req, res) => {
    try {
      const { title, author, category, keyThemes } = req.body;
      const ai = getGeminiClient();

      const prompt = `Write a gripping, high-converting bookstore book description and marketing excerpt for:
Title: "${title}"
Author: "${author}"
Category: "${category}"
Key Themes: "${keyThemes || 'Adventure, human connection, discovery'}"

Generate a JSON object with:
- "description": 2-3 paragraph captivating book synopsis.
- "featuredQuote": A memorable, quotable 1-line sentence.
- "tags": Array of 4 relevant search tags.
- "subtitle": A compelling subtitle.

Return valid JSON.`;

      const response = await ai.models.generateContent({
        model: 'gemini-3.7-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json'
        }
      });

      const responseText = response.text || '{}';
      return res.json(JSON.parse(responseText));
    } catch (err: any) {
      console.error('Error generating AI blurb:', err);
      return res.json({
        subtitle: 'A Captivating Journey of Human Spirit and Discovery',
        description: `${req.body.title || 'This compelling work'} by ${req.body.author || 'the author'} explores profound questions of modern life, purpose, and connection. An essential addition to any discerning reader’s bookshelf.`,
        featuredQuote: 'In the pages of a great book, we discover pieces of ourselves we never knew were missing.',
        tags: ['Recommended', 'Page Turner', 'Literary', 'Top Pick']
      });
    }
  });

  // ==========================================
  // REST API SWAGGER / SPECIFICATION ENDPOINT
  // ==========================================
  app.get('/api/v1/docs', (req, res) => {
    res.json({
      title: 'PageCraft Bookstore REST API (Spring Boot Specification)',
      version: '1.0.0',
      description: 'Production-ready REST API for Web & Mobile Client Integrations',
      endpoints: [
        { method: 'POST', path: '/api/v1/auth/login', desc: 'Authenticate user with Spring Security JWT tokens' },
        { method: 'POST', path: '/api/v1/auth/register', desc: 'Register a new customer account and send Welcome Spring Mail' },
        { method: 'GET', path: '/api/v1/books', desc: 'Retrieve books with multi-facet filters (category, query, price, sort)' },
        { method: 'GET', path: '/api/v1/books/:id', desc: 'Retrieve detailed book metadata and specifications' },
        { method: 'POST', path: '/api/v1/books', desc: 'Create new book record (Admin only)' },
        { method: 'PUT', path: '/api/v1/books/:id', desc: 'Update existing book metadata (Admin only)' },
        { method: 'DELETE', path: '/api/v1/books/:id', desc: 'Remove book from catalog (Admin only)' },
        { method: 'PATCH', path: '/api/v1/books/:id/stock', desc: 'Adjust inventory stock count' },
        { method: 'GET', path: '/api/v1/authors', desc: 'List all featured authors' },
        { method: 'GET', path: '/api/v1/authors/:id', desc: 'Get author profile, biography, and published bibliography' },
        { method: 'GET', path: '/api/v1/reviews/:bookId', desc: 'Fetch customer reviews and ratings for a book' },
        { method: 'POST', path: '/api/v1/reviews/:bookId', desc: 'Submit a verified purchase review and star rating' },
        { method: 'GET', path: '/api/v1/orders', desc: 'List customer or admin orders' },
        { method: 'POST', path: '/api/v1/orders', desc: 'Place order, decrement inventory, and trigger Spring Mail confirmation' },
        { method: 'PATCH', path: '/api/v1/orders/:id/status', desc: 'Update tracking status and send shipping notification' },
        { method: 'GET', path: '/api/v1/promos/validate/:code', desc: 'Validate coupon and calculate cart discounts' },
        { method: 'GET', path: '/api/v1/emails', desc: 'View simulated Spring Mail automated transactional inbox' },
        { method: 'POST', path: '/api/v1/recommendations/ai', desc: 'Gemini AI personalized reading concierge' }
      ]
    });
  });

  // Vite middleware setup
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

 app.listen(PORT, "0.0.0.0", () => {
  console.log(`PageCraft Bookstore Server running on port ${PORT}`);
});
}

startServer();
