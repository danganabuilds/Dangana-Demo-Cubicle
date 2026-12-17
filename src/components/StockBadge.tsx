import { CheckCircle2, Clock, XCircle } from 'lucide-react';
import { StockStatus } from '../types/boutique';

interface StockBadgeProps {
  status: StockStatus;
}

export function StockBadge({ status }: StockBadgeProps) {
  if (status === 'In Stock') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-xs font-medium bg-emerald-50 text-emerald-800 border border-emerald-200/80 whitespace-nowrap shrink-0">
        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" aria-hidden="true" />
        In Stock
      </span>
    );
  }

  if (status === 'Pre-Order') {
    return (
      <span className="inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-xs font-medium bg-amber-50 text-amber-800 border border-amber-200/80 whitespace-nowrap shrink-0">
        <Clock className="w-3.5 h-3.5 text-amber-700" aria-hidden="true" />
        Pre-Order
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 rounded-md px-2 py-0.5 text-xs font-medium bg-stone-100 text-stone-600 border border-stone-200 whitespace-nowrap shrink-0">
      <XCircle className="w-3.5 h-3.5 text-stone-500" aria-hidden="true" />
      Sold Out
    </span>
  );
}
