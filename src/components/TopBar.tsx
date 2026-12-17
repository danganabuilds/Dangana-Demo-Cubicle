import { AppView } from '../types/boutique';

interface TopBarProps {
  activeView: AppView;
  onSelectView: (view: AppView) => void;
}

export function TopBar({ activeView, onSelectView }: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 h-14 sm:h-16 bg-white/95 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        <button
          type="button"
          onClick={() => onSelectView('catalogue')}
          className="font-display text-xl sm:text-2xl font-semibold tracking-tight text-stone-900 whitespace-nowrap shrink-0 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B365D] rounded-sm"
        >
          Aurora Lagos
        </button>

        <nav
          aria-label="Primary view switcher"
          className="inline-flex items-center p-1 rounded-xl bg-stone-100 border border-stone-200/80 shrink-0"
        >
          <button
            type="button"
            onClick={() => onSelectView('catalogue')}
            aria-current={activeView === 'catalogue' ? 'page' : undefined}
            className={`min-h-[36px] sm:min-h-[40px] px-3.5 sm:px-4 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B365D] ${
              activeView === 'catalogue'
                ? 'bg-white text-stone-900 shadow-xs'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            Catalogue
          </button>
          <button
            type="button"
            onClick={() => onSelectView('admin')}
            aria-current={activeView === 'admin' ? 'page' : undefined}
            className={`min-h-[36px] sm:min-h-[40px] px-3.5 sm:px-4 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B365D] ${
              activeView === 'admin'
                ? 'bg-white text-stone-900 shadow-xs'
                : 'text-stone-600 hover:text-stone-900'
            }`}
          >
            Admin
          </button>
        </nav>
      </div>
    </header>
  );
}
