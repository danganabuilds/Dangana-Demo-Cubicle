import { FormEvent, useState } from 'react';
import { X } from 'lucide-react';
import { CATEGORIES, STOCK_STATUSES, STUDIO_IMAGE_PRESETS } from '../data/seedData';
import { NewProductInput, ProductCategory, StockStatus } from '../types/boutique';

interface AddProductModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddProduct: (input: NewProductInput) => void;
}

export function AddProductModal({ isOpen, onClose, onAddProduct }: AddProductModalProps) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ProductCategory>('Bags');
  const [price, setPrice] = useState('125000');
  const [stockStatus, setStockStatus] = useState<StockStatus>('In Stock');
  const [imageUrl, setImageUrl] = useState(STUDIO_IMAGE_PRESETS[0].url);
  const [description, setDescription] = useState('');
  const [formError, setFormError] = useState('');

  if (!isOpen) {
    return null;
  }

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const numericPrice = Number(price);
    if (!title.trim()) {
      setFormError('Please enter a product title.');
      return;
    }
    if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
      setFormError('Please enter a valid price in Naira.');
      return;
    }

    onAddProduct({
      title: title.trim(),
      category,
      price: numericPrice,
      stockStatus,
      imageUrl: imageUrl.trim(),
      description:
        description.trim() || `${category} piece curated by Aurora Lagos.`,
    });

    setTitle('');
    setCategory('Bags');
    setPrice('125000');
    setStockStatus('In Stock');
    setImageUrl(STUDIO_IMAGE_PRESETS[0].url);
    setDescription('');
    setFormError('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-stone-950/50 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-product-heading"
    >
      <div className="w-full sm:max-w-lg bg-white rounded-t-3xl sm:rounded-2xl border border-stone-200 shadow-xl max-h-[92vh] overflow-y-auto">
        <div className="sm:hidden w-10 h-1.5 bg-stone-300 rounded-full mx-auto mt-3 mb-1" />

        <div className="px-5 pt-4 pb-3 border-b border-stone-100 flex items-center justify-between gap-4">
          <div>
            <h2
              id="add-product-heading"
              className="font-display text-2xl font-semibold text-stone-900"
            >
              Add New Product
            </h2>
            <p className="text-xs text-stone-500 mt-0.5">
              Immediately publishes to the Product Catalogue
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close add product modal"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl text-stone-500 hover:text-stone-900 hover:bg-stone-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div>
            <label
              htmlFor="new-product-title"
              className="block text-xs font-medium text-stone-700 mb-1"
            >
              Product Title
            </label>
            <input
              id="new-product-title"
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Maitama Mini Crossbody Bag"
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-stone-200 bg-white text-sm text-stone-900 focus:outline-none focus:border-[#1B365D] focus:ring-2 focus:ring-[#1B365D]/15"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label
                htmlFor="new-product-category"
                className="block text-xs font-medium text-stone-700 mb-1"
              >
                Category
              </label>
              <select
                id="new-product-category"
                value={category}
                onChange={(e) => setCategory(e.target.value as ProductCategory)}
                className="w-full min-h-[44px] px-3.5 rounded-xl border border-stone-200 bg-white text-sm text-stone-900 focus:outline-none focus:border-[#1B365D] focus:ring-2 focus:ring-[#1B365D]/15"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="new-product-price"
                className="block text-xs font-medium text-stone-700 mb-1"
              >
                Price (₦)
              </label>
              <input
                id="new-product-price"
                type="number"
                min={100}
                step={500}
                required
                value={price}
                onChange={(e) => setPrice(e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-xl border border-stone-200 bg-white font-mono tabular-nums text-sm text-stone-900 focus:outline-none focus:border-[#1B365D] focus:ring-2 focus:ring-[#1B365D]/15"
              />
            </div>
          </div>

          <div>
            <span className="block text-xs font-medium text-stone-700 mb-1.5">Stock Status</span>
            <div className="grid grid-cols-3 gap-2">
              {STOCK_STATUSES.map((status) => {
                const active = stockStatus === status;
                return (
                  <button
                    key={status}
                    type="button"
                    onClick={() => setStockStatus(status)}
                    className={`min-h-[44px] px-2 rounded-xl text-xs font-medium border transition-colors whitespace-nowrap ${
                      active
                        ? 'bg-[#1B365D] text-white border-[#1B365D]'
                        : 'bg-white text-stone-700 border-stone-200 hover:border-stone-300'
                    }`}
                  >
                    {status}
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <span className="block text-xs font-medium text-stone-700 mb-1.5">
              Studio Photo Preset
            </span>
            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {STUDIO_IMAGE_PRESETS.map((preset) => {
                const selected = imageUrl === preset.url;
                return (
                  <button
                    key={preset.url}
                    type="button"
                    onClick={() => setImageUrl(preset.url)}
                    title={preset.label}
                    className={`aspect-square rounded-xl overflow-hidden border-2 transition-all ${
                      selected
                        ? 'border-[#1B365D] ring-2 ring-[#1B365D]/20'
                        : 'border-stone-200 opacity-80 hover:opacity-100'
                    }`}
                  >
                    <img
                      src={preset.url}
                      alt={preset.label}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          <div>
            <label
              htmlFor="new-product-image-url"
              className="block text-xs font-medium text-stone-700 mb-1"
            >
              Or Custom Image Path / URL
            </label>
            <input
              id="new-product-image-url"
              type="text"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="/src/assets/images/..."
              className="w-full min-h-[44px] px-3.5 rounded-xl border border-stone-200 bg-white text-xs text-stone-700 focus:outline-none focus:border-[#1B365D] focus:ring-2 focus:ring-[#1B365D]/15"
            />
          </div>

          <div>
            <label
              htmlFor="new-product-description"
              className="block text-xs font-medium text-stone-700 mb-1"
            >
              Short Description
            </label>
            <textarea
              id="new-product-description"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Handcrafted material notes and silhouette details..."
              className="w-full p-3.5 rounded-xl border border-stone-200 bg-white text-sm text-stone-900 focus:outline-none focus:border-[#1B365D] focus:ring-2 focus:ring-[#1B365D]/15"
            />
          </div>

          {formError && (
            <p role="alert" className="text-xs font-medium text-red-700">
              {formError}
            </p>
          )}

          <div className="pt-2 flex items-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 min-h-[46px] px-4 rounded-xl border border-stone-200 bg-white text-sm font-medium text-stone-700 hover:bg-stone-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex-1 min-h-[46px] px-4 rounded-xl bg-[#1B365D] text-white text-sm font-medium hover:bg-[#142947] transition-colors"
            >
              Save Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
