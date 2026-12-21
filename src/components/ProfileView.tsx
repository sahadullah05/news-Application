import { ChangeEvent, FormEvent, useRef, useState } from 'react';
import {
  Bookmark,
  Camera,
  Check,
  Edit3,
  FileText,
  Film,
  LogOut,
  MessageSquare,
  Plus,
  SlidersHorizontal,
  Trash2,
  UserCheck,
  UserPlus,
  X
} from 'lucide-react';
import { AVATAR_COLORS } from '../data/seedData';

const SUGGESTED_TAGS = [
  'Creator',
  'Crypto',
  'Trader',
  'Journalist',
  'Debater',
  'Tech',
  'Markets',
  'Reader'
];
import {
  Article,
  CreatorSummary,
  DebateTopic,
  ShortVideo,
  UserAccount
} from '../types/editorial';
import { EditorialImage } from './EditorialImage';

interface ProfileViewProps {
  user: UserAccount | null;
  creators: CreatorSummary[];
  articles: Article[];
  shorts: ShortVideo[];
  debates: DebateTopic[];
  savedIds: string[];
  followingIds: string[];
  friendIds: string[];
  onOpenAuth: () => void;
  onLogout: () => void;
  onUpdateProfile: (
    updates: Partial<Pick<UserAccount, 'name' | 'handle' | 'bio' | 'avatarColor' | 'avatarUrl' | 'tags'>>
  ) => void;
  onOpenPreferences: () => void;
  onToggleFollow: (creatorId: string) => void;
  onToggleAdd: (creatorId: string) => void;
  onViewCreator: (query: { id?: string; name?: string; handle?: string }) => void;
  onOpenCreate: (defaultType: 'short' | 'article' | 'debate') => void;
  onOpenArticle: (article: Article) => void;
  onOpenShort: (shortId: string) => void;
  onOpenDebate: (debateId: string) => void;
}

type ProfileTab = 'articles' | 'shorts' | 'debates' | 'saved';

export function ProfileView({
  user,
  creators,
  articles,
  shorts,
  debates,
  savedIds,
  followingIds,
  friendIds,
  onOpenAuth,
  onLogout,
  onUpdateProfile,
  onOpenPreferences,
  onToggleFollow,
  onToggleAdd,
  onViewCreator,
  onOpenCreate,
  onOpenArticle,
  onOpenShort,
  onOpenDebate
}: ProfileViewProps) {
  const [subTab, setSubTab] = useState<ProfileTab>('articles');
  const [editing, setEditing] = useState(false);
  const [draftName, setDraftName] = useState(user?.name || '');
  const [draftHandle, setDraftHandle] = useState(user?.handle || '');
  const [draftBio, setDraftBio] = useState(user?.bio || '');
  const [draftColor, setDraftColor] = useState(user?.avatarColor || AVATAR_COLORS[0]);
  const [draftTags, setDraftTags] = useState<string[]>(user?.tags || []);
  const [customTag, setCustomTag] = useState('');
  const [dpError, setDpError] = useState('');
  const dpInputRef = useRef<HTMLInputElement>(null);

  if (!user) {
    return (
      <section className="max-w-[720px] mx-auto px-5 sm:px-8 py-16">
        <div className="rounded-2xl bg-[#FFFFFF] dark:bg-[#151517] border border-[#111110] dark:border-[#2D2D31] shadow-[6px_6px_0px_#111110] dark:shadow-[6px_6px_0px_rgba(255,255,255,0.14)] p-8 sm:p-12 text-center">
          <div className="w-16 h-16 mx-auto rounded-full bg-[#111110] dark:bg-white border border-[#111110] dark:border-white flex items-center justify-center font-display text-2xl font-extrabold text-white dark:text-[#0C0C0D] mb-5">
            TD
          </div>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#111110] dark:text-[#F4F3EE]">
            Your Creator Profile
          </h1>
          <p className="mt-3 text-sm sm:text-base text-[#4B4A45] dark:text-[#B8B8C0] max-w-md mx-auto">
            Sign up or log in to unlock your profile, upload short news videos, publish articles, join live debates, and message other creators.
          </p>
          <button
            type="button"
            onClick={onOpenAuth}
            className="mt-7 px-6 py-3 text-sm font-bold rounded-lg bg-[#111110] hover:bg-[#2B2B2A] text-white border border-[#111110] dark:bg-white dark:hover:bg-[#E5E5E5] dark:text-[#0C0C0D] dark:border-white transition-all hover:-translate-y-[1px] hover:shadow-[3px_3px_0px_#111110] cursor-pointer"
          >
            Sign Up / Log In
          </button>
        </div>
      </section>
    );
  }

  const userArticles = articles.filter((a) => a.authorId === user.id);
  const userShorts = shorts.filter((s) => s.creatorId === user.id);
  const userDebates = debates.filter((d) => d.creatorId === user.id);
  const savedArticles = articles.filter((a) => savedIds.includes(a.id));

  const startEdit = () => {
    setDraftName(user.name);
    setDraftHandle(user.handle);
    setDraftBio(user.bio);
    setDraftColor(user.avatarColor);
    setDraftTags(user.tags || []);
    setCustomTag('');
    setDpError('');
    setEditing(true);
  };

  const toggleDraftTag = (tag: string) => {
    setDraftTags((prev) => {
      if (prev.includes(tag)) return prev.filter((t) => t !== tag);
      if (prev.length >= 6) return prev;
      return [...prev, tag];
    });
  };

  const addCustomTag = () => {
    const cleaned = customTag.trim().replace(/^#+/, '').slice(0, 18);
    if (!cleaned) return;
    if (draftTags.length >= 6) return;
    if (!draftTags.some((t) => t.toLowerCase() === cleaned.toLowerCase())) {
      setDraftTags((prev) => [...prev, cleaned]);
    }
    setCustomTag('');
  };

  const handleSaveEdit = (event: FormEvent) => {
    event.preventDefault();
    if (!draftName.trim()) return;
    const raw = draftHandle.trim() || user.handle;
    onUpdateProfile({
      name: draftName.trim(),
      handle: raw.startsWith('@') ? raw : `@${raw}`,
      bio: draftBio.trim(),
      avatarColor: draftColor,
      tags: draftTags
    });
    setEditing(false);
  };

  const handleDpFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setDpError('Please select a valid image file (JPG, PNG, or WebP).');
      return;
    }

    const reader = new FileReader();
    reader.onerror = () => {
      setDpError('Could not read the selected image.');
    };
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => {
        setDpError('Could not load the selected image.');
      };
      img.onload = () => {
        const size = 256;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          setDpError('Could not process image.');
          return;
        }
        const side = Math.min(img.width, img.height);
        const sx = (img.width - side) / 2;
        const sy = (img.height - side) / 2;
        ctx.drawImage(img, sx, sy, side, side, 0, 0, size, size);
        const compressedUrl = canvas.toDataURL('image/jpeg', 0.82);
        setDpError('');
        onUpdateProfile({ avatarUrl: compressedUrl });
      };
      if (typeof reader.result === 'string') {
        img.src = reader.result;
      }
    };
    reader.readAsDataURL(file);
  };

  const handleRemoveDp = () => {
    setDpError('');
    if (dpInputRef.current) {
      dpInputRef.current.value = '';
    }
    onUpdateProfile({ avatarUrl: undefined });
  };

  const initials = user.name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <section className="max-w-[1140px] 2xl:max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-12">
      {/* Profile Card */}
      <div className="rounded-2xl bg-[#FFFFFF] dark:bg-[#151517] border border-[#111110] dark:border-[#2D2D31] shadow-[5px_5px_0px_#111110] dark:shadow-[5px_5px_0px_rgba(255,255,255,0.14)] p-5 sm:p-8">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-5 sm:gap-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-4 sm:gap-5">
            <div className="shrink-0 flex flex-col items-center gap-2">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => dpInputRef.current?.click()}
                  aria-label="Upload profile photo"
                  className="group relative w-20 h-20 sm:w-24 sm:h-24 rounded-full border-2 border-[#111110] dark:border-white overflow-hidden flex items-center justify-center font-display text-2xl sm:text-3xl font-extrabold text-white cursor-pointer"
                  style={{ backgroundColor: user.avatarColor }}
                >
                  {user.avatarUrl ? (
                    <img
                      src={user.avatarUrl}
                      alt={`${user.name} profile photo`}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span>{initials}</span>
                  )}
                  <span className="absolute inset-0 bg-black/0 group-hover:bg-black/45 transition-colors flex items-center justify-center">
                    <Camera className="w-5 h-5 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => dpInputRef.current?.click()}
                  aria-label="Change profile photo"
                  className="absolute -bottom-0.5 -right-0.5 w-8 h-8 rounded-full bg-[#111110] text-white border-2 border-[#FFFFFF] dark:bg-white dark:text-[#0C0C0D] dark:border-[#151517] flex items-center justify-center hover:scale-105 transition-transform cursor-pointer"
                >
                  <Camera className="w-3.5 h-3.5" strokeWidth={2.25} />
                </button>

                <input
                  ref={dpInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleDpFileChange}
                  className="hidden"
                />
              </div>

              {user.avatarUrl && (
                <button
                  type="button"
                  onClick={handleRemoveDp}
                  className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-bold rounded-md border border-[#111110]/20 dark:border-[#3A3A40] text-[#B42318] dark:text-[#F28E86] hover:bg-[#FEE4E2] dark:hover:bg-[#B42318]/20 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>Delete photo</span>
                </button>
              )}
            </div>

            <div className="min-w-0">
              <h1 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] text-[#111110] dark:text-[#F4F3EE]">
                {user.name}
              </h1>
              <p className="text-sm font-mono font-medium text-[#111110] dark:text-[#D4D4D8]">
                {user.handle}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[#4B4A45] dark:text-[#B8B8C0] max-w-lg">
                {user.bio}
              </p>
              {user.tags && user.tags.length > 0 && (
                <div className="mt-2.5 flex flex-wrap items-center justify-center sm:justify-start gap-1.5">
                  {user.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 text-[11px] font-mono font-semibold rounded-md bg-[#F4F3EE] dark:bg-[#1E1E22] border border-[#111110]/20 dark:border-[#3A3A40] text-[#111110] dark:text-[#E4E4E7]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
              <p className="mt-2.5 text-xs font-mono text-[#76756F] dark:text-[#8E8E98]">
                Joined {user.joinedAt}
              </p>
              <p className="mt-1.5 text-xs font-mono text-[#4B4A45] dark:text-[#B8B8C0]">
                Feed:{' '}
                <strong className="text-[#111110] dark:text-white">
                  {user.regionScope === 'country'
                    ? user.country || 'My Country'
                    : user.regionScope === 'both'
                    ? `Worldwide + ${user.country || 'My Country'}`
                    : 'Worldwide'}
                </strong>
                {user.preferredCategories && user.preferredCategories.length > 0 && (
                  <> · {user.preferredCategories.join(', ')}</>
                )}
              </p>
              {dpError && (
                <p className="mt-1.5 text-xs font-semibold text-[#B42318] dark:text-[#F28E86]" role="alert">
                  {dpError}
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center sm:justify-start md:justify-end gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenPreferences}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-lg border border-[#111110]/25 dark:border-[#3A3A40] text-[#111110] dark:text-[#F4F3EE] hover:bg-[#EBEAE2] dark:hover:bg-[#1F1F23] cursor-pointer"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>Feed topics</span>
            </button>
            <button
              type="button"
              onClick={startEdit}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-lg border border-[#111110] dark:border-[#3A3A40] text-[#111110] dark:text-[#F4F3EE] hover:bg-[#EBEAE2] dark:hover:bg-[#1F1F23] cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Edit profile</span>
            </button>
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-lg border border-[#111110]/25 dark:border-[#3A3A40] text-[#B42318] dark:text-[#F28E86] hover:bg-[#FEE4E2] dark:hover:bg-[#B42318]/20 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Log out</span>
            </button>
          </div>
        </div>

        {/* Inline Edit Form */}
        {editing && (
          <form
            onSubmit={handleSaveEdit}
            className="mt-6 pt-6 border-t border-[#111110]/15 dark:border-[#2D2D31] grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <div>
              <label className="block text-xs font-bold mb-1 text-[#111110] dark:text-[#F4F3EE]">
                Display name
              </label>
              <input
                type="text"
                value={draftName}
                onChange={(e) => setDraftName(e.target.value)}
                className="w-full px-3.5 py-2 text-sm rounded-lg bg-[#F4F3EE] dark:bg-[#0C0C0D] border border-[#111110]/25 dark:border-[#3A3A40] text-[#111110] dark:text-[#F4F3EE]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold mb-1 text-[#111110] dark:text-[#F4F3EE]">
                Handle
              </label>
              <input
                type="text"
                value={draftHandle}
                onChange={(e) => setDraftHandle(e.target.value)}
                className="w-full px-3.5 py-2 text-sm rounded-lg bg-[#F4F3EE] dark:bg-[#0C0C0D] border border-[#111110]/25 dark:border-[#3A3A40] text-[#111110] dark:text-[#F4F3EE]"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold mb-1 text-[#111110] dark:text-[#F4F3EE]">
                Bio
              </label>
              <input
                type="text"
                value={draftBio}
                onChange={(e) => setDraftBio(e.target.value)}
                className="w-full px-3.5 py-2 text-sm rounded-lg bg-[#F4F3EE] dark:bg-[#0C0C0D] border border-[#111110]/25 dark:border-[#3A3A40] text-[#111110] dark:text-[#F4F3EE]"
              />
            </div>

            <div className="sm:col-span-2">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-[#111110] dark:text-[#F4F3EE]">
                  Profile tags ({draftTags.length}/6)
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
                {SUGGESTED_TAGS.map((tag) => {
                  const active = draftTags.includes(tag);
                  return (
                    <button
                      key={tag}
                      type="button"
                      onClick={() => toggleDraftTag(tag)}
                      className={`px-2.5 py-1 text-[11px] font-mono font-bold rounded-md border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#111110] border-[#111110] text-white dark:bg-white dark:border-white dark:text-[#0C0C0D]'
                          : 'bg-[#F4F3EE] border-[#111110]/20 text-[#4B4A45] dark:bg-[#0C0C0D] dark:border-[#3A3A40] dark:text-[#B8B8C0] hover:border-[#111110] dark:hover:border-white'
                      }`}
                    >
                      #{tag}
                    </button>
                  );
                })}
              </div>

              {draftTags.some((t) => !SUGGESTED_TAGS.includes(t)) && (
                <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
                  {draftTags
                    .filter((t) => !SUGGESTED_TAGS.includes(t))
                    .map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => toggleDraftTag(tag)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-mono font-bold rounded-md bg-[#111110] text-white dark:bg-white dark:text-[#0C0C0D] cursor-pointer"
                      >
                        <span>#{tag}</span>
                        <X className="w-3 h-3" />
                      </button>
                    ))}
                </div>
              )}

              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={customTag}
                  onChange={(e) => setCustomTag(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      addCustomTag();
                    }
                  }}
                  placeholder="Add custom tag (e.g. Investor)"
                  className="flex-1 px-3.5 py-2 text-xs rounded-lg bg-[#F4F3EE] dark:bg-[#0C0C0D] border border-[#111110]/25 dark:border-[#3A3A40] text-[#111110] dark:text-[#F4F3EE]"
                />
                <button
                  type="button"
                  onClick={addCustomTag}
                  disabled={draftTags.length >= 6 || !customTag.trim()}
                  className="px-3.5 py-2 text-xs font-bold rounded-lg border border-[#111110] dark:border-white text-[#111110] dark:text-white hover:bg-[#111110] hover:text-white dark:hover:bg-white dark:hover:text-[#0C0C0D] disabled:opacity-40 cursor-pointer transition-colors"
                >
                  Add
                </button>
              </div>
            </div>

            <div className="sm:col-span-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
              <div>
                <span className="block text-xs font-bold mb-2 text-[#111110] dark:text-[#F4F3EE]">
                  Avatar badge color
                </span>
                <div className="flex items-center gap-2.5">
                  {AVATAR_COLORS.map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setDraftColor(color)}
                      aria-label={`Select badge color ${color}`}
                      className={`w-7 h-7 rounded-full cursor-pointer transition-transform ${
                        draftColor === color
                          ? 'ring-2 ring-offset-2 ring-[#111110] dark:ring-white dark:ring-offset-[#151517] scale-110'
                          : 'opacity-80 hover:opacity-100'
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => dpInputRef.current?.click()}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-lg border border-[#111110]/30 dark:border-[#3A3A40] text-[#111110] dark:text-[#F4F3EE] hover:bg-[#EBEAE2] dark:hover:bg-[#1F1F23] cursor-pointer"
                >
                  <Camera className="w-3.5 h-3.5" />
                  <span>{user.avatarUrl ? 'Change DP' : 'Upload DP'}</span>
                </button>
                {user.avatarUrl && (
                  <button
                    type="button"
                    onClick={handleRemoveDp}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-lg border border-[#111110]/20 dark:border-[#3A3A40] text-[#B42318] dark:text-[#F28E86] hover:bg-[#FEE4E2] dark:hover:bg-[#B42318]/20 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete photo</span>
                  </button>
                )}
              </div>
            </div>

            <div className="sm:col-span-2 flex items-center gap-3">
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-lg bg-[#111110] text-white dark:bg-white dark:text-[#0C0C0D] border border-[#111110] dark:border-white cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Save changes</span>
              </button>
              <button
                type="button"
                onClick={() => setEditing(false)}
                className="px-4 py-2 text-xs font-bold text-[#55544E] dark:text-[#9C9CA3] cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {/* Stats Strip */}
        <div className="mt-7 pt-6 border-t border-[#111110]/15 dark:border-[#2D2D31] grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4">
          {[
            { label: 'Articles', value: userArticles.length },
            { label: 'Shorts', value: userShorts.length },
            { label: 'Debates', value: userDebates.length },
            { label: 'Followers', value: user.followers },
            { label: 'Following', value: followingIds.length },
            { label: 'Added', value: friendIds.length }
          ].map((stat) => (
            <div key={stat.label}>
              <p className="font-display text-2xl font-extrabold tabular-nums text-[#111110] dark:text-[#F4F3EE]">
                {stat.value}
              </p>
              <p className="text-xs font-mono text-[#55544E] dark:text-[#9C9CA3]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Discover People: View profile, Follow & Add */}
      <div className="mt-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#151517] border border-[#111110] dark:border-[#2D2D31] p-5 sm:p-6">
        <div className="flex items-center justify-between gap-3 mb-4">
          <div>
            <h2 className="font-display text-lg font-extrabold tracking-[-0.02em] text-[#111110] dark:text-[#F4F3EE]">
              People on THE DAILY
            </h2>
            <p className="text-xs text-[#55544E] dark:text-[#9C9CA3]">
              Tap any creator to view their full profile, follow, or add them.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {creators
            .filter((c) => c.id !== user.id)
            .slice(0, 6)
            .map((creator) => {
              const isFollowing = followingIds.includes(creator.id);
              const isAdded = friendIds.includes(creator.id);
              return (
                <div
                  key={creator.id}
                  className="p-3.5 rounded-xl bg-[#F4F3EE] dark:bg-[#0C0C0D] border border-[#111110]/15 dark:border-[#2D2D31] flex flex-col gap-3"
                >
                  <button
                    type="button"
                    onClick={() =>
                      onViewCreator({
                        id: creator.id,
                        name: creator.name,
                        handle: creator.handle
                      })
                    }
                    className="flex items-center gap-3 text-left group cursor-pointer min-w-0"
                  >
                    <div
                      className="w-10 h-10 rounded-full border border-[#111110]/20 dark:border-white/25 overflow-hidden flex items-center justify-center text-sm font-bold text-white shrink-0"
                      style={{ backgroundColor: creator.avatarColor }}
                    >
                      {creator.avatarUrl ? (
                        <img
                          src={creator.avatarUrl}
                          alt={creator.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        creator.name.slice(0, 1)
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#111110] dark:text-[#F4F3EE] truncate group-hover:underline">
                        {creator.name}
                      </p>
                      <p className="text-[11px] font-mono text-[#55544E] dark:text-[#9C9CA3] truncate">
                        {creator.handle}
                      </p>
                    </div>
                  </button>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onToggleFollow(creator.id)}
                      className={`flex-1 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 text-[11px] font-bold rounded-lg border cursor-pointer transition-colors ${
                        isFollowing
                          ? 'bg-[#FFFFFF] border-[#111110]/25 text-[#111110] dark:bg-[#1E1E22] dark:border-[#3A3A40] dark:text-white'
                          : 'bg-[#111110] border-[#111110] text-white dark:bg-white dark:border-white dark:text-[#0C0C0D]'
                      }`}
                    >
                      {isFollowing ? (
                        <Check className="w-3 h-3" strokeWidth={2.5} />
                      ) : (
                        <UserPlus className="w-3 h-3" strokeWidth={2.2} />
                      )}
                      <span>{isFollowing ? 'Following' : 'Follow'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleAdd(creator.id)}
                      className={`flex-1 inline-flex items-center justify-center gap-1 px-2.5 py-1.5 text-[11px] font-bold rounded-lg border cursor-pointer transition-colors ${
                        isAdded
                          ? 'bg-[#111110] border-[#111110] text-white dark:bg-white dark:border-white dark:text-[#0C0C0D]'
                          : 'bg-transparent border-[#111110]/25 dark:border-[#3A3A40] text-[#111110] dark:text-white hover:bg-[#EBEAE2] dark:hover:bg-[#1F1F23]'
                      }`}
                    >
                      {isAdded ? (
                        <UserCheck className="w-3 h-3" strokeWidth={2.2} />
                      ) : (
                        <UserPlus className="w-3 h-3" strokeWidth={2.2} />
                      )}
                      <span>{isAdded ? 'Added' : 'Add'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
        </div>
      </div>

      {/* Quick Create Bar */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-3">
        <button
          type="button"
          onClick={() => onOpenCreate('short')}
          className="p-4 rounded-xl bg-[#FFFFFF] dark:bg-[#151517] border border-[#111110] dark:border-[#2D2D31] hover:bg-[#111110] hover:text-white dark:hover:bg-white dark:hover:text-[#0C0C0D] flex items-center justify-center gap-2 text-sm font-bold transition-colors cursor-pointer"
        >
          <Film className="w-4 h-4" />
          <span>Create Short Video</span>
        </button>
        <button
          type="button"
          onClick={() => onOpenCreate('article')}
          className="p-4 rounded-xl bg-[#FFFFFF] dark:bg-[#151517] border border-[#111110] dark:border-[#2D2D31] hover:bg-[#111110] hover:text-white dark:hover:bg-white dark:hover:text-[#0C0C0D] flex items-center justify-center gap-2 text-sm font-bold transition-colors cursor-pointer"
        >
          <FileText className="w-4 h-4" />
          <span>Publish Article</span>
        </button>
        <button
          type="button"
          onClick={() => onOpenCreate('debate')}
          className="p-4 rounded-xl bg-[#FFFFFF] dark:bg-[#151517] border border-[#111110] dark:border-[#2D2D31] hover:bg-[#111110] hover:text-white dark:hover:bg-white dark:hover:text-[#0C0C0D] flex items-center justify-center gap-2 text-sm font-bold transition-colors cursor-pointer"
        >
          <MessageSquare className="w-4 h-4" />
          <span>Start a Debate</span>
        </button>
      </div>

      {/* Sub-Tabs */}
      <div className="mt-9 flex items-center gap-2 border-b-2 border-[#111110] dark:border-[#2D2D31] pb-3 overflow-x-auto">
        {(
          [
            { id: 'articles', label: `Articles (${userArticles.length})`, icon: FileText },
            { id: 'shorts', label: `Shorts (${userShorts.length})`, icon: Film },
            { id: 'debates', label: `Debates (${userDebates.length})`, icon: MessageSquare },
            { id: 'saved', label: `Saved (${savedArticles.length})`, icon: Bookmark }
          ] as const
        ).map((tab) => {
          const Icon = tab.icon;
          const active = subTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSubTab(tab.id)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-lg border whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                active
                  ? 'bg-[#111110] border-[#111110] text-white dark:bg-white dark:border-white dark:text-[#0C0C0D]'
                  : 'bg-[#FFFFFF] dark:bg-[#151517] border-[#111110]/20 dark:border-[#2D2D31] text-[#55544E] dark:text-[#9C9CA3] hover:text-[#111110] dark:hover:text-[#F4F3EE]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Sub-Tab Content */}
      <div className="mt-6">
        {subTab === 'articles' && (
          userArticles.length === 0 ? (
            <EmptyProfileState
              title="No articles published yet"
              description="Share your reporting, analysis, or opinion pieces directly with the community feed."
              buttonLabel="Publish Article"
              onClick={() => onOpenCreate('article')}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {userArticles.map((article) => (
                <button
                  key={article.id}
                  type="button"
                  onClick={() => onOpenArticle(article)}
                  className="text-left p-5 rounded-2xl bg-[#FFFFFF] dark:bg-[#151517] border border-[#111110] dark:border-[#2D2D31] hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#111110] transition-all cursor-pointer"
                >
                  <p className="text-xs font-mono font-bold text-[#111110] dark:text-[#D4D4D8] mb-1.5">
                    {article.section} · {article.date}
                  </p>
                  <h3 className="font-display text-lg font-extrabold text-[#111110] dark:text-[#F4F3EE]">
                    {article.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#4B4A45] dark:text-[#B8B8C0] line-clamp-2">
                    {article.deck}
                  </p>
                </button>
              ))}
            </div>
          )
        )}

        {subTab === 'shorts' && (
          userShorts.length === 0 ? (
            <EmptyProfileState
              title="No short videos posted yet"
              description="Upload a vertical clip or design a headline reel linked to any news story."
              buttonLabel="Create Short Video"
              onClick={() => onOpenCreate('short')}
            />
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
              {userShorts.map((short) => (
                <button
                  key={short.id}
                  type="button"
                  onClick={() => onOpenShort(short.id)}
                  className="relative aspect-[9/16] rounded-2xl overflow-hidden border border-[#111110] dark:border-[#2D2D31] text-left group cursor-pointer bg-[#111110]"
                >
                  {short.videoUrl ? (
                    <video
                      src={short.videoUrl}
                      className="w-full h-full object-cover"
                      muted
                    />
                  ) : short.coverImage ? (
                    <EditorialImage
                      src={short.coverImage}
                      alt={short.headline}
                      aspectClass="w-full h-full"
                    />
                  ) : (
                    <div className={`w-full h-full bg-gradient-to-br ${short.accentGradient}`} />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent p-4 flex flex-col justify-end">
                    <span className="text-[11px] font-mono text-white">{short.duration}</span>
                    <p className="mt-1 font-display text-sm font-bold text-white leading-snug line-clamp-3">
                      {short.headline}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          )
        )}

        {subTab === 'debates' && (
          userDebates.length === 0 ? (
            <EmptyProfileState
              title="No debates started yet"
              description="Open a structured For vs Against debate on any trending issue."
              buttonLabel="Start a Debate"
              onClick={() => onOpenCreate('debate')}
            />
          ) : (
            <div className="space-y-4">
              {userDebates.map((debate) => (
                <button
                  key={debate.id}
                  type="button"
                  onClick={() => onOpenDebate(debate.id)}
                  className="w-full text-left p-5 rounded-2xl bg-[#FFFFFF] dark:bg-[#151517] border border-[#111110] dark:border-[#2D2D31] hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#111110] transition-all cursor-pointer"
                >
                  <p className="text-xs font-mono font-bold text-[#111110] dark:text-[#D4D4D8] mb-1">
                    {debate.section} · {debate.arguments.length} arguments
                  </p>
                  <h3 className="font-display text-xl font-extrabold text-[#111110] dark:text-[#F4F3EE]">
                    {debate.question}
                  </h3>
                </button>
              ))}
            </div>
          )
        )}

        {subTab === 'saved' && (
          savedArticles.length === 0 ? (
            <EmptyProfileState
              title="No saved articles yet"
              description="Bookmark articles from the Feed to build your personal reading list."
              buttonLabel="Publish Article"
              onClick={() => onOpenCreate('article')}
            />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {savedArticles.map((article) => (
                <button
                  key={article.id}
                  type="button"
                  onClick={() => onOpenArticle(article)}
                  className="text-left p-5 rounded-2xl bg-[#FFFFFF] dark:bg-[#151517] border border-[#111110] dark:border-[#2D2D31] hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#111110] transition-all cursor-pointer"
                >
                  <p className="text-xs font-mono font-bold text-[#111110] dark:text-[#D4D4D8] mb-1.5">
                    {article.section} · By {article.author}
                  </p>
                  <h3 className="font-display text-lg font-extrabold text-[#111110] dark:text-[#F4F3EE]">
                    {article.title}
                  </h3>
                </button>
              ))}
            </div>
          )
        )}
      </div>
    </section>
  );
}

function EmptyProfileState({
  title,
  description,
  buttonLabel,
  onClick
}: {
  title: string;
  description: string;
  buttonLabel: string;
  onClick: () => void;
}) {
  return (
    <div className="p-10 rounded-2xl bg-[#FFFFFF] dark:bg-[#151517] border border-dashed border-[#111110]/35 dark:border-[#3A3A40] text-center">
      <p className="font-display text-xl font-bold text-[#111110] dark:text-[#F4F3EE]">
        {title}
      </p>
      <p className="mt-2 text-sm text-[#55544E] dark:text-[#9C9CA3] max-w-md mx-auto">
        {description}
      </p>
      <button
        type="button"
        onClick={onClick}
        className="mt-5 inline-flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-lg bg-[#111110] text-white dark:bg-white dark:text-[#0C0C0D] border border-[#111110] dark:border-white cursor-pointer"
      >
        <Plus className="w-3.5 h-3.5" />
        <span>{buttonLabel}</span>
      </button>
    </div>
  );
}
