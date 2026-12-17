import { useMemo, useState } from 'react';
import { Check, LogOut, Pencil, Plus, RotateCcw, Trash2, X } from 'lucide-react';
import { ORDER_STATUSES, STOCK_STATUSES } from '../data/seedData';
import {
  NewProductInput,
  OrderRecord,
  OrderStatus,
  Product,
  StockStatus,
} from '../types/boutique';
import { formatNaira, formatShortDate } from '../utils/formatters';
import { AddProductModal } from './AddProductModal';
import { ProductImage } from './ProductImage';

interface AdminDashboardProps {
  products: Product[];
  orders: OrderRecord[];
  onAddProduct: (input: NewProductInput) => void;
  onUpdatePrice: (productId: string, price: number) => void;
  onUpdateStock: (productId: string, stockStatus: StockStatus) => void;
  onDeleteProduct: (productId: string) => void;
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
  onLogout: () => void;
  onResetDemo: () => void;
}

type AdminSection = 'products' | 'orders';

function getOrderStatusSelectClasses(status: OrderStatus): string {
  switch (status) {
    case 'Delivered':
      return 'bg-emerald-50 text-emerald-800 border-emerald-200';
    case 'Dispatched':
      return 'bg-sky-50 text-sky-800 border-sky-200';
    case 'Confirmed':
      return 'bg-indigo-50 text-indigo-800 border-indigo-200';
    case 'Order Received':
      return 'bg-amber-50 text-amber-800 border-amber-200';
  }
}

export function AdminDashboard({
  products,
  orders,
  onAddProduct,
  onUpdatePrice,
  onUpdateStock,
  onDeleteProduct,
  onUpdateOrderStatus,
  onLogout,
  onResetDemo,
}: AdminDashboardProps) {
  const [activeSection, setActiveSection] = useState<AdminSection>('products');
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);

  // Price inline editing state
  const [editingPriceId, setEditingPriceId] = useState<string | null>(null);
  const [draftPrice, setDraftPrice] = useState('');

  // Two-step safe delete confirmation state (avoids browser window.confirm)
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  const metrics = useMemo(() => {
    const inStockCount = products.filter((p) => p.stockStatus === 'In Stock').length;
    const preOrderCount = products.filter((p) => p.stockStatus === 'Pre-Order').length;
    const soldOutCount = products.filter((p) => p.stockStatus === 'Sold Out').length;

    const pendingOrdersCount = orders.filter((o) => o.status !== 'Delivered').length;
    const totalRevenue = orders.reduce((sum, order) => sum + order.totalAmount, 0);

    return {
      totalProducts: products.length,
      inStockCount,
      preOrderCount,
      soldOutCount,
      pendingOrdersCount,
      totalRevenue,
    };
  }, [products, orders]);

  const startPriceEdit = (product: Product) => {
    setEditingPriceId(product.id);
    setDraftPrice(String(product.price));
    setConfirmDeleteId(null);
  };

  const savePriceEdit = (productId: string) => {
    const parsed = Number(draftPrice);
    if (Number.isFinite(parsed) && parsed > 0) {
      onUpdatePrice(productId, parsed);
    }
    setEditingPriceId(null);
    setDraftPrice('');
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-6 sm:space-y-8">
      {/* Admin Header Row */}
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-stone-200">
        <div>
          <p className="text-xs font-medium text-stone-500">Aurora Lagos · Store Operations</p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-stone-900 tracking-tight mt-1">
            Admin Dashboard
          </h1>
        </div>

        <div className="flex items-center gap-2.5 self-start sm:self-auto">
          <button
            type="button"
            onClick={onResetDemo}
            className="min-h-[44px] px-3.5 rounded-xl bg-white border border-stone-200 text-xs sm:text-sm font-medium text-stone-700 hover:bg-stone-50 hover:border-stone-300 inline-flex items-center gap-2 whitespace-nowrap transition-colors"
          >
            <RotateCcw className="w-4 h-4 text-stone-500" aria-hidden="true" />
            <span>Reset Demo</span>
          </button>

          <button
            type="button"
            onClick={onLogout}
            className="min-h-[44px] px-3.5 rounded-xl bg-white border border-stone-200 text-xs sm:text-sm font-medium text-stone-700 hover:bg-stone-50 hover:border-stone-300 inline-flex items-center gap-2 whitespace-nowrap transition-colors"
          >
            <LogOut className="w-4 h-4 text-stone-500" aria-hidden="true" />
            <span>Sign Out</span>
          </button>
        </div>
      </section>

      {/* Summary KPI Cards */}
      <section aria-label="Store performance summary" className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white rounded-2xl border border-stone-200 p-5">
          <p className="text-xs font-medium text-stone-500">Total Products</p>
          <p className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-stone-900 mt-1.5">
            {metrics.totalProducts}
          </p>
          <p className="text-xs text-stone-500 mt-2">
            {metrics.inStockCount} In Stock · {metrics.preOrderCount} Pre-Order ·{' '}
            {metrics.soldOutCount} Sold Out
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-stone-200 p-5">
          <p className="text-xs font-medium text-stone-500">Pending Orders</p>
          <p className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-stone-900 mt-1.5">
            {metrics.pendingOrdersCount}
          </p>
          <p className="text-xs text-stone-500 mt-2">
            Active across Received, Confirmed & Dispatched
          </p>
        </div>

        <div className="bg-white rounded-2xl border border-stone-200 p-5">
          <p className="text-xs font-medium text-stone-500">Revenue (₦)</p>
          <p className="font-mono tabular-nums text-2xl sm:text-3xl font-semibold text-[#1B365D] mt-1.5">
            {formatNaira(metrics.totalRevenue)}
          </p>
          <p className="text-xs text-stone-500 mt-2">
            Across <span className="font-mono tabular-nums">{orders.length}</span> submitted orders
          </p>
        </div>
      </section>

      {/* Manager Switcher & Primary Action */}
      <section className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div
          role="tablist"
          aria-label="Admin management sections"
          className="inline-flex items-center p-1 rounded-xl bg-stone-200/70 border border-stone-200 self-start"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeSection === 'products'}
            onClick={() => setActiveSection('products')}
            className={`min-h-[40px] px-4 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
              activeSection === 'products'
                ? 'bg-white text-stone-900 shadow-xs'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            Products ({products.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeSection === 'orders'}
            onClick={() => setActiveSection('orders')}
            className={`min-h-[40px] px-4 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
              activeSection === 'orders'
                ? 'bg-white text-stone-900 shadow-xs'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            Orders ({orders.length})
          </button>
        </div>

        {activeSection === 'products' && (
          <button
            type="button"
            onClick={() => setIsAddModalOpen(true)}
            className="min-h-[44px] px-4 rounded-xl bg-[#1B365D] text-white text-sm font-medium hover:bg-[#142947] inline-flex items-center justify-center gap-2 whitespace-nowrap transition-colors self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" aria-hidden="true" />
            <span>Add Product</span>
          </button>
        )}
      </section>

      {/* Products Manager */}
      {activeSection === 'products' && (
        <section aria-label="Products manager" className="space-y-3">
          {products.length === 0 ? (
            <div className="bg-white rounded-2xl border border-stone-200 p-10 text-center">
              <p className="font-display text-2xl font-semibold text-stone-900">
                No products in catalogue
              </p>
              <p className="text-sm text-stone-500 mt-1">
                Add a new item or reset the demo inventory to populate the storefront.
              </p>
              <button
                type="button"
                onClick={() => setIsAddModalOpen(true)}
                className="mt-5 min-h-[44px] px-5 rounded-xl bg-[#1B365D] text-white text-sm font-medium hover:bg-[#142947] transition-colors"
              >
                Add First Product
              </button>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-stone-200 divide-y divide-stone-100 overflow-hidden">
              {products.map((product) => {
                const isEditingPrice = editingPriceId === product.id;
                const isConfirmingDelete = confirmDeleteId === product.id;

                return (
                  <div
                    key={product.id}
                    className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-stone-50/60 transition-colors"
                  >
                    {/* Product Thumbnail + Title + Category */}
                    <div className="flex items-center gap-3.5 min-w-0 flex-1">
                      <div className="w-16 h-14 rounded-xl overflow-hidden bg-stone-100 border border-stone-200/80 shrink-0">
                        <ProductImage
                          src={product.imageUrl}
                          alt={product.title}
                          category={product.category}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-medium text-stone-500">{product.category}</p>
                        <h3 className="text-sm sm:text-base font-semibold text-stone-900 truncate">
                          {product.title}
                        </h3>
                      </div>
                    </div>

                    {/* Price Editor + Stock Status Toggle + Delete */}
                    <div className="flex flex-col sm:flex-row sm:items-center gap-3 lg:shrink-0">
                      {/* Editable Price */}
                      {isEditingPrice ? (
                        <div className="flex items-center gap-1.5">
                          <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-xs font-mono text-stone-500">
                              ₦
                            </span>
                            <input
                              type="number"
                              min={100}
                              step={500}
                              aria-label={`Edit price for ${product.title}`}
                              value={draftPrice}
                              onChange={(e) => setDraftPrice(e.target.value)}
                              onKeyDown={(e) => {
                                if (e.key === 'Enter') {
                                  savePriceEdit(product.id);
                                }
                                if (e.key === 'Escape') {
                                  setEditingPriceId(null);
                                }
                              }}
                              autoFocus
                              className="w-32 min-h-[40px] pl-7 pr-2.5 rounded-lg border border-[#1B365D] bg-white font-mono tabular-nums text-sm text-stone-900 focus:outline-none"
                            />
                          </div>
                          <button
                            type="button"
                            onClick={() => savePriceEdit(product.id)}
                            aria-label="Save price"
                            className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg bg-[#1B365D] text-white hover:bg-[#142947] transition-colors"
                          >
                            <Check className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => setEditingPriceId(null)}
                            aria-label="Cancel price edit"
                            className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-600 hover:bg-stone-50 transition-colors"
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => startPriceEdit(product)}
                          className="min-h-[40px] px-3 rounded-lg border border-stone-200 bg-white hover:border-stone-300 inline-flex items-center justify-between sm:justify-start gap-2 text-sm font-mono tabular-nums font-semibold text-stone-900 transition-colors self-start sm:self-auto"
                          title="Click to edit price"
                        >
                          <span>{formatNaira(product.price)}</span>
                          <Pencil className="w-3.5 h-3.5 text-stone-400" aria-hidden="true" />
                        </button>
                      )}

                      {/* Stock Status Segmented Toggle */}
                      <div
                        role="group"
                        aria-label={`Stock status for ${product.title}`}
                        className="inline-flex items-center p-1 rounded-xl bg-stone-100 border border-stone-200/80 self-start sm:self-auto"
                      >
                        {STOCK_STATUSES.map((status) => {
                          const isCurrent = product.stockStatus === status;
                          let activeStyle = 'bg-white text-stone-900 shadow-xs';
                          if (isCurrent && status === 'In Stock') {
                            activeStyle = 'bg-emerald-700 text-white shadow-xs';
                          } else if (isCurrent && status === 'Pre-Order') {
                            activeStyle = 'bg-amber-700 text-white shadow-xs';
                          } else if (isCurrent && status === 'Sold Out') {
                            activeStyle = 'bg-stone-800 text-white shadow-xs';
                          }

                          return (
                            <button
                              key={status}
                              type="button"
                              onClick={() => onUpdateStock(product.id, status)}
                              aria-pressed={isCurrent}
                              className={`min-h-[34px] px-2.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
                                isCurrent
                                  ? activeStyle
                                  : 'text-stone-600 hover:text-stone-900'
                              }`}
                            >
                              {status}
                            </button>
                          );
                        })}
                      </div>

                      {/* Two-step Safe Delete */}
                      {isConfirmingDelete ? (
                        <div className="flex items-center gap-1.5 self-start sm:self-auto">
                          <button
                            type="button"
                            onClick={() => {
                              onDeleteProduct(product.id);
                              setConfirmDeleteId(null);
                            }}
                            className="min-h-[40px] px-3 rounded-lg bg-red-600 text-white text-xs font-medium hover:bg-red-700 whitespace-nowrap transition-colors"
                          >
                            Delete
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(null)}
                            className="min-h-[40px] px-3 rounded-lg border border-stone-200 bg-white text-xs font-medium text-stone-700 hover:bg-stone-50 whitespace-nowrap transition-colors"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setConfirmDeleteId(product.id);
                            setEditingPriceId(null);
                          }}
                          aria-label={`Delete ${product.title}`}
                          className="min-w-[40px] min-h-[40px] px-2.5 flex items-center justify-center rounded-lg border border-stone-200 bg-white text-stone-500 hover:text-red-700 hover:border-red-200 hover:bg-red-50 transition-colors self-start sm:self-auto"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}

      {/* Orders Manager */}
      {activeSection === 'orders' && (
        <section aria-label="Orders manager" className="space-y-3">
          {orders.length === 0 ? (
            <div className="bg-white rounded-2xl border border-stone-200 p-10 text-center">
              <p className="font-display text-2xl font-semibold text-stone-900">
                No submitted orders yet
              </p>
              <p className="text-sm text-stone-500 mt-1">
                Orders placed from the Product Catalogue will appear here immediately.
              </p>
            </div>
          ) : (
            <div className="bg-white rounded-2xl border border-stone-200 divide-y divide-stone-100 overflow-hidden">
              {orders.map((order) => (
                <div
                  key={order.id}
                  className="p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4 hover:bg-stone-50/60 transition-colors"
                >
                  <div className="space-y-1.5 min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
                      <span className="font-mono font-semibold text-stone-900">
                        #{order.orderNumber}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{formatShortDate(order.createdAt)}</span>
                      <span aria-hidden="true">·</span>
                      <span>{order.customerPhone}</span>
                    </div>

                    <p className="text-sm sm:text-base font-semibold text-stone-900">
                      {order.productTitle}{' '}
                      <span className="text-stone-500 font-normal">× {order.quantity}</span>
                    </p>

                    <p className="text-xs sm:text-sm text-stone-600">
                      {order.customerName} — {order.deliveryAddress}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between lg:justify-end gap-3 lg:shrink-0 pt-2 lg:pt-0 border-t lg:border-t-0 border-stone-100">
                    <div className="sm:text-right">
                      <span className="block text-[11px] text-stone-400">Amount</span>
                      <span className="font-mono tabular-nums text-base font-semibold text-stone-900">
                        {formatNaira(order.totalAmount)}
                      </span>
                    </div>

                    <select
                      aria-label={`Order status for ${order.orderNumber}`}
                      value={order.status}
                      onChange={(e) =>
                        onUpdateOrderStatus(order.id, e.target.value as OrderStatus)
                      }
                      className={`min-h-[44px] px-3.5 rounded-xl border text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#1B365D]/20 cursor-pointer ${getOrderStatusSelectClasses(
                        order.status
                      )}`}
                    >
                      {ORDER_STATUSES.map((statusOption) => (
                        <option key={statusOption} value={statusOption}>
                          {statusOption}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      <AddProductModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddProduct={onAddProduct}
      />
    </main>
  );
}
