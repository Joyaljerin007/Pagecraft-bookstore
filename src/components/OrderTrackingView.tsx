import React, { useState, useEffect } from 'react';
import {
  Package,
  Search,
  CheckCircle2,
  Clock,
  Truck,
  MapPin,
  FileText,
  ChevronRight,
  Sparkles,
  Calendar,
  AlertCircle
} from 'lucide-react';
import { Order, OrderStatus } from '../types';
import { fetchOrders, fetchOrderById } from '../services/api';

interface OrderTrackingViewProps {
  initialOrderNumber?: string;
  onSelectBookByTitle?: (title: string) => void;
}

export const OrderTrackingView: React.FC<OrderTrackingViewProps> = ({
  initialOrderNumber,
  onSelectBookByTitle
}) => {
  const [searchQuery, setSearchQuery] = useState(initialOrderNumber || '');
  const [ordersList, setOrdersList] = useState<Order[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [notFoundError, setNotFoundError] = useState(false);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    setLoading(true);
    try {
      const data = await fetchOrders();
      setOrdersList(data);
      if (initialOrderNumber) {
        const match = data.find(
          (o) =>
            o.orderNumber.toLowerCase() === initialOrderNumber.toLowerCase() ||
            o.trackingNumber.toLowerCase() === initialOrderNumber.toLowerCase()
        );
        if (match) setSelectedOrder(match);
      } else if (data.length > 0) {
        setSelectedOrder(data[0]);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setNotFoundError(false);
    if (!searchQuery.trim()) return;

    const query = searchQuery.trim().toLowerCase();
    const localMatch = ordersList.find(
      (o) =>
        o.orderNumber.toLowerCase() === query ||
        o.trackingNumber.toLowerCase() === query
    );

    if (localMatch) {
      setSelectedOrder(localMatch);
    } else {
      try {
        const fetched = await fetchOrderById(query);
        setSelectedOrder(fetched);
      } catch {
        setNotFoundError(true);
      }
    }
  };

  const statusMilestones: { status: OrderStatus; label: string; icon: any }[] = [
    { status: 'ORDER_PLACED', label: 'Order Confirmed', icon: FileText },
    { status: 'PROCESSING', label: 'In Fulfillment', icon: Clock },
    { status: 'DISPATCHED', label: 'Dispatched', icon: Truck },
    { status: 'OUT_FOR_DELIVERY', label: 'Out for Delivery', icon: MapPin },
    { status: 'DELIVERED', label: 'Delivered', icon: CheckCircle2 }
  ];

  const getStepIndex = (status: OrderStatus) => {
    switch (status) {
      case 'ORDER_PLACED':
        return 0;
      case 'PROCESSING':
        return 1;
      case 'DISPATCHED':
        return 2;
      case 'OUT_FOR_DELIVERY':
        return 3;
      case 'DELIVERED':
        return 4;
      default:
        return 0;
    }
  };

  const currentStepIdx = selectedOrder ? getStepIndex(selectedOrder.status) : 0;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 animate-in fade-in duration-200">
      {/* Top Title & Search bar */}
      <div className="bg-stone-900 text-stone-100 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
            <Package className="w-4 h-4" /> Live Courier &amp; Fulfillment Tracking
          </div>
          <h1 className="font-serif text-2xl sm:text-4xl font-bold tracking-tight mb-3">
            Track Your Bookstore Order
          </h1>
          <p className="text-stone-300 text-xs sm:text-sm leading-relaxed mb-6">
            Enter your order reference (e.g. <span className="font-mono text-amber-300">BK-2026-8941</span>) or courier tracking number to see real-time milestone events and dispatch progress.
          </p>

          <form onSubmit={handleSearch} className="flex gap-2 max-w-lg">
            <div className="relative flex-1">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Enter Order # or Tracking Code..."
                className="w-full pl-10 pr-4 py-3 bg-stone-800/90 text-white rounded-2xl border border-stone-700 outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 text-xs sm:text-sm font-mono placeholder:text-stone-500"
              />
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            </div>
            <button
              type="submit"
              className="bg-amber-700 hover:bg-amber-600 active:scale-95 text-white font-bold text-xs sm:text-sm px-6 py-3 rounded-2xl transition cursor-pointer shadow-md"
            >
              Track
            </button>
          </form>

          {notFoundError && (
            <p className="text-xs text-rose-400 mt-2 flex items-center gap-1.5 font-medium">
              <AlertCircle className="w-4 h-4" /> No order found matching that reference. Please verify the code.
            </p>
          )}
        </div>
      </div>

      {/* Main Tracking Details & Past Orders Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Selected Order Full Status */}
        <div className="lg:col-span-8 space-y-6">
          {loading ? (
            <div className="p-12 text-center text-stone-400">Loading order tracking data...</div>
          ) : !selectedOrder ? (
            <div className="p-12 text-center bg-white rounded-3xl border border-stone-200">
              <Package className="w-12 h-12 text-stone-300 mx-auto mb-3" />
              <p className="text-stone-600 font-serif text-lg font-bold">No active order selected</p>
              <p className="text-xs text-stone-400">Select an order from the history list to view tracking milestones.</p>
            </div>
          ) : (
            <div className="bg-white rounded-3xl border border-stone-200/90 p-6 sm:p-8 shadow-sm space-y-8">
              {/* Order Header Summary */}
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-stone-100 pb-6">
                <div>
                  <span className="text-[11px] font-bold text-amber-800 uppercase tracking-wider block">
                    Order Reference
                  </span>
                  <h2 className="font-mono text-xl sm:text-2xl font-bold text-stone-900">
                    {selectedOrder.orderNumber}
                  </h2>
                  <p className="text-xs text-stone-500 mt-1">
                    Placed on {new Date(selectedOrder.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                  </p>
                </div>

                <div className="text-left sm:text-right">
                  <span className="text-[11px] font-bold text-stone-400 uppercase tracking-wider block">
                    Tracking Number
                  </span>
                  <span className="font-mono text-sm font-bold text-stone-800 block mt-0.5">
                    {selectedOrder.trackingNumber}
                  </span>
                  <span className="inline-block text-[11px] font-semibold bg-emerald-100 text-emerald-900 px-2.5 py-0.5 rounded-full mt-1">
                    {selectedOrder.status.replace(/_/g, ' ')}
                  </span>
                </div>
              </div>

              {/* Visual Step Progress Bar */}
              <div>
                <h3 className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-6">
                  Fulfillment &amp; Courier Journey
                </h3>
                <div className="relative flex items-center justify-between">
                  {/* Connecting Line */}
                  <div className="absolute top-1/2 left-0 right-0 -translate-y-1/2 h-1 bg-stone-200 z-0" />
                  <div
                    className="absolute top-1/2 left-0 -translate-y-1/2 h-1 bg-amber-700 z-0 transition-all duration-700"
                    style={{ width: `${(currentStepIdx / 4) * 100}%` }}
                  />

                  {statusMilestones.map((milestone, idx) => {
                    const isCompleted = idx <= currentStepIdx;
                    const isCurrent = idx === currentStepIdx;
                    const Icon = milestone.icon;

                    return (
                      <div key={milestone.status} className="relative z-10 flex flex-col items-center">
                        <div
                          className={`w-9 h-9 sm:w-11 sm:h-11 rounded-full flex items-center justify-center transition-all ${
                            isCompleted
                              ? 'bg-amber-800 text-white shadow-md shadow-amber-900/20'
                              : 'bg-white border-2 border-stone-300 text-stone-400'
                          } ${isCurrent ? 'ring-4 ring-amber-200 scale-110' : ''}`}
                        >
                          <Icon className="w-4 h-4 sm:w-5 sm:h-5" />
                        </div>
                        <span
                          className={`text-[10px] sm:text-xs font-semibold mt-2 text-center max-w-[70px] sm:max-w-[85px] leading-tight ${
                            isCompleted ? 'text-stone-900' : 'text-stone-400'
                          }`}
                        >
                          {milestone.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Delivery Meta Box */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 bg-stone-50 rounded-2xl border border-stone-200 text-xs">
                <div>
                  <span className="text-stone-400 font-bold uppercase text-[10px] block">Carrier Service</span>
                  <span className="font-semibold text-stone-800 mt-0.5 block">{selectedOrder.carrier}</span>
                </div>
                <div>
                  <span className="text-stone-400 font-bold uppercase text-[10px] block">Estimated Arrival</span>
                  <span className="font-semibold text-amber-900 mt-0.5 block">{selectedOrder.estimatedDelivery}</span>
                </div>
                <div>
                  <span className="text-stone-400 font-bold uppercase text-[10px] block">Delivery Location</span>
                  <span className="font-semibold text-stone-800 mt-0.5 block">
                    {selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state}
                  </span>
                </div>
              </div>

              {/* Event Timeline */}
              <div>
                <h3 className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-4">
                  Milestone Event History
                </h3>
                <div className="space-y-4 border-l-2 border-amber-800/30 pl-4 ml-2">
                  {selectedOrder.statusHistory.map((historyItem, i) => (
                    <div key={i} className="relative group">
                      <div className="absolute -left-[21px] top-1 w-2.5 h-2.5 rounded-full bg-amber-800 border-2 border-white ring-2 ring-amber-100" />
                      <div>
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <h4 className="text-xs font-bold text-stone-900">{historyItem.title}</h4>
                          <span className="text-[10px] text-stone-400 font-mono">
                            {new Date(historyItem.timestamp).toLocaleString()}
                          </span>
                        </div>
                        <p className="text-xs text-stone-600 mt-0.5">{historyItem.description}</p>
                        {historyItem.location && (
                          <span className="text-[10px] text-stone-400 flex items-center gap-1 mt-1">
                            <MapPin className="w-3 h-3 text-stone-400" /> {historyItem.location}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Order Package Contents */}
              <div className="border-t border-stone-100 pt-6">
                <h3 className="text-xs font-bold text-stone-500 uppercase tracking-wider mb-3">
                  Package Contents ({selectedOrder.items.length} Books)
                </h3>
                <div className="divide-y divide-stone-100">
                  {selectedOrder.items.map((item) => (
                    <div key={item.id} className="py-3 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={item.book?.coverImage}
                          alt={item.book?.title}
                          className="w-10 h-14 object-cover rounded shadow-2xs"
                        />
                        <div>
                          <h4 className="text-xs font-bold text-stone-900">{item.book?.title}</h4>
                          <p className="text-[11px] text-stone-500">
                            {item.format} • Qty: {item.quantity}
                          </p>
                        </div>
                      </div>
                      <span className="font-bold text-xs text-stone-800">
                        ${((item.book?.price || 0) * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Right: Previous Orders History List */}
        <div className="lg:col-span-4 space-y-4">
          <div className="bg-white rounded-3xl border border-stone-200 p-6 shadow-sm">
            <h3 className="font-serif text-base font-bold text-stone-900 mb-1">
              Your Recent Orders
            </h3>
            <p className="text-xs text-stone-500 mb-4">
              Switch between orders to inspect live courier telemetry.
            </p>

            <div className="space-y-3 max-h-[600px] overflow-y-auto">
              {ordersList.map((ord) => {
                const isSelected = selectedOrder?.id === ord.id;
                return (
                  <button
                    key={ord.id}
                    onClick={() => setSelectedOrder(ord)}
                    className={`w-full p-3.5 rounded-2xl border text-left transition cursor-pointer flex items-center justify-between ${
                      isSelected
                        ? 'border-amber-800 bg-amber-50/60 ring-2 ring-amber-800/10'
                        : 'border-stone-200 hover:border-stone-300 bg-stone-50/50'
                    }`}
                  >
                    <div>
                      <span className="font-mono text-xs font-bold text-stone-900 block">
                        {ord.orderNumber}
                      </span>
                      <span className="text-[11px] text-stone-500 block">
                        {ord.items.length} {ord.items.length === 1 ? 'Book' : 'Books'} • ${ord.total.toFixed(2)}
                      </span>
                      <span className="inline-block text-[10px] font-semibold text-amber-800 mt-1">
                        Status: {ord.status}
                      </span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-stone-400" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
