import { useMemo, useState } from 'react';
import { ReceiptText, Search, X } from 'lucide-react';
import { CATEGORIES } from '../data/seedData';
import { CategoryFilter, OrderRecord, Product } from '../types/boutique';
import { formatNaira } from '../utils/formatters';
import { CustomerOrdersModal } from './CustomerOrdersModal';
import { PlaceOrderSheet } from './PlaceOrderSheet';
import { ProductImage } from './ProductImage';
import { StockBadge } from './StockBadge';

interface ProductCatalogueProps {
  products: Product[];
  orders: OrderRecord[];
  onPlaceOrder: (payload: {
    product: Product;
    quantity: number;
    customerName: string;
    customerPhone: string;
    deliveryAddress: string;
  }) => OrderRecord;
  onGoToAdmin: () => void;
}

const FILTER_OPTIONS: CategoryFilter[] = ['All', ...CATEGORIES];

export function ProductCatalogue({
  products,
  orders,
  onPlaceOrder,
  onGoToAdmin,
}: ProductCatalogueProps) {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [orderingProduct, setOrderingProduct] = useState<Product | null>(null);
  const [isOrdersOpen, setIsOrdersOpen] = useState(false);
  const [recentOrderToast, setRecentOrderToast] = useState<OrderRecord | null>(null);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory;
      const matchesSearch =
        query.length === 0 ||
        product.title.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query);
      return matchesCategory && matchesSearch;
    });
  }, [products, selectedCategory, searchQuery]);

  const handleConfirmOrder = (payload: {
    product: Product;
    quantity: number;
    customerName: string;
    customerPhone: string;
    deliveryAddress: string;
  }) => {
    const created = onPlaceOrder(payload);
    setOrderingProduct(null);
    setRecentOrderToast(created);
  };

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-6 sm:space-y-8">
      {/* Boutique Editorial Intro */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-stone-200">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-stone-500">
            Victoria Island, Lagos · Same-day Lagos dispatch · Free delivery over ₦150,000
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-stone-900 tracking-tight mt-2 text-balance">
            Curated Pieces for Contemporary Lagos.
          </h1>
          <p className="text-sm sm:text-base text-stone-600 mt-2.5 leading-relaxed">
            Small-batch leather goods, sculpted footwear, niche fragrances, and 18k accents crafted
            for everyday poise.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsOrdersOpen(true)}
          className="self-start md:self-auto min-h-[44px] px-4 rounded-xl bg-white border border-stone-200 text-sm font-medium text-stone-800 hover:border-stone-300 hover:bg-stone-50 inline-flex items-center gap-2 whitespace-nowrap shrink-0 transition-colors"
        >
          <ReceiptText className="w-4 h-4 text-[#1B365D]" aria-hidden="true" />
          <span>Order Log</span>
          <span className="font-mono tabular-nums text-xs text-stone-500">({orders.length})</span>
        </button>
      </section>

      {/* Order Confirmation Feedback Banner */}
      {recentOrderToast && (
        <div
          role="status"
          className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
        >
          <div className="text-sm text-emerald-950">
            <span className="font-semibold">
              Order #{recentOrderToast.orderNumber} placed
            </span>{' '}
            for {recentOrderToast.quantity}× {recentOrderToast.productTitle} (
            <span className="font-mono tabular-nums font-medium">
              {formatNaira(recentOrderToast.totalAmount)}
            </span>
            ). Status: <span className="font-medium">{recentOrderToast.status}</span>.
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onGoToAdmin}
              className="min-h-[38px] px-3 rounded-lg bg-emerald-800 text-white text-xs font-medium hover:bg-emerald-900 whitespace-nowrap transition-colors"
            >
              Manage in Admin
            </button>
            <button
              type="button"
              onClick={() => setRecentOrderToast(null)}
              aria-label="Dismiss confirmation"
              className="min-w-[38px] min-h-[38px] flex items-center justify-center rounded-lg text-emerald-800 hover:bg-emerald-100 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Search & Category Filter Controls */}
      <section aria-label="Filter catalogue" className="space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          {/* Category Filter Pills */}
          <div
            role="tablist"
            aria-label="Product categories"
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 lg:pb-0"
          >
            {FILTER_OPTIONS.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[44px] px-4 rounded-xl text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B365D] ${
                    isActive
                      ? 'bg-[#1B365D] text-white'
                      : 'bg-white text-stone-700 border border-stone-200 hover:border-stone-300 hover:text-stone-900'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-80 shrink-0">
            <Search
              className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search bags, shoes, perfumes..."
              aria-label="Search boutique products"
              className="w-full min-h-[44px] pl-10 pr-10 rounded-xl border border-stone-200 bg-white text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#1B365D] focus:ring-2 focus:ring-[#1B365D]/15"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="min-w-[36px] min-h-[36px] flex items-center justify-center absolute right-1 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between text-xs text-stone-500">
          <span>
            Showing <span className="font-mono tabular-nums font-medium">{filteredProducts.length}</span>{' '}
            {filteredProducts.length === 1 ? 'item' : 'items'}
            {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
          </span>
          {(selectedCategory !== 'All' || searchQuery) && (
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="text-[#1B365D] font-medium hover:underline"
            >
              Reset filters
            </button>
          )}
        </div>
      </section>

      {/* Responsive Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="bg-white rounded-2xl border border-stone-200 p-10 text-center">
          <p className="font-display text-2xl font-semibold text-stone-900">
            No matching pieces found
          </p>
          <p className="text-sm text-stone-500 mt-1">
            Try clearing your search or switching to another category.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="mt-5 min-h-[44px] px-5 rounded-xl bg-[#1B365D] text-white text-sm font-medium hover:bg-[#142947] transition-colors"
          >
            View All Pieces
          </button>
        </div>
      ) : (
        <section
          aria-label="Product catalogue"
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {filteredProducts.map((product) => {
            const isSoldOut = product.stockStatus === 'Sold Out';

            return (
              <article
                key={product.id}
                className="group bg-white rounded-2xl border border-stone-200/90 overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div className="aspect-[4/3] w-full bg-stone-100 overflow-hidden">
                  <ProductImage
                    src={product.imageUrl}
                    alt={product.title}
                    category={product.category}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-stone-500">{product.category}</span>
                    <StockBadge status={product.stockStatus} />
                  </div>

                  <h2 className="font-sans text-base sm:text-lg font-semibold text-stone-900 mt-2.5 leading-snug">
                    {product.title}
                  </h2>

                  {product.description && (
                    <p className="text-sm text-stone-500 mt-1.5 line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>
                  )}

                  <div className="mt-auto pt-4 border-t border-stone-100 flex items-center justify-between gap-3">
                    <div>
                      <span className="block text-[11px] text-stone-400">Price</span>
                      <span className="font-mono tabular-nums text-base sm:text-lg font-semibold text-stone-900">
                        {formatNaira(product.price)}
                      </span>
                    </div>

                    <button
                      type="button"
                      disabled={isSoldOut}
                      onClick={() => setOrderingProduct(product)}
                      className={`min-h-[44px] px-4 rounded-xl text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B365D] ${
                        isSoldOut
                          ? 'bg-stone-100 text-stone-400 cursor-not-allowed'
                          : 'bg-[#1B365D] text-white hover:bg-[#142947] active:scale-[0.98]'
                      }`}
                    >
                      {isSoldOut ? 'Sold Out' : 'Place Order'}
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      )}

      <PlaceOrderSheet
        product={orderingProduct}
        onClose={() => setOrderingProduct(null)}
        onConfirmOrder={handleConfirmOrder}
      />

      <CustomerOrdersModal
        isOpen={isOrdersOpen}
        orders={orders}
        onClose={() => setIsOrdersOpen(false)}
      />
    </main>
  );
}
