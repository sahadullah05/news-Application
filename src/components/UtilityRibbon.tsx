import { Bookmark, Code2, Moon, Search, Sun } from 'lucide-react';
import { FilterView } from '../types/editorial';

interface UtilityRibbonProps {
  savedCount: number;
  activeView: FilterView;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenSearch: () => void;
  onToggleSavedView: () => void;
  onOpenCodeHub: () => void;
}

export function UtilityRibbon({
  savedCount,
  activeView,
  theme,
  onToggleTheme,
  onOpenSearch,
  onToggleSavedView,
  onOpenCodeHub
}: UtilityRibbonProps) {
  return (
    <div className="border-b border-[#111110]/15 dark:border-[#2D2D31] bg-[#EBEAE2] dark:bg-[#121214]">
      <div className="max-w-[1280px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-2 sm:py-2.5 flex flex-wrap items-center justify-between gap-y-1.5 gap-x-4 text-[11px] sm:text-xs text-[#4B4A45] dark:text-[#A3A3AA]">
        <div className="flex items-center gap-1.5 sm:gap-2 font-mono tabular-nums tracking-tight font-medium min-w-0">
          <span className="truncate">Mon, Dec 21, 2026</span>
          <span aria-hidden="true" className="hidden sm:inline">/</span>
          <span className="hidden sm:inline">Morning Drop</span>
          <span aria-hidden="true" className="hidden md:inline">/</span>
          <span className="hidden md:inline">Issue 355</span>
        </div>

        <div className="flex items-center gap-3.5 sm:gap-5 font-medium shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center gap-1.5 hover:text-[#111110] dark:hover:text-[#F4F3EE] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111110] rounded-sm"
          >
            <Search className="w-3.5 h-3.5" strokeWidth={2} />
            <span>Search</span>
          </button>

          <button
            type="button"
            onClick={onToggleSavedView}
            className={`inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111110] rounded-sm ${
              activeView === 'Saved'
                ? 'text-[#111110] dark:text-[#D4D4D8] font-semibold'
                : 'hover:text-[#111110] dark:hover:text-[#F4F3EE]'
            }`}
          >
            <Bookmark
              className="w-3.5 h-3.5"
              strokeWidth={2}
              fill={activeView === 'Saved' ? 'currentColor' : 'none'}
            />
            <span className="tabular-nums">Saved ({savedCount})</span>
          </button>

          <button
            type="button"
            onClick={onOpenCodeHub}
            className="inline-flex items-center gap-1.5 hover:text-[#111110] dark:hover:text-[#F4F3EE] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111110] rounded-sm"
          >
            <Code2 className="w-3.5 h-3.5" strokeWidth={2} />
            <span className="hidden sm:inline">Code Hub</span>
            <span className="sm:hidden">Code</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} theme`}
            className="inline-flex items-center gap-1.5 hover:text-[#111110] dark:hover:text-[#F4F3EE] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111110] rounded-sm"
          >
            {theme === 'light' ? (
              <>
                <Moon className="w-3.5 h-3.5" strokeWidth={2} />
                <span>Dark</span>
              </>
            ) : (
              <>
                <Sun className="w-3.5 h-3.5" strokeWidth={2} />
                <span>Light</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
