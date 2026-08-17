import React, { useState } from 'react';
import {
  X,
  CreditCard,
  ShieldCheck,
  CheckCircle,
  Truck,
  ArrowLeft,
  Lock,
  Mail,
  Sparkles,
  PackageCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { CartItem, Order, PromoCode, User } from '../types';
import { createOrder } from '../services/api';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  appliedPromo: PromoCode | null;
  currentUser: User | null;
  onOrderCompleted: (order: Order) => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  appliedPromo,
  currentUser,
  onOrderCompleted
}) => {
  const [step, setStep] = useState<'shipping' | 'payment' | 'review' | 'success'>('shipping');
  const [isProcessing, setIsProcessing] = useState(false);
  const [placedOrder, setPlacedOrder] = useState<Order | null>(null);

  // Form States
  const [fullName, setFullName] = useState(currentUser?.fullName || 'Sophia Bennett');
  const [email, setEmail] = useState(currentUser?.email || 'sophia.reader@pagecraft.com');
  const [street, setStreet] = useState('742 Evergreen Terrace');
  const [city, setCity] = useState('Springfield');
  const [state, setState] = useState('OR');
  const [zipCode, setZipCode] = useState('97477');
  const [country, setCountry] = useState('United States');

  // Payment States
  const [paymentType, setPaymentType] = useState<'CREDIT_CARD' | 'PAYPAL' | 'APPLE_PAY'>('CREDIT_CARD');
  const [cardNumber, setCardNumber] = useState('4242 •••• •••• 4242');
  const [cardExpiry, setCardExpiry] = useState('12/28');
  const [cardCvc, setCardCvc] = useState('789');

  if (!isOpen) return null;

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

  let discountAmount = 0;
  if (appliedPromo) {
    if (appliedPromo.discountPercent) {
      discountAmount = (subtotal * appliedPromo.discountPercent) / 100;
    } else if (appliedPromo.discountFixed) {
      discountAmount = appliedPromo.discountFixed;
    }
  }
  discountAmount = Math.min(discountAmount, subtotal);

  const shippingFee = subtotal >= 35.0 || subtotal === 0 ? 0.0 : 4.99;
  const tax = (subtotal - discountAmount) * 0.07;
  const total = Math.max(0, subtotal - discountAmount + shippingFee + tax);

  const handlePlaceOrder = async () => {
    setIsProcessing(true);
    try {
      const orderPayload = {
        userId: currentUser?.id || 'usr-customer-1',
        customerName: fullName,
        customerEmail: email,
        items: cartItems,
        subtotal,
        discount: discountAmount,
        shipping: shippingFee,
        tax,
        total,
        promoCode: appliedPromo?.code,
        shippingAddress: {
          street,
          city,
          state,
          zipCode,
          country
        },
        paymentMethod: {
          type: paymentType,
          lastFour: cardNumber.replace(/\D/g, '').slice(-4) || '4242',
          cardBrand: paymentType === 'CREDIT_CARD' ? 'Visa' : paymentType
        }
      };

      const newOrder = await createOrder(orderPayload);
      setPlacedOrder(newOrder);
      setStep('success');

      // Trigger Confetti Celebration
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (e) {
        // ignore confetti errors
      }

      onOrderCompleted(newOrder);
    } catch (err) {
      console.error('Order creation error:', err);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/70 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 animate-in fade-in duration-200">
      <div className="bg-white w-full max-w-2xl rounded-3xl shadow-2xl border border-stone-200 overflow-hidden relative my-6 max-h-[95vh] flex flex-col">
        {/* Header */}
        <div className="p-5 border-b border-stone-200 flex items-center justify-between bg-stone-50">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-amber-800" />
            <h2 className="font-serif text-lg font-bold text-stone-900">
              Spring Security Verified Checkout
            </h2>
          </div>
          {step !== 'success' && (
            <button
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-stone-200 text-stone-500 transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Step Progression Tabs (if not success) */}
        {step !== 'success' && (
          <div className="flex border-b border-stone-200 bg-stone-100/60 text-xs font-semibold">
            <div
              className={`flex-1 py-2.5 text-center transition ${
                step === 'shipping'
                  ? 'bg-white text-amber-900 border-b-2 border-amber-800 font-bold'
                  : 'text-stone-500'
              }`}
            >
              1. Shipping Address
            </div>
            <div
              className={`flex-1 py-2.5 text-center transition ${
                step === 'payment'
                  ? 'bg-white text-amber-900 border-b-2 border-amber-800 font-bold'
                  : 'text-stone-500'
              }`}
            >
              2. Payment Method
            </div>
            <div
              className={`flex-1 py-2.5 text-center transition ${
                step === 'review'
                  ? 'bg-white text-amber-900 border-b-2 border-amber-800 font-bold'
                  : 'text-stone-500'
              }`}
            >
              3. Review &amp; Order
            </div>
          </div>
        )}

        {/* Modal Body */}
        <div className="overflow-y-auto p-6 flex-1 space-y-6">
          {/* STEP 1: Shipping */}
          {step === 'shipping' && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-stone-800 font-semibold text-sm">
                <Truck className="w-4 h-4 text-amber-800" />
                <span>Delivery Recipient &amp; Address</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block text-stone-600 font-semibold mb-1">Full Name</label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    required
                    className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-xl outline-none focus:border-amber-800 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-stone-600 font-semibold mb-1">
                    Email for Confirmation
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-xl outline-none focus:border-amber-800 focus:bg-white"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-stone-600 font-semibold mb-1">Street Address</label>
                  <input
                    type="text"
                    value={street}
                    onChange={(e) => setStreet(e.target.value)}
                    required
                    className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-xl outline-none focus:border-amber-800 focus:bg-white"
                  />
                </div>
                <div>
                  <label className="block text-stone-600 font-semibold mb-1">City</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    required
                    className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-xl outline-none focus:border-amber-800 focus:bg-white"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-stone-600 font-semibold mb-1">State / Prov</label>
                    <input
                      type="text"
                      value={state}
                      onChange={(e) => setState(e.target.value)}
                      required
                      className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-xl outline-none focus:border-amber-800 focus:bg-white"
                    />
                  </div>
                  <div>
                    <label className="block text-stone-600 font-semibold mb-1">Postal Code</label>
                    <input
                      type="text"
                      value={zipCode}
                      onChange={(e) => setZipCode(e.target.value)}
                      required
                      className="w-full p-2.5 bg-stone-50 border border-stone-300 rounded-xl outline-none focus:border-amber-800 focus:bg-white"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="button"
                  onClick={() => setStep('payment')}
                  disabled={!fullName || !street || !city}
                  className="bg-amber-800 hover:bg-amber-900 text-white font-bold text-xs py-3 px-6 rounded-xl transition cursor-pointer shadow-sm disabled:opacity-50"
                >
                  Continue to Payment &rarr;
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Payment */}
          {step === 'payment' && (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-stone-800 font-semibold text-sm">
                <Lock className="w-4 h-4 text-emerald-700" />
                <span>Encrypted Payment Processing</span>
              </div>

              {/* Payment Type Switcher */}
              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentType('CREDIT_CARD')}
                  className={`p-3 rounded-2xl border text-center transition cursor-pointer ${
                    paymentType === 'CREDIT_CARD'
                      ? 'border-amber-800 bg-amber-50/70 text-amber-950 font-bold'
                      : 'border-stone-200 bg-stone-50 text-stone-600'
                  }`}
                >
                  <CreditCard className="w-4 h-4 mx-auto mb-1" />
                  <span className="text-xs">Credit Card</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentType('PAYPAL')}
                  className={`p-3 rounded-2xl border text-center transition cursor-pointer ${
                    paymentType === 'PAYPAL'
                      ? 'border-amber-800 bg-amber-50/70 text-amber-950 font-bold'
                      : 'border-stone-200 bg-stone-50 text-stone-600'
                  }`}
                >
                  <span className="font-serif font-bold text-xs block mb-1">PayPal</span>
                  <span className="text-[10px]">Instant 1-Click</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentType('APPLE_PAY')}
                  className={`p-3 rounded-2xl border text-center transition cursor-pointer ${
                    paymentType === 'APPLE_PAY'
                      ? 'border-amber-800 bg-amber-50/70 text-amber-950 font-bold'
                      : 'border-stone-200 bg-stone-50 text-stone-600'
                  }`}
                >
                  <span className="font-sans font-bold text-xs block mb-1"> Apple Pay</span>
                  <span className="text-[10px]">Biometric Auth</span>
                </button>
              </div>

              {paymentType === 'CREDIT_CARD' && (
                <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200 space-y-3 text-xs">
                  <div>
                    <label className="block text-stone-600 font-semibold mb-1">Card Number</label>
                    <div className="relative">
                      <input
                        type="text"
                        value={cardNumber}
                        onChange={(e) => setCardNumber(e.target.value)}
                        placeholder="•••• •••• •••• ••••"
                        className="w-full p-2.5 pl-9 bg-white border border-stone-300 rounded-xl outline-none font-mono focus:border-amber-800"
                      />
                      <CreditCard className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-stone-600 font-semibold mb-1">
                        Expiration Date
                      </label>
                      <input
                        type="text"
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value)}
                        placeholder="MM/YY"
                        className="w-full p-2.5 bg-white border border-stone-300 rounded-xl outline-none font-mono focus:border-amber-800"
                      />
                    </div>
                    <div>
                      <label className="block text-stone-600 font-semibold mb-1">
                        Security CVC
                      </label>
                      <input
                        type="password"
                        value={cardCvc}
                        onChange={(e) => setCardCvc(e.target.value)}
                        placeholder="•••"
                        maxLength={4}
                        className="w-full p-2.5 bg-white border border-stone-300 rounded-xl outline-none font-mono focus:border-amber-800"
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className="pt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep('shipping')}
                  className="text-xs text-stone-600 hover:text-stone-900 font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Back to Shipping
                </button>
                <button
                  type="button"
                  onClick={() => setStep('review')}
                  className="bg-amber-800 hover:bg-amber-900 text-white font-bold text-xs py-3 px-6 rounded-xl transition cursor-pointer shadow-sm"
                >
                  Review Order &rarr;
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Review */}
          {step === 'review' && (
            <div className="space-y-5 text-xs">
              {/* Order Items Preview */}
              <div className="space-y-2">
                <span className="font-bold text-stone-800 uppercase tracking-wider block text-[11px]">
                  Order Items ({cartItems.length})
                </span>
                <div className="bg-stone-50 rounded-2xl p-3 border border-stone-200 divide-y divide-stone-200/70 max-h-48 overflow-y-auto">
                  {cartItems.map((item) => {
                    const itemPrice = item.book.price * formatMultiplier(item.format);
                    return (
                      <div key={item.id} className="py-2 first:pt-0 last:pb-0 flex justify-between items-center">
                        <div className="flex items-center gap-2">
                          <img
                            src={item.book.coverImage}
                            alt={item.book.title}
                            className="w-8 h-11 object-cover rounded shadow-2xs"
                          />
                          <div>
                            <span className="font-bold text-stone-900 block truncate max-w-xs">
                              {item.book.title}
                            </span>
                            <span className="text-[10px] text-stone-500">
                              {item.format} • Qty {item.quantity}
                            </span>
                          </div>
                        </div>
                        <span className="font-bold text-stone-800">
                          ${(itemPrice * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Shipping & Payment Summary */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
                  <span className="text-[10px] font-bold text-stone-400 uppercase block">Ship To</span>
                  <span className="font-semibold text-stone-800 block mt-0.5">{fullName}</span>
                  <span className="text-stone-500 block">{street}, {city}</span>
                </div>
                <div className="p-3 bg-stone-50 rounded-xl border border-stone-200">
                  <span className="text-[10px] font-bold text-stone-400 uppercase block">Payment</span>
                  <span className="font-semibold text-stone-800 block mt-0.5">{paymentType}</span>
                  <span className="text-stone-500 block">Verified Gateway</span>
                </div>
              </div>

              {/* Spring Mail Automated Receipt Notice */}
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 flex items-center gap-2.5 text-blue-900 text-xs">
                <Mail className="w-4 h-4 text-blue-600 flex-shrink-0" />
                <span>
                  An automated <strong>Spring Mail</strong> receipt &amp; tracking code will be dispatched to <strong>{email}</strong> upon order placement.
                </span>
              </div>

              {/* Totals Box */}
              <div className="bg-stone-100/70 p-4 rounded-2xl border border-stone-200 space-y-1.5">
                <div className="flex justify-between text-stone-600">
                  <span>Subtotal</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700 font-medium">
                    <span>Promo Discount ({appliedPromo?.code})</span>
                    <span>-${discountAmount.toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between text-stone-600">
                  <span>Express Courier Shipping</span>
                  <span>{shippingFee === 0 ? 'FREE' : `$${shippingFee.toFixed(2)}`}</span>
                </div>
                <div className="flex justify-between text-stone-600">
                  <span>Estimated Tax (7%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-base font-bold text-stone-900 border-t border-stone-300/80 pt-2">
                  <span>Final Total</span>
                  <span className="font-serif text-xl text-amber-900">${total.toFixed(2)}</span>
                </div>
              </div>

              <div className="pt-2 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep('payment')}
                  className="text-xs text-stone-600 hover:text-stone-900 font-semibold flex items-center gap-1 cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" /> Back
                </button>
                <button
                  type="button"
                  onClick={handlePlaceOrder}
                  disabled={isProcessing}
                  className="bg-amber-800 hover:bg-amber-900 active:scale-98 text-white font-bold text-sm py-3 px-8 rounded-xl transition cursor-pointer shadow-md flex items-center gap-2"
                >
                  {isProcessing ? (
                    <span>Securing Order...</span>
                  ) : (
                    <>
                      <CheckCircle className="w-4 h-4 text-amber-300" />
                      <span>Place &amp; Authorize Order (${total.toFixed(2)})</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Success */}
          {step === 'success' && placedOrder && (
            <div className="text-center py-6 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 mx-auto flex items-center justify-center shadow-md">
                <PackageCheck className="w-8 h-8" />
              </div>

              <div>
                <h3 className="font-serif text-2xl font-bold text-stone-900">
                  Order Successfully Placed!
                </h3>
                <p className="text-xs text-stone-500 mt-1">
                  Thank you for supporting authors and independent bookstore publishing.
                </p>
              </div>

              {/* Order Info Card */}
              <div className="bg-stone-50 rounded-2xl p-4 border border-stone-200 max-w-md mx-auto text-left space-y-2 text-xs">
                <div className="flex justify-between border-b border-stone-200 pb-2">
                  <span className="text-stone-500">Order Reference:</span>
                  <span className="font-mono font-bold text-stone-900">{placedOrder.orderNumber}</span>
                </div>
                <div className="flex justify-between border-b border-stone-200 pb-2">
                  <span className="text-stone-500">Tracking Number:</span>
                  <span className="font-mono font-bold text-amber-800">{placedOrder.trackingNumber}</span>
                </div>
                <div className="flex justify-between border-b border-stone-200 pb-2">
                  <span className="text-stone-500">Estimated Delivery:</span>
                  <span className="font-bold text-stone-800">{placedOrder.estimatedDelivery}</span>
                </div>
                <div className="flex justify-between pt-1">
                  <span className="text-stone-500">Total Charged:</span>
                  <span className="font-bold text-emerald-800">${placedOrder.total.toFixed(2)}</span>
                </div>
              </div>

              <div className="bg-blue-50 border border-blue-200 text-blue-900 text-xs p-3 rounded-xl max-w-md mx-auto flex items-center gap-2 text-left">
                <Mail className="w-4 h-4 text-blue-700 flex-shrink-0" />
                <span>
                  A Spring Mail confirmation has been sent to <strong>{placedOrder.customerEmail}</strong>. You can view it anytime in your simulated mailbox!
                </span>
              </div>

              <div className="pt-4 flex justify-center gap-3">
                <button
                  onClick={onClose}
                  className="bg-amber-800 hover:bg-amber-900 text-white font-bold text-xs py-3 px-6 rounded-xl transition cursor-pointer shadow-sm"
                >
                  Continue Browsing Books
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
