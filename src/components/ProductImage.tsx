import { useEffect, useState } from 'react';
import { Footprints, Gem, ShoppingBag, Sparkles } from 'lucide-react';
import { ProductCategory } from '../types/boutique';

interface ProductImageProps {
  src: string;
  alt: string;
  category: ProductCategory;
  className?: string;
}

function CategoryGlyph({ category }: { category: ProductCategory }) {
  switch (category) {
    case 'Bags':
      return <ShoppingBag className="w-7 h-7 text-stone-400" strokeWidth={1.5} />;
    case 'Shoes':
      return <Footprints className="w-7 h-7 text-stone-400" strokeWidth={1.5} />;
    case 'Perfumes':
      return <Sparkles className="w-7 h-7 text-stone-400" strokeWidth={1.5} />;
    case 'Jewellery':
      return <Gem className="w-7 h-7 text-stone-400" strokeWidth={1.5} />;
  }
}

export function ProductImage({ src, alt, category, className = '' }: ProductImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (!src || hasError) {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-stone-100 via-stone-50 to-slate-100 text-stone-500 p-4 text-center ${className}`}
      >
        <div className="w-12 h-12 rounded-xl bg-white border border-stone-200 flex items-center justify-center mb-2">
          <CategoryGlyph category={category} />
        </div>
        <span className="text-xs font-medium text-stone-500">{category}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
