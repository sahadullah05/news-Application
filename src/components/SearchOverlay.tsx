import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Search, X } from 'lucide-react';
import { Article } from '../types/editorial';

interface SearchOverlayProps {
  articles: Article[];
  onClose: () => void;
  onSelectArticle: (article: Article) => void;
}

export function SearchOverlay({
  articles,
  onClose,
  onSelectArticle
}: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    inputRef.current?.focus();
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const results = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return articles.slice(0, 6);
    return articles.filter((a) =>
      [a.title, a.deck, a.author, a.section, a.kicker, a.location]
        .join(' ')
        .toLowerCase()
        .includes(trimmed)
    );
  }, [articles, query]);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#111110]/60 dark:bg-black/75 backdrop-blur-sm flex items-start justify-center pt-16 sm:pt-24 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Search archive"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[680px] rounded-2xl overflow-hidden bg-[#FFFFFF] dark:bg-[#151517] border border-[#111110] dark:border-[#2D2D31] shadow-[6px_6px_0px_#111110] dark:shadow-[6px_6px_0px_rgba(255,255,255,0.14)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[#111110] dark:border-[#2D2D31] bg-[#F4F3EE] dark:bg-[#121214]">
          <Search className="w-4 h-4 text-[#111110] dark:text-white shrink-0" strokeWidth={2.25} />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search stories, authors, topics, or cities..."
            className="w-full bg-transparent text-sm sm:text-base font-medium text-[#111110] dark:text-[#F4F3EE] placeholder:text-[#76756F] dark:placeholder:text-[#6E6E77] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 rounded-lg text-[#55544E] dark:text-[#9C9CA3] hover:bg-[#EBEAE2] dark:hover:bg-[#1F1F23] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto px-5 py-3">
          {results.length === 0 ? (
            <div className="py-12 text-center">
              <p className="font-display text-xl font-bold text-[#111110] dark:text-[#F4F3EE]">
                No stories found
              </p>
              <p className="mt-1 text-xs text-[#55544E] dark:text-[#9C9CA3]">
                Try searching for World, Business, Science, or Culture.
              </p>
            </div>
          ) : (
            <ul className="divide-y divide-[#111110]/12 dark:divide-[#2D2D31]">
              {results.map((article) => (
                <li key={article.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onSelectArticle(article);
                      onClose();
                    }}
                    className="w-full py-4 text-left flex items-start justify-between gap-4 group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111110] rounded-lg"
                  >
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#55544E] dark:text-[#9C9CA3] mb-1">
                        <span className="font-bold text-[#111110] dark:text-[#D4D4D8]">{article.section}</span>
                        <span aria-hidden="true">/</span>
                        <span>{article.kicker}</span>
                        <span aria-hidden="true">/</span>
                        <span className="font-mono tabular-nums">{article.date}</span>
                      </div>
                      <p className="font-display text-base sm:text-lg font-bold tracking-[-0.015em] text-[#111110] dark:text-[#F4F3EE] group-hover:text-[#525252] dark:group-hover:text-white transition-colors">
                        {article.title}
                      </p>
                      <p className="mt-1 text-xs text-[#55544E] dark:text-[#9C9CA3]">
                        By {article.author} · {article.readTime}
                      </p>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-[#76756F] shrink-0 mt-1 group-hover:text-[#111110] dark:group-hover:text-white transition-colors" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
