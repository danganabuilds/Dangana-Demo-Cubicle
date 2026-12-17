import { Package, X } from 'lucide-react';
import { OrderRecord } from '../types/boutique';
import { formatNaira, formatShortDate } from '../utils/formatters';

interface CustomerOrdersModalProps {
  isOpen: boolean;
  orders: OrderRecord[];
  onClose: () => void;
}

function getOrderStatusStyle(status: OrderRecord['status']): string {
  switch (status) {
    case 'Delivered':
      return 'bg-emerald-50 text-emerald-800 border-emerald-200/80';
    case 'Dispatched':
      return 'bg-sky-50 text-sky-800 border-sky-200/80';
    case 'Confirmed':
      return 'bg-indigo-50 text-indigo-800 border-indigo-200/80';
    case 'Order Received':
      return 'bg-amber-50 text-amber-800 border-amber-200/80';
  }
}

export function CustomerOrdersModal({ isOpen, orders, onClose }: CustomerOrdersModalProps) {
  if (!isOpen) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-stone-950/50 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="customer-orders-heading"
    >
      <div className="w-full sm:max-w-xl bg-white rounded-t-3xl sm:rounded-2xl border border-stone-200 shadow-xl max-h-[85vh] flex flex-col">
        <div className="sm:hidden w-10 h-1.5 bg-stone-300 rounded-full mx-auto mt-3 mb-1" />

        <div className="px-5 py-4 border-b border-stone-100 flex items-center justify-between gap-4">
          <div>
            <h2
              id="customer-orders-heading"
              className="font-display text-2xl font-semibold text-stone-900"
            >
              Submitted Orders
            </h2>
            <p className="text-xs text-stone-500 mt-0.5">
              Live status synced with the boutique Admin Dashboard
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close orders list"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-stone-500 hover:text-stone-900 hover:bg-stone-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto space-y-3">
          {orders.length === 0 ? (
            <div className="py-10 text-center">
              <Package className="w-8 h-8 text-stone-300 mx-auto mb-2" />
              <p className="text-sm font-medium text-stone-700">No orders placed yet</p>
              <p className="text-xs text-stone-500 mt-1">
                Select any available piece in the catalogue to place a sample order.
              </p>
            </div>
          ) : (
            orders.map((order) => (
              <div
                key={order.id}
                className="p-4 rounded-xl border border-stone-200 bg-stone-50/50 space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs text-stone-500">
                    <span className="font-mono font-semibold text-stone-900">
                      #{order.orderNumber}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{formatShortDate(order.createdAt)}</span>
                  </div>
                  <span
                    className={`rounded-md border px-2 py-0.5 text-xs font-medium whitespace-nowrap ${getOrderStatusStyle(
                      order.status
                    )}`}
                  >
                    {order.status}
                  </span>
                </div>

                <div className="flex items-baseline justify-between gap-3">
                  <p className="text-sm font-semibold text-stone-900">
                    {order.productTitle}{' '}
                    <span className="text-stone-500 font-normal">× {order.quantity}</span>
                  </p>
                  <p className="font-mono tabular-nums text-sm font-semibold text-stone-900 shrink-0">
                    {formatNaira(order.totalAmount)}
                  </p>
                </div>

                <p className="text-xs text-stone-500">
                  {order.customerName} · {order.deliveryAddress}
                </p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
