import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Heart,
  Link2,
  MessageCircle,
  Pause,
  Play,
  Plus,
  Send,
  Share2,
  Volume2,
  VolumeX,
  X
} from 'lucide-react';
import { Article, ShortVideo, UserAccount } from '../types/editorial';

interface ShortsFeedProps {
  shorts: ShortVideo[];
  activeShortId: string | null;
  articles: Article[];
  user: UserAccount | null;
  likedShortIds: string[];
  followingIds: string[];
  onSelectShortId: (id: string) => void;
  onToggleLike: (shortId: string) => void;
  onToggleFollow: (creatorId: string) => void;
  onAddComment: (shortId: string, text: string) => void;
  onOpenArticle: (article: Article) => void;
  onOpenCreateShort: () => void;
  onOpenAuth: () => void;
  onViewCreator: (query: { id?: string; name?: string; handle?: string }) => void;
}

export function ShortsFeed({
  shorts,
  activeShortId,
  articles,
  user,
  likedShortIds,
  followingIds,
  onSelectShortId,
  onToggleLike,
  onToggleFollow,
  onAddComment,
  onOpenArticle,
  onOpenCreateShort,
  onOpenAuth,
  onViewCreator
}: ShortsFeedProps) {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const currentIndex = Math.max(
    0,
    shorts.findIndex((s) => s.id === activeShortId)
  );
  const currentShort = shorts[currentIndex] || shorts[0];

  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);
  const [commentText, setCommentText] = useState('');
  const [activePanel, setActivePanel] = useState<'none' | 'comments' | 'share'>('none');
  const [copiedAction, setCopiedAction] = useState<'link' | 'caption' | null>(null);

  const scrollToIndex = (index: number) => {
    const el = scrollerRef.current;
    if (!el || index < 0 || index >= shorts.length) return;
    el.scrollTo({
      top: index * el.clientHeight,
      behavior: 'smooth'
    });
    onSelectShortId(shorts[index].id);
  };

  useEffect(() => {
    const el = scrollerRef.current;
    if (!el) return;
    const targetTop = currentIndex * el.clientHeight;
    if (Math.abs(el.scrollTop - targetTop) > 10) {
      el.scrollTo({ top: targetTop, behavior: 'smooth' });
    }
    setProgress(0);
    setPlaying(true);
    setCopiedAction(null);
  }, [currentIndex, currentShort?.id]);

  useEffect(() => {
    if (!playing || !currentShort || currentShort.videoUrl) return;
    const timer = window.setInterval(() => {
      setProgress((prev) => (prev >= 100 ? 0 : prev + 1.2));
    }, 180);
    return () => window.clearInterval(timer);
  }, [playing, currentShort]);

  useEffect(() => {
    shorts.forEach((s) => {
      if (!s.videoUrl) return;
      const vid = videoRefs.current[s.id];
      if (!vid) return;
      vid.muted = muted;
      if (s.id === currentShort?.id && playing) {
        vid.play().catch(() => {
          // Ignore autoplay restrictions
        });
      } else {
        vid.pause();
      }
    });
  }, [shorts, currentShort?.id, playing, muted]);

  useEffect(() => {
    const handleResize = () => {
      const el = scrollerRef.current;
      if (!el || el.clientHeight === 0) return;
      el.scrollTo({ top: currentIndex * el.clientHeight, behavior: 'auto' });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [currentIndex]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement)?.tagName)) return;
      if (e.key === 'Escape' && activePanel !== 'none') {
        setActivePanel('none');
      } else if (e.key === ' ') {
        e.preventDefault();
        setPlaying((p) => !p);
      } else if (e.key === 'm' || e.key === 'M') {
        setMuted((m) => !m);
      } else if (e.key === 'ArrowDown' && currentIndex < shorts.length - 1) {
        e.preventDefault();
        scrollToIndex(currentIndex + 1);
      } else if (e.key === 'ArrowUp' && currentIndex > 0) {
        e.preventDefault();
        scrollToIndex(currentIndex - 1);
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  });

  if (!currentShort) {
    return null;
  }

  const handleContainerScroll = () => {
    const el = scrollerRef.current;
    if (!el || el.clientHeight === 0) return;
    const idx = Math.round(el.scrollTop / el.clientHeight);
    if (idx >= 0 && idx < shorts.length && shorts[idx].id !== currentShort.id) {
      onSelectShortId(shorts[idx].id);
    }
  };

  const handleCommentSubmit = (event: FormEvent) => {
    event.preventDefault();
    if (!user) {
      onOpenAuth();
      return;
    }
    if (!commentText.trim()) return;
    onAddComment(currentShort.id, commentText.trim());
    setCommentText('');
  };

  const handleCopy = async (kind: 'link' | 'caption') => {
    const text =
      kind === 'link'
        ? `${window.location.origin}/#short-${currentShort.id}`
        : `${currentShort.headline} — ${currentShort.caption}`;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Visual feedback fallback
    }
    setCopiedAction(kind);
    setTimeout(() => setCopiedAction(null), 1800);
  };

  const togglePanel = (panel: 'comments' | 'share') => {
    setActivePanel((prev) => (prev === panel ? 'none' : panel));
  };

  return (
    <section className="w-full max-w-[1100px] mx-auto px-3 sm:px-8 py-2 sm:py-3 flex-1 min-h-0 flex flex-col">
      <div className="shrink-0 flex items-center justify-between gap-3 mb-2">
        <div className="min-w-0">
          <h1 className="font-display text-xl sm:text-2xl font-extrabold leading-tight tracking-[-0.03em] text-[#111110] dark:text-[#F4F3EE]">
            Shorts
          </h1>
          <p className="hidden sm:block text-xs text-[#55544E] dark:text-[#9C9CA3] truncate">
            Swipe or scroll up and down. Tap icons to like, comment, or share.
          </p>
        </div>
        <button
          type="button"
          onClick={user ? onOpenCreateShort : onOpenAuth}
          className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-bold rounded-lg bg-[#111110] hover:bg-[#2B2B2A] text-white border border-[#111110] dark:bg-white dark:hover:bg-[#E5E5E5] dark:text-[#0C0C0D] dark:border-white transition-all whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" strokeWidth={2.5} />
          <span className="sm:hidden">Create</span>
          <span className="hidden sm:inline">Create Short Video</span>
        </button>
      </div>

      {/* Centered vertical swipe reel + desktop arrow buttons + on-demand Comment/Share drawer */}
      <div className="flex-1 min-h-0 flex items-center justify-center gap-3 sm:gap-5 pb-2.5 sm:pb-3 pr-1.5 sm:pr-2">
        <div className="w-full sm:w-auto h-full max-h-[700px] 2xl:max-h-[780px] flex items-center justify-center gap-3 sm:gap-4 min-w-0 min-h-0 max-w-full">
          <div className="relative w-full max-w-[420px] sm:w-auto sm:min-w-[290px] h-full max-h-full sm:aspect-[9/16] min-h-0 rounded-2xl overflow-hidden bg-[#111110] border-2 border-[#111110] dark:border-[#2D2D31] shadow-[4px_4px_0px_#111110] dark:shadow-[4px_4px_0px_rgba(255,255,255,0.14)]">
            <div
              ref={scrollerRef}
              onScroll={handleContainerScroll}
              className="w-full h-full overflow-y-scroll snap-y snap-mandatory scroll-smooth overscroll-y-contain [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              {shorts.map((item) => {
                const liked = likedShortIds.includes(item.id);
                const following = followingIds.includes(item.creatorId);
                const itemLinkedArticle = articles.find(
                  (a) => a.id === item.linkedArticleId
                );
                const isActive = item.id === currentShort.id;

                return (
                  <div
                    key={item.id}
                    className="group/reel relative w-full h-full snap-start shrink-0 overflow-hidden bg-[#111110]"
                  >
                    {item.videoUrl ? (
                      <video
                        ref={(el) => {
                          videoRefs.current[item.id] = el;
                        }}
                        src={item.videoUrl}
                        autoPlay={isActive}
                        muted={muted}
                        loop
                        playsInline
                        onTimeUpdate={(e) => {
                          if (!isActive) return;
                          const vid = e.currentTarget;
                          if (vid.duration > 0) {
                            setProgress((vid.currentTime / vid.duration) * 100);
                          }
                        }}
                        className="w-full h-full object-cover"
                      />
                    ) : item.coverImage ? (
                      <img
                        src={item.coverImage}
                        alt={item.headline}
                        className={`w-full h-full object-cover transition-transform duration-[12000ms] ease-linear ${
                          isActive && playing ? 'scale-110' : 'scale-100'
                        }`}
                      />
                    ) : (
                      <div
                        className={`w-full h-full bg-gradient-to-br ${item.accentGradient}`}
                      />
                    )}

                    {/* Scoped top & bottom gradients so the center video stays crisp and bright */}
                    <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black/55 to-transparent" />
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-t from-black/90 via-black/45 to-transparent" />

                    {/* Center tap target & Play / Pause button (positioned cleanly above bottom overlay) */}
                    <button
                      type="button"
                      onClick={() => setPlaying((p) => !p)}
                      aria-label={isActive && playing ? 'Pause video' : 'Play video'}
                      className="absolute inset-0 z-[4] flex items-center justify-center pb-14 cursor-pointer focus-visible:outline-none"
                    >
                      <span
                        className={`w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-black/55 backdrop-blur-sm border border-white/30 text-white flex items-center justify-center shadow-lg transition-all duration-200 ${
                          isActive && !playing
                            ? 'opacity-100 scale-100'
                            : 'opacity-0 scale-90 group-hover/reel:opacity-100 group-hover/reel:scale-100'
                        }`}
                      >
                        {isActive && playing ? (
                          <Pause className="w-5 h-5 sm:w-6 sm:h-6" fill="currentColor" />
                        ) : (
                          <Play className="w-5 h-5 sm:w-6 sm:h-6 ml-0.5" fill="currentColor" />
                        )}
                      </span>
                    </button>

                    {/* Top progress bar, mobile counter & Sound (Mute/Unmute) toggle */}
                    <div className="absolute top-3 left-3 right-3 flex items-center gap-2.5 z-10">
                      <div className="flex-1 h-1 bg-white/30 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-white transition-all duration-150"
                          style={{ width: isActive ? `${progress}%` : '0%' }}
                        />
                      </div>
                      <span className="sm:hidden text-[10px] font-mono tabular-nums font-bold text-white/90 bg-black/45 px-1.5 py-0.5 rounded">
                        {currentIndex + 1}/{shorts.length}
                      </span>
                      <button
                        type="button"
                        onClick={() => setMuted((m) => !m)}
                        aria-label={muted ? 'Unmute video' : 'Mute video'}
                        title={muted ? 'Sound On' : 'Mute'}
                        className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/55 text-white flex items-center justify-center hover:bg-black/80 shrink-0 cursor-pointer transition-colors"
                      >
                        {muted ? (
                          <VolumeX className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        ) : (
                          <Volume2 className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                        )}
                      </button>
                    </div>

                    {/* Ultra-compact bottom overlay hugged to bottom edge (clear of center Play button & right icons) */}
                    <div className="absolute inset-x-0 bottom-0 px-3 pb-2.5 pt-2 pr-14 sm:pr-16 text-white z-[5]">
                      <div className="flex items-center gap-1.5 mb-1 min-w-0">
                        <button
                          type="button"
                          onClick={() =>
                            onViewCreator({
                              id: item.creatorId,
                              name: item.creatorName,
                              handle: item.creatorHandle
                            })
                          }
                          className="flex items-center gap-1.5 min-w-0 text-left group cursor-pointer"
                        >
                          <div
                            className="w-5 h-5 rounded-full border border-white/90 flex items-center justify-center text-[9px] font-bold text-white shrink-0"
                            style={{ backgroundColor: item.avatarColor }}
                          >
                            {item.creatorName.slice(0, 1)}
                          </div>
                          <span className="text-[11px] font-bold leading-none truncate group-hover:underline">
                            {item.creatorHandle}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleFollow(item.creatorId)}
                          className={`px-1.5 py-0.5 text-[9.5px] font-bold leading-none rounded cursor-pointer transition-colors shrink-0 whitespace-nowrap ${
                            following
                              ? 'bg-white/20 text-white'
                              : 'bg-white text-[#111110]'
                          }`}
                        >
                          {following ? 'Following' : 'Follow'}
                        </button>
                      </div>

                      <h2 className="font-display text-[13px] sm:text-sm font-extrabold leading-tight tracking-[-0.015em] text-white line-clamp-2 drop-shadow-sm">
                        {item.headline}
                      </h2>

                      <div className="mt-1 flex items-center gap-1.5 min-w-0">
                        <p className="flex-1 min-w-0 text-[10.5px] leading-snug text-white/80 truncate">
                          {item.caption}
                        </p>
                        {itemLinkedArticle && (
                          <button
                            type="button"
                            onClick={() => onOpenArticle(itemLinkedArticle)}
                            aria-label="Read full story"
                            title="Read full story"
                            className="group/story inline-flex items-center justify-center h-6 rounded-full bg-white text-[#111110] px-1.5 hover:px-2.5 focus-visible:px-2.5 transition-all duration-200 shadow-sm cursor-pointer overflow-hidden shrink-0"
                          >
                            <span className="max-w-0 opacity-0 group-hover/story:max-w-[96px] group-hover/story:opacity-100 group-hover/story:mr-1 group-focus-visible/story:max-w-[96px] group-focus-visible/story:opacity-100 group-focus-visible/story:mr-1 text-[10px] font-bold leading-none whitespace-nowrap overflow-hidden transition-all duration-200">
                              Read full story
                            </span>
                            <ArrowUpRight className="w-3.5 h-3.5 shrink-0" strokeWidth={2.25} />
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Right vertical action buttons: Like, Comment, Share (compact for clear video) */}
                    <div className="absolute right-2 sm:right-3 bottom-2.5 sm:bottom-3.5 flex flex-col items-center gap-2 sm:gap-2.5 text-white z-10">
                      <button
                        type="button"
                        onClick={() => onToggleLike(item.id)}
                        className="flex flex-col items-center gap-0.5 cursor-pointer"
                        aria-label="Like short"
                      >
                        <span
                          className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-colors ${
                            liked
                              ? 'bg-white text-[#111110]'
                              : 'bg-black/55 hover:bg-black/75 text-white'
                          }`}
                        >
                          <Heart
                            className="w-4 h-4"
                            fill={liked ? 'currentColor' : 'none'}
                          />
                        </span>
                        <span className="text-[10px] font-mono tabular-nums font-bold drop-shadow">
                          {item.likes + (liked ? 1 : 0)}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => togglePanel('comments')}
                        className="flex flex-col items-center gap-0.5 cursor-pointer"
                        aria-label="Open comments"
                      >
                        <span
                          className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-colors ${
                            isActive && activePanel === 'comments'
                              ? 'bg-white text-[#111110]'
                              : 'bg-black/55 hover:bg-black/75 text-white'
                          }`}
                        >
                          <MessageCircle
                            className="w-4 h-4"
                            fill={
                              isActive && activePanel === 'comments'
                                ? 'currentColor'
                                : 'none'
                            }
                          />
                        </span>
                        <span className="text-[10px] font-mono tabular-nums font-bold drop-shadow">
                          {item.comments.length}
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => togglePanel('share')}
                        className="flex flex-col items-center gap-0.5 cursor-pointer"
                        aria-label="Open share options"
                      >
                        <span
                          className={`w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center transition-colors ${
                            isActive && activePanel === 'share'
                              ? 'bg-white text-[#111110]'
                              : 'bg-black/55 hover:bg-black/75 text-white'
                          }`}
                        >
                          <Share2 className="w-4 h-4" />
                        </span>
                        <span className="text-[10px] font-mono font-bold drop-shadow">
                          Share
                        </span>
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Mobile/Compact Overlay Sheet for Comments or Share */}
            {activePanel !== 'none' && (
              <div
                className="lg:hidden absolute inset-x-0 bottom-0 z-20 max-h-[70%] min-h-0 rounded-t-2xl bg-[#FFFFFF] dark:bg-[#151517] border-t-2 border-[#111110] dark:border-[#3A3A40] flex flex-col shadow-2xl"
              >
                <div className="shrink-0 px-5 py-3.5 border-b border-[#111110]/15 dark:border-[#2D2D31] flex items-center justify-between">
                  <h3 className="font-display text-base font-extrabold text-[#111110] dark:text-white">
                    {activePanel === 'comments'
                      ? `Comments (${currentShort.comments.length})`
                      : 'Share this Short'}
                  </h3>
                  <button
                    type="button"
                    onClick={() => setActivePanel('none')}
                    aria-label="Close panel"
                    className="p-1 text-[#55544E] dark:text-[#9C9CA3] cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {activePanel === 'comments' ? (
                  <>
                    <div className="flex-1 min-h-0 overflow-y-auto px-5 py-4 space-y-3.5">
                      {currentShort.comments.length === 0 ? (
                        <p className="text-xs text-center text-[#55544E] dark:text-[#9C9CA3] py-6">
                          No comments yet. Be the first!
                        </p>
                      ) : (
                        currentShort.comments.map((comment) => (
                          <div key={comment.id} className="flex items-start gap-2.5">
                            <div
                              className="w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold text-white shrink-0"
                              style={{ backgroundColor: comment.avatarColor }}
                            >
                              {comment.authorName.slice(0, 1)}
                            </div>
                            <div className="min-w-0 flex-1">
                              <div className="flex items-center gap-2 text-xs">
                                <span className="font-bold text-[#111110] dark:text-white">
                                  {comment.authorHandle}
                                </span>
                                <span className="font-mono text-[#76756F]">
                                  {comment.createdAt}
                                </span>
                              </div>
                              <p className="text-sm text-[#4B4A45] dark:text-[#C8C8CE]">
                                {comment.text}
                              </p>
                            </div>
                          </div>
                        ))
                      )}
                    </div>
                    <form
                      onSubmit={handleCommentSubmit}
                      className="shrink-0 p-3.5 border-t border-[#111110]/15 dark:border-[#2D2D31] flex items-center gap-2"
                    >
                      <input
                        type="text"
                        value={commentText}
                        onChange={(e) => setCommentText(e.target.value)}
                        placeholder={user ? 'Add a comment...' : 'Log in to comment...'}
                        className="flex-1 px-3 py-2 text-sm rounded-lg bg-[#F4F3EE] dark:bg-[#0C0C0D] border border-[#111110]/20 dark:border-[#3A3A40]"
                      />
                      <button
                        type="submit"
                        aria-label="Send comment"
                        className="p-2 rounded-lg bg-[#111110] text-white dark:bg-white dark:text-[#0C0C0D] cursor-pointer"
                      >
                        <Send className="w-4 h-4" />
                      </button>
                    </form>
                  </>
                ) : (
                  <div className="p-5 space-y-2.5">
                    <button
                      type="button"
                      onClick={() => handleCopy('link')}
                      className="w-full px-4 py-3 rounded-xl border border-[#111110]/20 dark:border-[#2D2D31] flex items-center justify-between text-sm font-bold text-[#111110] dark:text-white cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <Link2 className="w-4 h-4" />
                        {copiedAction === 'link' ? 'Link copied!' : 'Copy link'}
                      </span>
                      {copiedAction === 'link' && <Check className="w-4 h-4" />}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleCopy('caption')}
                      className="w-full px-4 py-3 rounded-xl border border-[#111110]/20 dark:border-[#2D2D31] flex items-center justify-between text-sm font-bold text-[#111110] dark:text-white cursor-pointer"
                    >
                      <span className="inline-flex items-center gap-2.5">
                        <Copy className="w-4 h-4" />
                        {copiedAction === 'caption' ? 'Caption copied!' : 'Copy headline & caption'}
                      </span>
                      {copiedAction === 'caption' && <Check className="w-4 h-4" />}
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Arrow-only vertical slide buttons (tablet/desktop; mobile uses native swipe) */}
          <div className="hidden sm:flex flex-col items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => scrollToIndex(currentIndex - 1)}
              disabled={currentIndex === 0}
              aria-label="Scroll up"
              className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#FFFFFF] dark:bg-[#151517] border border-[#111110] dark:border-[#2D2D31] text-[#111110] dark:text-white flex items-center justify-center hover:bg-[#111110] hover:text-white dark:hover:bg-white dark:hover:text-[#0C0C0D] disabled:opacity-25 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2.25} />
            </button>

            <span className="text-[11px] font-mono tabular-nums text-[#55544E] dark:text-[#9C9CA3]">
              {currentIndex + 1}/{shorts.length}
            </span>

            <button
              type="button"
              onClick={() => scrollToIndex(currentIndex + 1)}
              disabled={currentIndex === shorts.length - 1}
              aria-label="Scroll down"
              className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-[#FFFFFF] dark:bg-[#151517] border border-[#111110] dark:border-[#2D2D31] text-[#111110] dark:text-white flex items-center justify-center hover:bg-[#111110] hover:text-white dark:hover:bg-white dark:hover:text-[#0C0C0D] disabled:opacity-25 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              <ArrowDown className="w-4 h-4 sm:w-5 sm:h-5" strokeWidth={2.25} />
            </button>
          </div>
        </div>

        {/* Desktop On-Demand Side Drawer (ONLY opens when clicking Comment or Share) */}
        {activePanel !== 'none' && (
          <div className="hidden lg:flex w-[340px] xl:w-[360px] h-full max-h-[680px] min-h-0 rounded-2xl bg-[#FFFFFF] dark:bg-[#151517] border border-[#111110] dark:border-[#2D2D31] shadow-[5px_5px_0px_#111110] dark:shadow-[5px_5px_0px_rgba(255,255,255,0.14)] flex-col overflow-hidden shrink-0">
            <div className="shrink-0 p-5 border-b border-[#111110]/15 dark:border-[#2D2D31] flex items-start justify-between gap-3">
              <div>
                <p className="text-xs font-mono font-bold text-[#111110] dark:text-[#D4D4D8]">
                  {activePanel === 'comments'
                    ? `Comments (${currentShort.comments.length})`
                    : 'Share'}
                </p>
                <h3 className="mt-1 font-display text-base font-extrabold leading-snug text-[#111110] dark:text-[#F4F3EE] line-clamp-2">
                  {currentShort.headline}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActivePanel('none')}
                aria-label="Close drawer"
                className="p-1.5 rounded-lg text-[#55544E] dark:text-[#9C9CA3] hover:bg-[#F4F3EE] dark:hover:bg-[#1F1F23] cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {activePanel === 'comments' ? (
              <>
                <div className="flex-1 min-h-0 overflow-y-auto p-5 space-y-4">
                  {currentShort.comments.length === 0 ? (
                    <p className="text-sm text-[#55544E] dark:text-[#9C9CA3] py-10 text-center">
                      No comments yet. Drop the first reaction!
                    </p>
                  ) : (
                    currentShort.comments.map((comment) => (
                      <div key={comment.id} className="flex items-start gap-3">
                        <div
                          className="w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold text-white shrink-0"
                          style={{ backgroundColor: comment.avatarColor }}
                        >
                          {comment.authorName.slice(0, 1)}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-2 text-xs">
                            <span className="font-bold text-[#111110] dark:text-[#F4F3EE]">
                              {comment.authorHandle}
                            </span>
                            <span className="font-mono text-[#76756F]">
                              {comment.createdAt}
                            </span>
                          </div>
                          <p className="mt-0.5 text-sm leading-snug text-[#4B4A45] dark:text-[#C8C8CE]">
                            {comment.text}
                          </p>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <form
                  onSubmit={handleCommentSubmit}
                  className="shrink-0 p-4 border-t border-[#111110]/15 dark:border-[#2D2D31] flex items-center gap-2"
                >
                  <input
                    type="text"
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder={user ? 'Add a comment...' : 'Log in to comment...'}
                    className="flex-1 px-3.5 py-2.5 text-sm rounded-lg bg-[#F4F3EE] dark:bg-[#0C0C0D] border border-[#111110]/20 dark:border-[#3A3A40] text-[#111110] dark:text-[#F4F3EE] focus:outline-none focus:border-[#111110] dark:focus:border-white"
                  />
                  <button
                    type="submit"
                    aria-label="Send comment"
                    className="p-2.5 rounded-lg bg-[#111110] hover:bg-[#2B2B2A] text-white dark:bg-white dark:hover:bg-[#E5E5E5] dark:text-[#0C0C0D] border border-[#111110] dark:border-white cursor-pointer transition-colors"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </>
            ) : (
              <div className="p-5 space-y-3">
                <button
                  type="button"
                  onClick={() => handleCopy('link')}
                  className="w-full p-4 rounded-xl border border-[#111110]/20 dark:border-[#2D2D31] hover:border-[#111110] dark:hover:border-white flex items-center justify-between text-sm font-bold text-[#111110] dark:text-white transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Link2 className="w-4 h-4" />
                    {copiedAction === 'link' ? 'Link copied!' : 'Copy link'}
                  </span>
                  {copiedAction === 'link' && <Check className="w-4 h-4" />}
                </button>

                <button
                  type="button"
                  onClick={() => handleCopy('caption')}
                  className="w-full p-4 rounded-xl border border-[#111110]/20 dark:border-[#2D2D31] hover:border-[#111110] dark:hover:border-white flex items-center justify-between text-sm font-bold text-[#111110] dark:text-white transition-colors cursor-pointer"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <Copy className="w-4 h-4" />
                    {copiedAction === 'caption'
                      ? 'Copied!'
                      : 'Copy headline & caption'}
                  </span>
                  {copiedAction === 'caption' && <Check className="w-4 h-4" />}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
