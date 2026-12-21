import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Check,
  Share2,
  X
} from 'lucide-react';
import { Article } from '../types/editorial';
import { EditorialImage } from './EditorialImage';

interface ArticleReaderProps {
  article: Article;
  isSaved: boolean;
  onToggleSave: (articleId: string) => void;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
  hasPrev: boolean;
  hasNext: boolean;
  onViewCreator?: (query: { name?: string; handle?: string; role?: string }) => void;
}

export function ArticleReader({
  article,
  isSaved,
  onToggleSave,
  onClose,
  onNavigate,
  hasPrev,
  hasNext,
  onViewCreator
}: ArticleReaderProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);
  const [largeText, setLargeText] = useState(false);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (el) {
      el.scrollTop = 0;
    }
    setProgress(0);
    setCopied(false);
  }, [article.id]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && hasNext) {
        onNavigate('next');
      } else if (event.key === 'ArrowLeft' && hasPrev) {
        onNavigate('prev');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [onClose, onNavigate, hasPrev, hasNext]);

  const handleScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const total = el.scrollHeight - el.clientHeight;
    if (total <= 0) {
      setProgress(100);
      return;
    }
    setProgress(Math.min(100, Math.max(0, (el.scrollTop / total) * 100)));
  };

  const handleShare = async () => {
    const shareText = `${article.title} — THE DAILY`;
    try {
      await navigator.clipboard.writeText(shareText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#111110]/65 dark:bg-black/80 backdrop-blur-sm flex justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reader-article-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[1040px] h-full sm:rounded-2xl overflow-hidden bg-[#F4F3EE] dark:bg-[#0C0C0D] border-0 sm:border sm:border-[#111110] dark:sm:border-[#2D2D31] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky reader top bar */}
        <div className="shrink-0 h-14 px-3.5 sm:px-8 flex items-center justify-between gap-2 sm:gap-4 border-b border-[#111110] dark:border-[#2D2D31] bg-[#FFFFFF] dark:bg-[#141416]">
          <div className="flex items-center gap-1.5 sm:gap-2 text-xs text-[#55544E] dark:text-[#9C9CA3] min-w-0 truncate font-medium">
            <span className="font-bold text-[#111110] dark:text-[#D4D4D8] shrink-0">{article.section}</span>
            <span aria-hidden="true" className="hidden sm:inline">/</span>
            <span className="hidden sm:inline truncate">{article.kicker}</span>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => setLargeText((prev) => !prev)}
              className="px-2.5 py-1.5 text-xs font-semibold rounded-lg text-[#4B4A45] dark:text-[#B4B4BC] hover:bg-[#EBEAE2] dark:hover:bg-[#1F1F23] border border-[#111110]/20 dark:border-[#2D2D31] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              aria-label="Toggle reading text size"
            >
              <span className="sm:hidden">{largeText ? 'A' : 'A+'}</span>
              <span className="hidden sm:inline">{largeText ? 'Standard text' : 'Larger text'}</span>
            </button>

            <button
              type="button"
              onClick={() => onToggleSave(article.id)}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                isSaved
                  ? 'bg-[#111110] border-[#111110] text-white dark:bg-white dark:border-white dark:text-[#0C0C0D]'
                  : 'border-[#111110]/20 dark:border-[#2D2D31] text-[#4B4A45] dark:text-[#B4B4BC] hover:bg-[#EBEAE2] dark:hover:bg-[#1F1F23]'
              }`}
            >
              <Bookmark className="w-3.5 h-3.5" fill={isSaved ? 'currentColor' : 'none'} />
              <span className="hidden sm:inline">{isSaved ? 'Saved' : 'Save'}</span>
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-semibold rounded-lg border border-[#111110]/20 dark:border-[#2D2D31] text-[#4B4A45] dark:text-[#B4B4BC] hover:bg-[#EBEAE2] dark:hover:bg-[#1F1F23] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#111110] dark:text-[#D4D4D8]" /> : <Share2 className="w-3.5 h-3.5" />}
              <span className="hidden sm:inline">{copied ? 'Copied' : 'Share'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close article reader"
              className="p-2 min-w-[36px] min-h-[36px] rounded-lg flex items-center justify-center text-[#111110] dark:text-[#F4F3EE] hover:bg-[#EBEAE2] dark:hover:bg-[#1F1F23] transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Vibrant chartreuse reading progress bar */}
        <div className="shrink-0 h-[3px] w-full bg-[#111110]/10 dark:bg-[#2D2D31]">
          <div
            className="h-full bg-[#111110] dark:bg-white transition-transform duration-150 origin-left"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>

        {/* Scrollable editorial body */}
        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="flex-1 overflow-y-auto px-5 sm:px-10 lg:px-14 py-10 sm:py-12"
        >
          <article className="max-w-[900px] mx-auto">
            <header className="max-w-[720px] mx-auto mb-10">
              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#55544E] dark:text-[#9C9CA3] mb-4">
                <span>{article.location}</span>
                <span aria-hidden="true">/</span>
                <span className="tabular-nums">{article.date}</span>
                <span aria-hidden="true">/</span>
                <span>{article.readTime}</span>
              </div>

              <h1
                id="reader-article-title"
                className="font-display text-3xl sm:text-4xl lg:text-[46px] font-extrabold leading-[1.06] tracking-[-0.03em] text-[#111110] dark:text-[#F4F3EE] headline-balance"
              >
                {article.title}
              </h1>

              <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#4B4A45] dark:text-[#B8B8C0]">
                {article.deck}
              </p>

              <div className="mt-6 pt-5 border-t border-[#111110]/15 dark:border-[#2D2D31] flex items-center gap-2 text-xs text-[#55544E] dark:text-[#9C9CA3]">
                {onViewCreator ? (
                  <button
                    type="button"
                    onClick={() =>
                      onViewCreator({
                        name: article.author,
                        handle: article.authorHandle,
                        role: article.authorRole
                      })
                    }
                    className="font-bold text-[#111110] dark:text-[#F4F3EE] hover:underline cursor-pointer"
                  >
                    {article.author}
                  </button>
                ) : (
                  <span className="font-bold text-[#111110] dark:text-[#F4F3EE]">{article.author}</span>
                )}
                <span aria-hidden="true">—</span>
                <span>{article.authorRole}</span>
              </div>
            </header>

            {article.image && (
              <figure className="mb-12">
                <div className="rounded-xl overflow-hidden border border-[#111110] dark:border-[#2D2D31]">
                  <EditorialImage
                    src={article.image}
                    alt={article.imageAlt || article.title}
                    title={article.title}
                    aspectClass="aspect-[16/9]"
                    loading="eager"
                  />
                </div>
                {article.figureCaption && (
                  <figcaption className="mt-3 text-xs font-mono text-[#55544E] dark:text-[#9C9CA3]">
                    {article.figureCaption}
                  </figcaption>
                )}
              </figure>
            )}

            {/* Asymmetric 70/30 reading canvas with key notes */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
              <div
                className={`lg:col-span-8 max-w-[65ch] ${
                  largeText ? 'text-[19px] leading-[1.8]' : 'text-[16px] leading-[1.75]'
                } text-[#1F1F1D] dark:text-[#E7E6E1] space-y-6`}
              >
                {article.paragraphs.map((paragraph, index) => (
                  <div key={index}>
                    <p
                      className={
                        index === 0
                          ? 'editorial-drop-cap text-[#111110] dark:text-[#F4F3EE]'
                          : ''
                      }
                    >
                      {paragraph}
                    </p>

                    {index === 1 && (
                      <blockquote className="my-10 p-6 sm:p-8 rounded-xl bg-[#FFFFFF] dark:bg-[#151517] border border-[#111110] dark:border-[#2D2D31]">
                        <p className="font-display text-xl sm:text-2xl font-bold leading-tight tracking-[-0.02em] text-[#111110] dark:text-[#F4F3EE] headline-balance">
                          “{article.pullQuote.text}”
                        </p>
                        <footer className="mt-4 text-xs font-mono text-[#55544E] dark:text-[#9C9CA3]">
                          — {article.pullQuote.attribution}
                        </footer>
                      </blockquote>
                    )}
                  </div>
                ))}
              </div>

              <aside className="lg:col-span-4">
                <div className="p-6 rounded-xl bg-[#FFFFFF] dark:bg-[#151517] border border-[#111110] dark:border-[#2D2D31]">
                  <h2 className="font-display text-base font-bold text-[#111110] dark:text-[#F4F3EE] mb-5">
                    Key Numbers &amp; Notes
                  </h2>
                  <dl className="space-y-4">
                    {article.marginNotes.map((note) => (
                      <div
                        key={note.label}
                        className="pb-4 border-b last:border-b-0 last:pb-0 border-[#111110]/15 dark:border-[#2D2D31]"
                      >
                        <dt className="text-xs font-bold text-[#111110] dark:text-[#D4D4D8] mb-1">
                          {note.label}
                        </dt>
                        <dd className="text-sm leading-relaxed text-[#4B4A45] dark:text-[#B8B8C0]">
                          {note.text}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </aside>
            </div>

            {/* Next / Previous dispatch footer */}
            <nav
              aria-label="Article navigation"
              className="mt-14 pt-8 border-t border-[#111110]/15 dark:border-[#2D2D31] flex items-center justify-between gap-4"
            >
              <button
                type="button"
                onClick={() => onNavigate('prev')}
                disabled={!hasPrev}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#111110]/20 dark:border-[#2D2D31] text-sm font-semibold text-[#111110] dark:text-[#F4F3EE] hover:bg-[#111110] hover:border-[#111110] hover:text-white dark:hover:bg-white dark:hover:text-[#0C0C0D] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Previous</span>
              </button>

              <button
                type="button"
                onClick={() => onNavigate('next')}
                disabled={!hasNext}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#111110]/20 dark:border-[#2D2D31] text-sm font-semibold text-[#111110] dark:text-[#F4F3EE] hover:bg-[#111110] hover:border-[#111110] hover:text-white dark:hover:bg-white dark:hover:text-[#0C0C0D] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
              >
                <span>Next story</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </nav>
          </article>
        </div>
      </div>
    </div>
  );
}
