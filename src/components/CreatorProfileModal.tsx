import { useEffect, useState } from 'react';
import {
  Check,
  FileText,
  Film,
  MapPin,
  MessageCircle,
  MessageSquare,
  UserCheck,
  UserPlus,
  X
} from 'lucide-react';
import {
  Article,
  CreatorSummary,
  DebateTopic,
  ShortVideo
} from '../types/editorial';
import { EditorialImage } from './EditorialImage';

interface CreatorProfileModalProps {
  creator: CreatorSummary;
  articles: Article[];
  shorts: ShortVideo[];
  debates: DebateTopic[];
  isSelf: boolean;
  isFollowing: boolean;
  isAdded: boolean;
  onToggleFollow: (creatorId: string) => void;
  onToggleAdd: (creatorId: string) => void;
  onMessage: (creator: CreatorSummary) => void;
  onOpenArticle: (article: Article) => void;
  onOpenShort: (shortId: string) => void;
  onOpenDebate: (debateId: string) => void;
  onClose: () => void;
}

type CreatorTab = 'articles' | 'shorts' | 'debates';

export function CreatorProfileModal({
  creator,
  articles,
  shorts,
  debates,
  isSelf,
  isFollowing,
  isAdded,
  onToggleFollow,
  onToggleAdd,
  onMessage,
  onOpenArticle,
  onOpenShort,
  onOpenDebate,
  onClose
}: CreatorProfileModalProps) {
  const [tab, setTab] = useState<CreatorTab>('articles');

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const lowerName = creator.name.toLowerCase();
  const lowerHandle = creator.handle.toLowerCase();

  const creatorArticles = articles.filter(
    (a) =>
      a.authorId === creator.id ||
      a.author.toLowerCase() === lowerName ||
      a.authorHandle?.toLowerCase() === lowerHandle
  );
  const creatorShorts = shorts.filter(
    (s) =>
      s.creatorId === creator.id ||
      s.creatorName.toLowerCase() === lowerName ||
      s.creatorHandle.toLowerCase() === lowerHandle
  );
  const creatorDebates = debates.filter(
    (d) =>
      d.creatorId === creator.id ||
      d.authorName.toLowerCase() === lowerName ||
      d.authorHandle.toLowerCase() === lowerHandle
  );

  const initials = creator.name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const followerCount = creator.followers + (isFollowing ? 1 : 0);

  return (
    <div
      className="fixed inset-0 z-50 bg-[#111110]/65 dark:bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="creator-profile-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[760px] max-h-[90vh] flex flex-col overflow-hidden rounded-2xl bg-[#FFFFFF] dark:bg-[#151517] border border-[#111110] dark:border-[#2D2D31] shadow-[6px_6px_0px_#111110] dark:shadow-[6px_6px_0px_rgba(255,255,255,0.14)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="shrink-0 px-6 py-4 border-b border-[#111110]/15 dark:border-[#2D2D31] flex items-center justify-between">
          <p className="text-xs font-mono font-bold text-[#55544E] dark:text-[#9C9CA3]">
            Creator Profile
          </p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile"
            className="p-1.5 rounded-lg text-[#55544E] dark:text-[#9C9CA3] hover:bg-[#EBEAE2] dark:hover:bg-[#1F1F23] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-8">
          <div className="flex flex-col sm:flex-row sm:items-start gap-5">
            <div
              className="w-20 h-20 rounded-full border-2 border-[#111110] dark:border-white overflow-hidden flex items-center justify-center font-display text-2xl font-extrabold text-white shrink-0"
              style={{ backgroundColor: creator.avatarColor }}
            >
              {creator.avatarUrl ? (
                <img
                  src={creator.avatarUrl}
                  alt={creator.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                initials
              )}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div className="min-w-0">
                  <h2
                    id="creator-profile-title"
                    className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] text-[#111110] dark:text-[#F4F3EE]"
                  >
                    {creator.name}
                  </h2>
                  <p className="text-sm font-mono text-[#55544E] dark:text-[#9C9CA3]">
                    {creator.handle} · {creator.role}
                  </p>
                </div>

                {!isSelf && (
                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => onToggleFollow(creator.id)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-lg border transition-colors cursor-pointer ${
                        isFollowing
                          ? 'bg-[#EBEAE2] border-[#111110]/30 text-[#111110] dark:bg-[#242429] dark:border-[#3A3A40] dark:text-white'
                          : 'bg-[#111110] border-[#111110] text-white dark:bg-white dark:border-white dark:text-[#0C0C0D] hover:opacity-90'
                      }`}
                    >
                      {isFollowing ? (
                        <Check className="w-3.5 h-3.5" strokeWidth={2.5} />
                      ) : (
                        <UserPlus className="w-3.5 h-3.5" strokeWidth={2.2} />
                      )}
                      <span>{isFollowing ? 'Following' : 'Follow'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleAdd(creator.id)}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-lg border transition-colors cursor-pointer ${
                        isAdded
                          ? 'bg-[#111110] border-[#111110] text-white dark:bg-white dark:border-white dark:text-[#0C0C0D]'
                          : 'bg-transparent border-[#111110] dark:border-[#3A3A40] text-[#111110] dark:text-white hover:bg-[#EBEAE2] dark:hover:bg-[#1F1F23]'
                      }`}
                    >
                      {isAdded ? (
                        <UserCheck className="w-3.5 h-3.5" strokeWidth={2.2} />
                      ) : (
                        <UserPlus className="w-3.5 h-3.5" strokeWidth={2.2} />
                      )}
                      <span>{isAdded ? 'Added' : 'Add'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => onMessage(creator)}
                      aria-label={`Message ${creator.name}`}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-lg border border-[#111110]/25 dark:border-[#3A3A40] text-[#111110] dark:text-white hover:bg-[#EBEAE2] dark:hover:bg-[#1F1F23] cursor-pointer"
                    >
                      <MessageCircle className="w-3.5 h-3.5" />
                      <span>Message</span>
                    </button>
                  </div>
                )}
              </div>

              {creator.bio && (
                <p className="mt-3 text-sm leading-relaxed text-[#4B4A45] dark:text-[#B8B8C0]">
                  {creator.bio}
                </p>
              )}

              {creator.tags && creator.tags.length > 0 && (
                <div className="mt-2.5 flex flex-wrap items-center gap-1.5">
                  {creator.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 text-[11px] font-mono font-semibold rounded-md bg-[#F4F3EE] dark:bg-[#1E1E22] border border-[#111110]/20 dark:border-[#3A3A40] text-[#111110] dark:text-[#E4E4E7]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}

              {creator.location && (
                <p className="mt-2 inline-flex items-center gap-1 text-xs font-mono text-[#76756F] dark:text-[#8E8E98]">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{creator.location}</span>
                </p>
              )}
            </div>
          </div>

          {/* Stats row */}
          <div className="mt-6 pt-5 border-t border-[#111110]/15 dark:border-[#2D2D31] grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            {[
              { label: 'Followers', value: followerCount.toLocaleString() },
              { label: 'Articles', value: creatorArticles.length },
              { label: 'Shorts', value: creatorShorts.length },
              { label: 'Debates', value: creatorDebates.length }
            ].map((s) => (
              <div key={s.label}>
                <p className="font-display text-xl sm:text-2xl font-extrabold tabular-nums text-[#111110] dark:text-[#F4F3EE]">
                  {s.value}
                </p>
                <p className="text-[11px] font-mono text-[#55544E] dark:text-[#9C9CA3]">
                  {s.label}
                </p>
              </div>
            ))}
          </div>

          {/* Content tabs */}
          <div className="mt-7 flex items-center gap-2 border-b-2 border-[#111110] dark:border-[#2D2D31] pb-3 overflow-x-auto">
            {(
              [
                { id: 'articles', label: `Articles (${creatorArticles.length})`, icon: FileText },
                { id: 'shorts', label: `Shorts (${creatorShorts.length})`, icon: Film },
                { id: 'debates', label: `Debates (${creatorDebates.length})`, icon: MessageSquare }
              ] as const
            ).map((item) => {
              const Icon = item.icon;
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-lg border whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#111110] border-[#111110] text-white dark:bg-white dark:border-white dark:text-[#0C0C0D]'
                      : 'bg-transparent border-[#111110]/20 dark:border-[#2D2D31] text-[#55544E] dark:text-[#9C9CA3] hover:text-[#111110] dark:hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-5">
            {tab === 'articles' &&
              (creatorArticles.length === 0 ? (
                <p className="text-sm text-center text-[#55544E] dark:text-[#9C9CA3] py-8">
                  No published articles yet.
                </p>
              ) : (
                <div className="space-y-3">
                  {creatorArticles.map((article) => (
                    <button
                      key={article.id}
                      type="button"
                      onClick={() => {
                        onOpenArticle(article);
                        onClose();
                      }}
                      className="w-full text-left p-4 rounded-xl bg-[#F4F3EE] dark:bg-[#0C0C0D] border border-[#111110]/15 dark:border-[#2D2D31] hover:border-[#111110] dark:hover:border-white transition-colors cursor-pointer"
                    >
                      <p className="text-[11px] font-mono text-[#55544E] dark:text-[#9C9CA3]">
                        {article.section} · {article.region || 'Worldwide'} · {article.date}
                      </p>
                      <h3 className="mt-1 font-display text-base font-extrabold text-[#111110] dark:text-[#F4F3EE]">
                        {article.title}
                      </h3>
                    </button>
                  ))}
                </div>
              ))}

            {tab === 'shorts' &&
              (creatorShorts.length === 0 ? (
                <p className="text-sm text-center text-[#55544E] dark:text-[#9C9CA3] py-8">
                  No short videos posted yet.
                </p>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                  {creatorShorts.map((short) => (
                    <button
                      key={short.id}
                      type="button"
                      onClick={() => {
                        onOpenShort(short.id);
                        onClose();
                      }}
                      className="relative aspect-[9/16] rounded-xl overflow-hidden border border-[#111110] dark:border-[#2D2D31] text-left cursor-pointer bg-[#111110]"
                    >
                      {short.coverImage ? (
                        <EditorialImage
                          src={short.coverImage}
                          alt={short.headline}
                          aspectClass="w-full h-full"
                        />
                      ) : (
                        <div className={`w-full h-full bg-gradient-to-br ${short.accentGradient}`} />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent p-3 flex flex-col justify-end">
                        <span className="text-[10px] font-mono text-white/80">
                          {short.duration}
                        </span>
                        <p className="mt-0.5 font-display text-xs font-bold text-white line-clamp-3">
                          {short.headline}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              ))}

            {tab === 'debates' &&
              (creatorDebates.length === 0 ? (
                <p className="text-sm text-center text-[#55544E] dark:text-[#9C9CA3] py-8">
                  No debates started yet.
                </p>
              ) : (
                <div className="space-y-3">
                  {creatorDebates.map((debate) => (
                    <button
                      key={debate.id}
                      type="button"
                      onClick={() => {
                        onOpenDebate(debate.id);
                        onClose();
                      }}
                      className="w-full text-left p-4 rounded-xl bg-[#F4F3EE] dark:bg-[#0C0C0D] border border-[#111110]/15 dark:border-[#2D2D31] hover:border-[#111110] dark:hover:border-white transition-colors cursor-pointer"
                    >
                      <p className="text-[11px] font-mono text-[#55544E] dark:text-[#9C9CA3]">
                        {debate.section} · {debate.arguments.length} arguments
                      </p>
                      <h3 className="mt-1 font-display text-base font-extrabold text-[#111110] dark:text-[#F4F3EE]">
                        {debate.question}
                      </h3>
                    </button>
                  ))}
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
