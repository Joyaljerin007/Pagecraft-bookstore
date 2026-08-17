import React, { useState, useEffect } from 'react';
import {
  ShieldCheck,
  BookPlus,
  Boxes,
  ClipboardList,
  Tag,
  TrendingUp,
  Search,
  Plus,
  Edit2,
  Trash2,
  Sparkles,
  RefreshCw,
  CheckCircle,
  AlertTriangle,
  Send,
  X,
  Package,
  DollarSign,
  Users
} from 'lucide-react';
import { Book, BookCategory, Order, PromoCode } from '../types';
import {
  createBook,
  updateBook,
  deleteBook,
  updateStock,
  fetchOrders,
  updateOrderStatus,
  generateAiBlurb
} from '../services/api';

interface AdminDashboardProps {
  books: Book[];
  onRefreshCatalog: () => void;
  promos: PromoCode[];
  onRefreshPromos: () => void;
}

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  books,
  onRefreshCatalog,
  promos,
  onRefreshPromos
}) => {
  const [activeTab, setActiveTab] = useState<'catalog' | 'inventory' | 'orders' | 'promos' | 'analytics'>('catalog');
  const [orders, setOrders] = useState<Order[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(false);

  // Search & Filters in Admin
  const [catalogSearch, setCatalogSearch] = useState('');
  const [inventoryLowStockOnly, setInventoryLowStockOnly] = useState(false);

  // Add / Edit Book Modal State
  const [isBookModalOpen, setIsBookModalOpen] = useState(false);
  const [editingBookId, setEditingBookId] = useState<string | null>(null);
  const [modalTitle, setModalTitle] = useState('');
  const [modalSubtitle, setModalSubtitle] = useState('');
  const [modalAuthor, setModalAuthor] = useState('');
  const [modalCategory, setModalCategory] = useState<BookCategory>('Fiction');
  const [modalPrice, setModalPrice] = useState(19.99);
  const [modalStock, setModalStock] = useState(15);
  const [modalDescription, setModalDescription] = useState('');
  const [modalCoverImage, setModalCoverImage] = useState('https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600&q=80');
  const [modalIsbn, setModalIsbn] = useState('978-0593321447');
  const [modalPublisher, setModalPublisher] = useState('PageCraft Editions');
  const [modalPages, setModalPages] = useState(320);
  const [modalQuote, setModalQuote] = useState('');
  const [isBestseller, setIsBestseller] = useState(false);

  // AI Blurb Generator State
  const [aiThemesInput, setAiThemesInput] = useState('');
  const [generatingAiBlurb, setGeneratingAiBlurb] = useState(false);

  // Stock Adjustment Inline State
  const [adjustingStockId, setAdjustingStockId] = useState<string | null>(null);
  const [stockInputVal, setStockInputVal] = useState<number>(0);

  // New Promo Code Modal
  const [isPromoModalOpen, setIsPromoModalOpen] = useState(false);
  const [newPromoCode, setNewPromoCode] = useState('');
  const [newPromoPercent, setNewPromoPercent] = useState<number>(15);
  const [newPromoMinSpend, setNewPromoMinSpend] = useState<number>(25);
  const [newPromoDesc, setNewPromoDesc] = useState('');

  useEffect(() => {
    loadAdminOrders();
  }, []);

  const loadAdminOrders = async () => {
    setLoadingOrders(true);
    try {
      const data = await fetchOrders(undefined, 'ADMIN');
      setOrders(data);
    } catch (e) {
      console.error(e);
    } finally {
      setLoadingOrders(false);
    }
  };

  const openAddBookModal = () => {
    setEditingBookId(null);
    setModalTitle('');
    setModalSubtitle('');
    setModalAuthor('');
    setModalCategory('Fiction');
    setModalPrice(19.99);
    setModalStock(15);
    setModalDescription('');
    setModalCoverImage('https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=600&q=80');
    setModalIsbn(`978-${Math.floor(1000000000 + Math.random() * 9000000000)}`);
    setModalPublisher('PageCraft Editions');
    setModalPages(320);
    setModalQuote('');
    setIsBestseller(false);
    setIsBookModalOpen(true);
  };

  const openEditBookModal = (b: Book) => {
    setEditingBookId(b.id);
    setModalTitle(b.title);
    setModalSubtitle(b.subtitle || '');
    setModalAuthor(b.author);
    setModalCategory(b.category);
    setModalPrice(b.price);
    setModalStock(b.stock);
    setModalDescription(b.description);
    setModalCoverImage(b.coverImage);
    setModalIsbn(b.isbn);
    setModalPublisher(b.publisher);
    setModalPages(b.pages);
    setModalQuote(b.featuredQuote || '');
    setIsBestseller(Boolean(b.isBestseller));
    setIsBookModalOpen(true);
  };

  const handleSaveBook = async (e: React.FormEvent) => {
    e.preventDefault();
    const payload = {
      title: modalTitle,
      subtitle: modalSubtitle,
      author: modalAuthor,
      category: modalCategory,
      price: Number(modalPrice),
      stock: Number(modalStock),
      description: modalDescription,
      coverImage: modalCoverImage,
      isbn: modalIsbn,
      publisher: modalPublisher,
      pages: Number(modalPages),
      featuredQuote: modalQuote,
      isBestseller
    };

    if (editingBookId) {
      await updateBook(editingBookId, payload);
    } else {
      await createBook(payload);
    }

    setIsBookModalOpen(false);
    onRefreshCatalog();
  };

  const handleDeleteBook = async (id: string) => {
    if (confirm('Are you sure you want to remove this book from the catalog?')) {
      await deleteBook(id);
      onRefreshCatalog();
    }
  };

  const handleAiBlurbGeneration = async () => {
    if (!modalTitle || !modalAuthor) {
      alert('Please enter Book Title and Author first!');
      return;
    }

    setGeneratingAiBlurb(true);
    try {
      const res = await generateAiBlurb({
        title: modalTitle,
        author: modalAuthor,
        category: modalCategory,
        keyThemes: aiThemesInput
      });

      if (res.description) setModalDescription(res.description);
      if (res.subtitle) setModalSubtitle(res.subtitle);
      if (res.featuredQuote) setModalQuote(res.featuredQuote);
    } catch (err) {
      console.error(err);
    } finally {
      setGeneratingAiBlurb(false);
    }
  };

  const handleUpdateStockInline = async (bookId: string) => {
    await updateStock(bookId, stockInputVal);
    setAdjustingStockId(null);
    onRefreshCatalog();
  };

  const handleUpdateOrderStatus = async (orderId: string, newStatus: string) => {
    await updateOrderStatus(orderId, newStatus, `Status updated by Admin to ${newStatus}`);
    loadAdminOrders();
  };

  const filteredBooks = books.filter(
    (b) =>
      b.title.toLowerCase().includes(catalogSearch.toLowerCase()) ||
      b.author.toLowerCase().includes(catalogSearch.toLowerCase()) ||
      b.category.toLowerCase().includes(catalogSearch.toLowerCase()) ||
      b.isbn.toLowerCase().includes(catalogSearch.toLowerCase())
  );

  const inventoryBooks = inventoryLowStockOnly
    ? books.filter((b) => b.stock <= 5)
    : filteredBooks;

  // Analytics Computations
  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const totalBooksInStock = books.reduce((sum, b) => sum + b.stock, 0);
  const lowStockCount = books.filter((b) => b.stock <= 5).length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in duration-200">
      {/* Admin Header */}
      <div className="bg-stone-900 text-stone-100 rounded-3xl p-6 sm:p-8 shadow-xl flex flex-wrap items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
            <ShieldCheck className="w-4 h-4" /> Spring Security Role: ADMIN
          </div>
          <h1 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight">
            Bookstore Management Administration Suite
          </h1>
          <p className="text-stone-300 text-xs sm:text-sm mt-1">
            Manage catalog publications, live warehouse stock inventory, customer orders, and promotional coupons.
          </p>
        </div>

        <button
          onClick={openAddBookModal}
          className="bg-amber-700 hover:bg-amber-600 active:scale-95 text-white text-xs sm:text-sm font-bold px-5 py-3 rounded-2xl flex items-center gap-2 shadow-md transition cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Add New Book</span>
        </button>
      </div>

      {/* Admin Navigation Tabs */}
      <div className="flex border-b border-stone-200 gap-2 sm:gap-4 overflow-x-auto text-xs sm:text-sm font-bold">
        <button
          onClick={() => setActiveTab('catalog')}
          className={`pb-3 px-3 flex items-center gap-2 transition cursor-pointer whitespace-nowrap ${
            activeTab === 'catalog'
              ? 'text-amber-900 border-b-2 border-amber-800'
              : 'text-stone-500 hover:text-stone-800'
          }`}
        >
          <BookPlus className="w-4 h-4" />
          <span>Book Catalog ({books.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('inventory')}
          className={`pb-3 px-3 flex items-center gap-2 transition cursor-pointer whitespace-nowrap ${
            activeTab === 'inventory'
              ? 'text-amber-900 border-b-2 border-amber-800'
              : 'text-stone-500 hover:text-stone-800'
          }`}
        >
          <Boxes className="w-4 h-4" />
          <span>Inventory &amp; Stock</span>
          {lowStockCount > 0 && (
            <span className="bg-rose-500 text-white text-[10px] px-1.5 py-0.2 rounded-full">
              {lowStockCount} Low
            </span>
          )}
        </button>
        <button
          onClick={() => setActiveTab('orders')}
          className={`pb-3 px-3 flex items-center gap-2 transition cursor-pointer whitespace-nowrap ${
            activeTab === 'orders'
              ? 'text-amber-900 border-b-2 border-amber-800'
              : 'text-stone-500 hover:text-stone-800'
          }`}
        >
          <ClipboardList className="w-4 h-4" />
          <span>Customer Orders ({orders.length})</span>
        </button>
        <button
          onClick={() => setActiveTab('promos')}
          className={`pb-3 px-3 flex items-center gap-2 transition cursor-pointer whitespace-nowrap ${
            activeTab === 'promos'
              ? 'text-amber-900 border-b-2 border-amber-800'
              : 'text-stone-500 hover:text-stone-800'
          }`}
        >
          <Tag className="w-4 h-4" />
          <span>Discounts &amp; Promos</span>
        </button>
        <button
          onClick={() => setActiveTab('analytics')}
          className={`pb-3 px-3 flex items-center gap-2 transition cursor-pointer whitespace-nowrap ${
            activeTab === 'analytics'
              ? 'text-amber-900 border-b-2 border-amber-800'
              : 'text-stone-500 hover:text-stone-800'
          }`}
        >
          <TrendingUp className="w-4 h-4" />
          <span>Store Analytics</span>
        </button>
      </div>

      {/* TAB 1: CATALOG MANAGEMENT */}
      {activeTab === 'catalog' && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-stone-200 shadow-2xs">
            <div className="relative flex-1 max-w-md">
              <input
                type="text"
                value={catalogSearch}
                onChange={(e) => setCatalogSearch(e.target.value)}
                placeholder="Search catalog by title, author, ISBN..."
                className="w-full pl-9 pr-4 py-2 text-xs bg-stone-50 border border-stone-300 rounded-xl outline-none focus:border-amber-800 focus:bg-white"
              />
              <Search className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>

            <button
              onClick={openAddBookModal}
              className="bg-stone-900 hover:bg-black text-white text-xs font-semibold px-4 py-2 rounded-xl transition cursor-pointer flex items-center gap-1.5"
            >
              <Plus className="w-3.5 h-3.5 text-amber-400" /> Add Book Entry
            </button>
          </div>

          <div className="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-xs">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-stone-100/80 text-stone-600 font-bold uppercase tracking-wider text-[10px] border-b border-stone-200">
                  <tr>
                    <th className="p-4">Book Title &amp; Author</th>
                    <th className="p-4">Category</th>
                    <th className="p-4">Price</th>
                    <th className="p-4">Stock</th>
                    <th className="p-4">Rating</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {filteredBooks.map((b) => (
                    <tr key={b.id} className="hover:bg-stone-50/70 transition">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={b.coverImage}
                            alt={b.title}
                            className="w-9 h-12 object-cover rounded shadow-2xs flex-shrink-0"
                          />
                          <div>
                            <span className="font-bold text-stone-900 block max-w-xs truncate">
                              {b.title}
                            </span>
                            <span className="text-[11px] text-stone-500">{b.author} • ISBN: {b.isbn}</span>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="bg-stone-100 text-stone-700 px-2 py-0.5 rounded-full font-medium text-[11px]">
                          {b.category}
                        </span>
                      </td>
                      <td className="p-4 font-bold text-stone-900">${b.price.toFixed(2)}</td>
                      <td className="p-4">
                        <span
                          className={`font-semibold px-2 py-0.5 rounded-full text-[11px] ${
                            b.stock <= 5
                              ? 'bg-rose-100 text-rose-800'
                              : 'bg-emerald-100 text-emerald-800'
                          }`}
                        >
                          {b.stock} units
                        </span>
                      </td>
                      <td className="p-4 font-medium text-stone-700">
                        ★ {b.rating.toFixed(1)} ({b.reviewCount})
                      </td>
                      <td className="p-4 text-right space-x-2">
                        <button
                          onClick={() => openEditBookModal(b)}
                          className="p-1.5 text-stone-500 hover:text-amber-800 hover:bg-stone-100 rounded-lg transition cursor-pointer"
                          title="Edit Book"
                        >
                          <Edit2 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteBook(b.id)}
                          className="p-1.5 text-stone-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition cursor-pointer"
                          title="Delete Book"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: INVENTORY & STOCK MANAGEMENT */}
      {activeTab === 'inventory' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-stone-200">
            <div className="flex items-center gap-3">
              <label className="flex items-center gap-2 text-xs font-semibold text-stone-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={inventoryLowStockOnly}
                  onChange={(e) => setInventoryLowStockOnly(e.target.checked)}
                  className="rounded text-amber-700 focus:ring-amber-700"
                />
                <span>Show Low Stock Alerts (&le; 5 units)</span>
              </label>
            </div>
            <span className="text-xs text-stone-500">
              Total Catalog Valuation: <strong className="text-stone-900">${(books.reduce((acc, b) => acc + (b.price * b.stock), 0)).toFixed(2)}</strong>
            </span>
          </div>

          <div className="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-xs">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-100/80 text-stone-600 font-bold uppercase tracking-wider text-[10px] border-b border-stone-200">
                <tr>
                  <th className="p-4">Book</th>
                  <th className="p-4">Current Stock</th>
                  <th className="p-4">Inventory Health</th>
                  <th className="p-4 text-right">Instant Restock</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {inventoryBooks.map((b) => (
                  <tr key={b.id} className="hover:bg-stone-50/70 transition">
                    <td className="p-4 flex items-center gap-3">
                      <img
                        src={b.coverImage}
                        alt={b.title}
                        className="w-8 h-11 object-cover rounded shadow-2xs"
                      />
                      <div>
                        <span className="font-bold text-stone-900 block">{b.title}</span>
                        <span className="text-[11px] text-stone-500">{b.author}</span>
                      </div>
                    </td>
                    <td className="p-4 font-mono font-bold text-sm text-stone-900">
                      {b.stock} copies
                    </td>
                    <td className="p-4">
                      {b.stock === 0 ? (
                        <span className="bg-rose-100 text-rose-900 px-2.5 py-1 rounded-full font-bold text-[10px] inline-flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3 text-rose-700" /> OUT OF STOCK
                        </span>
                      ) : b.stock <= 5 ? (
                        <span className="bg-amber-100 text-amber-900 px-2.5 py-1 rounded-full font-bold text-[10px] inline-flex items-center gap-1">
                          <AlertTriangle className="w-3 h-3 text-amber-700" /> LOW STOCK REORDER
                        </span>
                      ) : (
                        <span className="bg-emerald-100 text-emerald-900 px-2.5 py-1 rounded-full font-bold text-[10px] inline-flex items-center gap-1">
                          <CheckCircle className="w-3 h-3 text-emerald-700" /> HEALTHY SUPPLY
                        </span>
                      )}
                    </td>
                    <td className="p-4 text-right">
                      {adjustingStockId === b.id ? (
                        <div className="flex items-center justify-end gap-2">
                          <input
                            type="number"
                            value={stockInputVal}
                            onChange={(e) => setStockInputVal(Number(e.target.value))}
                            className="w-16 p-1 border rounded text-xs font-mono text-center"
                          />
                          <button
                            onClick={() => handleUpdateStockInline(b.id)}
                            className="bg-amber-800 text-white text-[11px] px-2.5 py-1 rounded font-semibold cursor-pointer"
                          >
                            Save
                          </button>
                          <button
                            onClick={() => setAdjustingStockId(null)}
                            className="text-stone-400 hover:text-stone-700 text-xs cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => {
                              setAdjustingStockId(b.id);
                              setStockInputVal(b.stock + 10);
                            }}
                            className="bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs px-2.5 py-1 rounded-lg font-medium transition cursor-pointer"
                          >
                            +10 Copies
                          </button>
                          <button
                            onClick={() => {
                              setAdjustingStockId(b.id);
                              setStockInputVal(b.stock);
                            }}
                            className="text-amber-800 hover:text-amber-950 text-xs font-semibold p-1 cursor-pointer"
                          >
                            Edit
                          </button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: ORDERS MANAGEMENT */}
      {activeTab === 'orders' && (
        <div className="space-y-4">
          <div className="bg-white rounded-3xl border border-stone-200 overflow-hidden shadow-xs">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-100/80 text-stone-600 font-bold uppercase tracking-wider text-[10px] border-b border-stone-200">
                <tr>
                  <th className="p-4">Order # &amp; Date</th>
                  <th className="p-4">Customer Details</th>
                  <th className="p-4">Items</th>
                  <th className="p-4">Total</th>
                  <th className="p-4">Status &amp; Notification</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {orders.map((ord) => (
                  <tr key={ord.id} className="hover:bg-stone-50/70 transition">
                    <td className="p-4">
                      <span className="font-mono font-bold text-stone-900 block">{ord.orderNumber}</span>
                      <span className="text-[10px] text-stone-400">
                        {new Date(ord.date).toLocaleDateString()}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="font-semibold text-stone-900 block">{ord.customerName}</span>
                      <span className="text-[11px] text-stone-500">{ord.customerEmail}</span>
                    </td>
                    <td className="p-4">
                      <span className="text-stone-800 font-medium">
                        {ord.items.map((it) => it.book?.title).join(', ')}
                      </span>
                    </td>
                    <td className="p-4 font-bold text-stone-900">${ord.total.toFixed(2)}</td>
                    <td className="p-4">
                      <select
                        value={ord.status}
                        onChange={(e) => handleUpdateOrderStatus(ord.id, e.target.value)}
                        className="p-1.5 bg-stone-50 border border-stone-300 rounded-lg text-xs font-semibold text-stone-800 cursor-pointer outline-none focus:border-amber-800"
                      >
                        <option value="ORDER_PLACED">ORDER_PLACED</option>
                        <option value="PROCESSING">PROCESSING</option>
                        <option value="DISPATCHED">DISPATCHED</option>
                        <option value="OUT_FOR_DELIVERY">OUT_FOR_DELIVERY</option>
                        <option value="DELIVERED">DELIVERED</option>
                        <option value="CANCELLED">CANCELLED</option>
                      </select>
                      <span className="block text-[9px] text-stone-400 mt-1">
                        Spring Mail auto-updates customer
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: PROMOTIONS & COUPONS */}
      {activeTab === 'promos' && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {promos.map((pr) => (
              <div key={pr.code} className="p-4 bg-white rounded-2xl border border-stone-200 space-y-2 shadow-2xs">
                <div className="flex items-center justify-between">
                  <span className="font-mono font-bold text-base text-amber-900 bg-amber-50 px-2 py-0.5 rounded border border-amber-200">
                    {pr.code}
                  </span>
                  <span className="text-[10px] font-semibold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded">
                    Active
                  </span>
                </div>
                <p className="text-xs text-stone-600 font-medium">{pr.description}</p>
                <div className="text-[11px] text-stone-400 pt-2 border-t border-stone-100 flex justify-between">
                  <span>Min Spend: ${pr.minSpend}</span>
                  <span>Used: {pr.usageCount} times</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: ANALYTICS OVERVIEW */}
      {activeTab === 'analytics' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
            <div className="p-5 bg-white rounded-3xl border border-stone-200 shadow-2xs">
              <span className="text-xs font-bold text-stone-400 uppercase">Gross Revenue</span>
              <h3 className="font-serif text-2xl font-bold text-stone-900 mt-1">${totalRevenue.toFixed(2)}</h3>
              <span className="text-[10px] text-emerald-700 font-semibold">+18.4% vs last month</span>
            </div>
            <div className="p-5 bg-white rounded-3xl border border-stone-200 shadow-2xs">
              <span className="text-xs font-bold text-stone-400 uppercase">Total Inventory</span>
              <h3 className="font-serif text-2xl font-bold text-stone-900 mt-1">{totalBooksInStock} Copies</h3>
              <span className="text-[10px] text-stone-500">Across {books.length} publications</span>
            </div>
            <div className="p-5 bg-white rounded-3xl border border-stone-200 shadow-2xs">
              <span className="text-xs font-bold text-stone-400 uppercase">Active Orders</span>
              <h3 className="font-serif text-2xl font-bold text-stone-900 mt-1">{orders.length}</h3>
              <span className="text-[10px] text-amber-800 font-semibold">100% Fulfillment SLA</span>
            </div>
            <div className="p-5 bg-white rounded-3xl border border-stone-200 shadow-2xs">
              <span className="text-xs font-bold text-stone-400 uppercase">Avg Review Score</span>
              <h3 className="font-serif text-2xl font-bold text-stone-900 mt-1">4.8 / 5.0</h3>
              <span className="text-[10px] text-emerald-700 font-semibold">Over 4,000+ verified ratings</span>
            </div>
          </div>
        </div>
      )}

      {/* ADD / EDIT BOOK MODAL WITH GEMINI AI BLURB GENERATOR */}
      {isBookModalOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/60 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-150">
          <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-stone-200 overflow-hidden relative my-6 max-h-[90vh] flex flex-col">
            <div className="p-5 border-b border-stone-200 flex items-center justify-between bg-stone-50">
              <h3 className="font-serif text-lg font-bold text-stone-900">
                {editingBookId ? 'Edit Book Details' : 'Add New Book to Catalog'}
              </h3>
              <button
                onClick={() => setIsBookModalOpen(false)}
                className="p-1 text-stone-400 hover:text-stone-700 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveBook} className="p-6 overflow-y-auto space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-stone-700 font-semibold mb-1">Book Title *</label>
                  <input
                    type="text"
                    value={modalTitle}
                    onChange={(e) => setModalTitle(e.target.value)}
                    required
                    placeholder="e.g. Sea of Tranquility"
                    className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-xl outline-none focus:border-amber-800"
                  />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-stone-700 font-semibold mb-1">Author Name *</label>
                  <input
                    type="text"
                    value={modalAuthor}
                    onChange={(e) => setModalAuthor(e.target.value)}
                    required
                    placeholder="e.g. Emily St. John Mandel"
                    className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-xl outline-none focus:border-amber-800"
                  />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-stone-700 font-semibold mb-1">Genre Category</label>
                  <select
                    value={modalCategory}
                    onChange={(e) => setModalCategory(e.target.value as BookCategory)}
                    className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-xl outline-none focus:border-amber-800"
                  >
                    <option value="Fiction">Fiction</option>
                    <option value="Non-Fiction">Non-Fiction</option>
                    <option value="Science Fiction & Fantasy">Science Fiction &amp; Fantasy</option>
                    <option value="Mystery & Thriller">Mystery &amp; Thriller</option>
                    <option value="Biography & Memoir">Biography &amp; Memoir</option>
                    <option value="Technology & Coding">Technology &amp; Coding</option>
                    <option value="Self-Help & Mindset">Self-Help &amp; Mindset</option>
                    <option value="History & Philosophy">History &amp; Philosophy</option>
                  </select>
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-stone-700 font-semibold mb-1">Price ($)</label>
                  <input
                    type="number"
                    step="0.01"
                    value={modalPrice}
                    onChange={(e) => setModalPrice(Number(e.target.value))}
                    required
                    className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-xl outline-none focus:border-amber-800"
                  />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-stone-700 font-semibold mb-1">Warehouse Stock</label>
                  <input
                    type="number"
                    value={modalStock}
                    onChange={(e) => setModalStock(Number(e.target.value))}
                    required
                    className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-xl outline-none focus:border-amber-800"
                  />
                </div>
                <div className="col-span-2 sm:col-span-1">
                  <label className="block text-stone-700 font-semibold mb-1">ISBN-13</label>
                  <input
                    type="text"
                    value={modalIsbn}
                    onChange={(e) => setModalIsbn(e.target.value)}
                    required
                    className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-xl outline-none font-mono focus:border-amber-800"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-stone-700 font-semibold mb-1">Cover Image URL</label>
                  <input
                    type="url"
                    value={modalCoverImage}
                    onChange={(e) => setModalCoverImage(e.target.value)}
                    required
                    className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-xl outline-none text-[11px] focus:border-amber-800"
                  />
                </div>
              </div>

              {/* Gemini AI Assistant Box */}
              <div className="p-3.5 bg-gradient-to-br from-amber-50 to-orange-50 border border-amber-200 rounded-2xl space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-amber-900 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-amber-600" />
                    Gemini AI Blurb &amp; Excerpt Generator
                  </span>
                  <button
                    type="button"
                    onClick={handleAiBlurbGeneration}
                    disabled={generatingAiBlurb}
                    className="bg-amber-800 hover:bg-amber-900 text-white font-semibold text-[11px] px-3 py-1.5 rounded-lg transition cursor-pointer disabled:opacity-50"
                  >
                    {generatingAiBlurb ? 'Generating...' : 'Auto-Generate Blurb'}
                  </button>
                </div>
                <input
                  type="text"
                  value={aiThemesInput}
                  onChange={(e) => setAiThemesInput(e.target.value)}
                  placeholder="Optional themes (e.g. time travel, pandemic, memory, philosophy)"
                  className="w-full p-2 text-[11px] bg-white border border-amber-200 rounded-lg outline-none"
                />
              </div>

              <div>
                <label className="block text-stone-700 font-semibold mb-1">Book Description / Synopsis</label>
                <textarea
                  value={modalDescription}
                  onChange={(e) => setModalDescription(e.target.value)}
                  rows={4}
                  required
                  className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-xl outline-none focus:border-amber-800"
                />
              </div>

              <div>
                <label className="block text-stone-700 font-semibold mb-1">Featured Quote</label>
                <input
                  type="text"
                  value={modalQuote}
                  onChange={(e) => setModalQuote(e.target.value)}
                  placeholder="e.g. A life lived in simulation is still a life lived."
                  className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-xl outline-none focus:border-amber-800"
                />
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="bestseller-check"
                  checked={isBestseller}
                  onChange={(e) => setIsBestseller(e.target.checked)}
                  className="rounded text-amber-800"
                />
                <label htmlFor="bestseller-check" className="font-semibold text-stone-800 cursor-pointer">
                  Feature as #1 Bestseller on Homepage
                </label>
              </div>

              <div className="pt-4 flex justify-end gap-2 border-t border-stone-200">
                <button
                  type="button"
                  onClick={() => setIsBookModalOpen(false)}
                  className="px-4 py-2 text-stone-600 hover:text-stone-900 font-semibold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="bg-amber-800 hover:bg-amber-900 text-white font-bold px-6 py-2.5 rounded-xl shadow-sm transition cursor-pointer"
                >
                  Save Book
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
