import React, { useState } from 'react';
import {
  X,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ShoppingBag,
  Tag,
  Truck,
  Check,
  Sparkles
} from 'lucide-react';
import { CartItem, PromoCode } from '../types';
import { validatePromoCode } from '../services/api';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (itemId: string, newQty: number) => void;
  onRemoveItem: (itemId: string) => void;
  onProceedToCheckout: () => void;
  appliedPromo: PromoCode | null;
  onApplyPromo: (promo: PromoCode | null) => void;
  onExploreCatalog: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
  appliedPromo,
  onApplyPromo,
  onExploreCatalog
}) => {
  const [promoInput, setPromoInput] = useState('');
  const [promoError, setPromoError] = useState<string | null>(null);
  const [validatingPromo, setValidatingPromo] = useState(false);

  if (!isOpen) return null;

  // Format pricing adjustments
  const formatMultiplier = (fmt: string) => {
    if (fmt === 'Paperback') return 0.8;
    if (fmt === 'E-Book') return 0.55;
    if (fmt === 'Audiobook') return 0.9;
    return 1.0;
  };

  const subtotal = cartItems.reduce((acc, item) => {
    const itemPrice = item.book.price * formatMultiplier(item.format);
    return acc + itemPrice * item.quantity;
  }, 0);

  // Discount calculation
  let discountAmount = 0;
  if (appliedPromo) {
    if (appliedPromo.discountPercent) {
      discountAmount = (subtotal * appliedPromo.discountPercent) / 100;
    } else if (appliedPromo.discountFixed) {
      discountAmount = appliedPromo.discountFixed;
    }
  }
  discountAmount = Math.min(discountAmount, subtotal);

  // Free shipping threshold ($35)
  const FREE_SHIPPING_THRESHOLD = 35.0;
  const shippingFee = subtotal >= FREE_SHIPPING_THRESHOLD || subtotal === 0 ? 0.0 : 4.99;
  const freeShippingProgress = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);

  const estimatedTax = (subtotal - discountAmount) * 0.07;
  const total = Math.max(0, subtotal - discountAmount + shippingFee + estimatedTax);

  const handleApplyPromo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoInput.trim()) return;

    setValidatingPromo(true);
    setPromoError(null);
    try {
      const result = await validatePromoCode(promoInput.trim());
      if (result.valid && result.promo) {
        if (subtotal < result.promo.minSpend) {
          setPromoError(`Requires minimum order of $${result.promo.minSpend.toFixed(2)}`);
        } else {
          onApplyPromo(result.promo);
          setPromoInput('');
        }
      } else {
        setPromoError(result.message || 'Invalid or expired promo code.');
      }
    } catch {
      setPromoError('Failed to validate promo code.');
    } finally {
      setValidatingPromo(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-stone-900/60 backdrop-blur-xs flex justify-end animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-md h-full shadow-2xl flex flex-col justify-between relative border-l border-stone-200">
        {/* Drawer Header */}
        <div className="p-5 border-b border-stone-200 flex items-center justify-between bg-stone-50/80">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-amber-800" />
            <h2 className="font-serif text-lg font-bold text-stone-900">Your Reading Bag</h2>
            <span className="text-xs font-bold bg-amber-100 text-amber-900 px-2 py-0.5 rounded-full">
              {cartItems.reduce((sum, item) => sum + item.quantity, 0)} items
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-stone-200 text-stone-600 transition cursor-pointer"
            aria-label="Close cart"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free Shipping Progress Indicator */}
        <div className="bg-amber-50/70 px-5 py-3 border-b border-amber-200/60">
          <div className="flex items-center justify-between text-xs font-semibold text-amber-950 mb-1.5">
            <span className="flex items-center gap-1.5">
              <Truck className="w-3.5 h-3.5 text-amber-800" />
              {subtotal >= FREE_SHIPPING_THRESHOLD ? (
                <span className="text-emerald-800 flex items-center gap-1">
                  <Check className="w-3.5 h-3.5 text-emerald-600" /> You unlocked Free Express Shipping!
                </span>
              ) : (
                <span>Add ${remainingForFreeShipping.toFixed(2)} more for Free Shipping</span>
              )}
            </span>
            <span>{Math.round(freeShippingProgress)}%</span>
          </div>
          <div className="w-full bg-stone-200 h-1.5 rounded-full overflow-hidden">
            <div
              className="bg-amber-700 h-full rounded-full transition-all duration-500"
              style={{ width: `${freeShippingProgress}%` }}
            />
          </div>
        </div>

        {/* Cart Item List */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
              <div className="w-16 h-16 rounded-full bg-stone-100 flex items-center justify-center text-stone-400">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-serif text-base font-bold text-stone-800">Your bag is empty</h3>
                <p className="text-xs text-stone-500 mt-1 max-w-xs">
                  Discover bestselling literature, science fiction, memoirs, and technology guides.
                </p>
              </div>
              <button
                onClick={() => {
                  onClose();
                  onExploreCatalog();
                }}
                className="bg-amber-800 hover:bg-amber-900 text-white text-xs font-bold px-4 py-2.5 rounded-xl transition cursor-pointer shadow-sm"
              >
                Explore Bookstore Catalog
              </button>
            </div>
          ) : (
            cartItems.map((item) => {
              const itemPrice = item.book.price * formatMultiplier(item.format);
              return (
                <div
                  key={item.id}
                  className="flex gap-3 p-3 bg-stone-50/80 rounded-2xl border border-stone-200/80 items-center justify-between"
                >
                  <img
                    src={item.book.coverImage}
                    alt={item.book.title}
                    className="w-14 h-20 object-cover rounded-md shadow-xs flex-shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <h4 className="text-xs font-bold text-stone-900 truncate">{item.book.title}</h4>
                    <p className="text-[11px] text-stone-500 truncate">{item.book.author}</p>
                    <span className="inline-block text-[10px] font-semibold bg-stone-200/70 text-stone-700 px-1.5 py-0.2 rounded mt-1">
                      {item.format}
                    </span>
                    <div className="text-xs font-bold text-amber-900 mt-1">
                      ${(itemPrice * item.quantity).toFixed(2)}
                    </div>
                  </div>

                  {/* Quantity Actions */}
                  <div className="flex flex-col items-end gap-2">
                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="text-stone-400 hover:text-rose-600 transition p-1 cursor-pointer"
                      title="Remove"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                    <div className="flex items-center border border-stone-300 rounded-lg bg-white overflow-hidden shadow-2xs">
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                        className="px-2 py-0.5 text-xs text-stone-600 hover:bg-stone-100 cursor-pointer"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="px-2 text-xs font-bold text-stone-800">{item.quantity}</span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                        className="px-2 py-0.5 text-xs text-stone-600 hover:bg-stone-100 cursor-pointer"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Promo Code Input & Pricing Summary */}
        {cartItems.length > 0 && (
          <div className="p-5 border-t border-stone-200 bg-stone-50/50 space-y-3">
            {/* Promo code area */}
            {appliedPromo ? (
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-2.5 flex items-center justify-between text-xs">
                <div className="flex items-center gap-1.5 text-emerald-800 font-semibold">
                  <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Promo {appliedPromo.code} applied (-${discountAmount.toFixed(2)})</span>
                </div>
                <button
                  onClick={() => onApplyPromo(null)}
                  className="text-stone-400 hover:text-rose-600 font-bold p-1 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            ) : (
              <form onSubmit={handleApplyPromo} className="space-y-1">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Promo Code (e.g. READ20)"
                      className="w-full pl-8 pr-3 py-1.5 text-xs bg-white border border-stone-300 rounded-xl uppercase font-mono outline-none focus:border-amber-800"
                    />
                    <Tag className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
                  </div>
                  <button
                    type="submit"
                    disabled={validatingPromo || !promoInput.trim()}
                    className="bg-stone-800 hover:bg-stone-900 disabled:opacity-50 text-white text-xs font-semibold px-3 py-1.5 rounded-xl transition cursor-pointer"
                  >
                    {validatingPromo ? 'Checking...' : 'Apply'}
                  </button>
                </div>
                {promoError && (
                  <p className="text-[11px] text-rose-600 font-medium">{promoError}</p>
                )}
              </form>
            )}

            {/* Calculations Breakdown */}
            <div className="space-y-1.5 text-xs text-stone-600 border-t border-stone-200 pt-3">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-semibold text-stone-900">${subtotal.toFixed(2)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-700 font-medium">
                  <span>Discount</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Courier Shipping</span>
                <span className="font-semibold text-stone-900">
                  {shippingFee === 0 ? 'FREE' : `$${shippingFee.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Tax (7%)</span>
                <span className="font-semibold text-stone-900">${estimatedTax.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm font-bold text-stone-900 border-t border-stone-200 pt-2">
                <span>Total Amount</span>
                <span className="font-serif text-lg text-amber-900">${total.toFixed(2)}</span>
              </div>
            </div>

            {/* Checkout CTA */}
            <button
              onClick={onProceedToCheckout}
              className="w-full bg-amber-800 hover:bg-amber-900 active:scale-98 text-white font-bold py-3 px-4 rounded-xl shadow-md flex items-center justify-center gap-2 transition cursor-pointer text-sm"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
