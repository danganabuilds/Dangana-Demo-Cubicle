import { FormEvent, useEffect, useState } from 'react';
import { Minus, Plus, X } from 'lucide-react';
import { Product } from '../types/boutique';
import { formatNaira } from '../utils/formatters';
import { ProductImage } from './ProductImage';
import { StockBadge } from './StockBadge';

interface PlaceOrderSheetProps {
  product: Product | null;
  onClose: () => void;
  onConfirmOrder: (payload: {
    product: Product;
    quantity: number;
    customerName: string;
    customerPhone: string;
    deliveryAddress: string;
  }) => void;
}

export function PlaceOrderSheet({ product, onClose, onConfirmOrder }: PlaceOrderSheetProps) {
  const [quantity, setQuantity] = useState(1);
  const [customerName, setCustomerName] = useState('Amaka Okafor');
  const [customerPhone, setCustomerPhone] = useState('0803 412 8890');
  const [deliveryAddress, setDeliveryAddress] = useState(
    '14 Adeola Odeku St, Victoria Island, Lagos'
  );

  useEffect(() => {
    if (product) {
      setQuantity(1);
    }
  }, [product]);

  if (!product) {
    return null;
  }

  const totalAmount = product.price * quantity;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    onConfirmOrder({
      product,
      quantity,
      customerName,
      customerPhone,
      deliveryAddress,
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-stone-950/50 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="place-order-heading"
    >
      <div className="w-full sm:max-w-lg bg-white rounded-t-3xl sm:rounded-2xl border border-stone-200 shadow-xl max-h-[92vh] overflow-y-auto">
        <div className="sm:hidden w-10 h-1.5 bg-stone-300 rounded-full mx-auto mt-3 mb-1" />

        <div className="px-5 pt-4 pb-3 border-b border-stone-100 flex items-center justify-between gap-4">
          <div>
            <h2
              id="place-order-heading"
              className="font-display text-2xl font-semibold text-stone-900"
            >
              Place Sample Order
            </h2>
            <p className="text-xs text-stone-500 mt-0.5">
              Pay on delivery or bank transfer upon confirmation
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close order sheet"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-stone-500 hover:text-stone-900 hover:bg-stone-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-5">
          <div className="flex items-center gap-4 p-3 rounded-xl bg-stone-50 border border-stone-200/80">
            <div className="w-20 h-16 rounded-lg overflow-hidden bg-stone-200 shrink-0">
              <ProductImage
                src={product.imageUrl}
                alt={product.title}
                category={product.category}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-xs text-stone-500">{product.category}</span>
                <StockBadge status={product.stockStatus} />
              </div>
              <p className="text-sm font-semibold text-stone-900 truncate">{product.title}</p>
              <p className="font-mono tabular-nums text-sm font-semibold text-[#1B365D] mt-0.5">
                {formatNaira(product.price)}
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between py-1">
            <span className="text-sm font-medium text-stone-700">Quantity</span>
            <div className="inline-flex items-center rounded-xl border border-stone-200 bg-white">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center text-stone-600 hover:text-stone-900 hover:bg-stone-50 rounded-l-xl transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-10 text-center font-mono tabular-nums text-sm font-semibold text-stone-900">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                aria-label="Increase quantity"
                className="min-w-[44px] min-h-[44px] flex items-center justify-center text-stone-600 hover:text-stone-900 hover:bg-stone-50 rounded-r-xl transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <label
                htmlFor="order-customer-name"
                className="block text-xs font-medium text-stone-600 mb-1"
              >
                Customer Name
              </label>
              <input
                id="order-customer-name"
                type="text"
                required
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-xl border border-stone-200 bg-white text-sm text-stone-900 focus:outline-none focus:border-[#1B365D] focus:ring-2 focus:ring-[#1B365D]/15"
              />
            </div>

            <div>
              <label
                htmlFor="order-customer-phone"
                className="block text-xs font-medium text-stone-600 mb-1"
              >
                Phone Number
              </label>
              <input
                id="order-customer-phone"
                type="tel"
                required
                value={customerPhone}
                onChange={(e) => setCustomerPhone(e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-xl border border-stone-200 bg-white text-sm text-stone-900 focus:outline-none focus:border-[#1B365D] focus:ring-2 focus:ring-[#1B365D]/15"
              />
            </div>

            <div>
              <label
                htmlFor="order-delivery-address"
                className="block text-xs font-medium text-stone-600 mb-1"
              >
                Delivery Address
              </label>
              <input
                id="order-delivery-address"
                type="text"
                required
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-xl border border-stone-200 bg-white text-sm text-stone-900 focus:outline-none focus:border-[#1B365D] focus:ring-2 focus:ring-[#1B365D]/15"
              />
            </div>
          </div>

          <div className="pt-2 border-t border-stone-100 flex items-center justify-between">
            <span className="text-sm text-stone-600">Order Total</span>
            <span className="font-mono tabular-nums text-lg font-semibold text-stone-900">
              {formatNaira(totalAmount)}
            </span>
          </div>

          <button
            type="submit"
            className="w-full min-h-[48px] px-5 rounded-xl bg-[#1B365D] text-white text-sm font-medium hover:bg-[#142947] active:scale-[0.99] transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B365D]"
          >
            Confirm Order · {formatNaira(totalAmount)}
          </button>
        </form>
      </div>
    </div>
  );
}
