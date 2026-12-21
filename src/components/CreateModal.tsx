import { ChangeEvent, FormEvent, useEffect, useState } from 'react';
import { FileText, Film, MessageSquare, Upload, X } from 'lucide-react';
import { COVER_OPTIONS, NEWS_COUNTRIES } from '../data/seedData';
import {
  Article,
  DebateTopic,
  SectionCategory,
  ShortVideo,
  UserAccount
} from '../types/editorial';

interface CreateModalProps {
  defaultTab: 'short' | 'article' | 'debate';
  user: UserAccount;
  articles: Article[];
  onCreateShort: (short: ShortVideo) => void;
  onCreateArticle: (article: Article) => void;
  onCreateDebate: (debate: DebateTopic) => void;
  onClose: () => void;
}

const SECTIONS: SectionCategory[] = ['World', 'Business', 'Crypto', 'Culture', 'Science'];

export function CreateModal({
  defaultTab,
  user,
  articles,
  onCreateShort,
  onCreateArticle,
  onCreateDebate,
  onClose
}: CreateModalProps) {
  const [tab, setTab] = useState<'short' | 'article' | 'debate'>(defaultTab);
  const [error, setError] = useState('');

  // Short Video state
  const [shortHeadline, setShortHeadline] = useState('');
  const [shortCaption, setShortCaption] = useState('');
  const [shortSection, setShortSection] = useState<SectionCategory>('World');
  const [shortCover, setShortCover] = useState(COVER_OPTIONS[0].url);
  const [shortVideoUrl, setShortVideoUrl] = useState<string | undefined>(undefined);
  const [shortVideoName, setShortVideoName] = useState('');
  const [linkedArticleId, setLinkedArticleId] = useState(articles[0]?.id || '');

  // Article state
  const [artTitle, setArtTitle] = useState('');
  const [artDeck, setArtDeck] = useState('');
  const [artSection, setArtSection] = useState<SectionCategory>('Business');
  const [artRegion, setArtRegion] = useState<string>(user.country || 'Worldwide');
  const [artLocation, setArtLocation] = useState('');
  const [artCover, setArtCover] = useState(COVER_OPTIONS[1].url);
  const [artBody, setArtBody] = useState('');

  // Debate state
  const [debQuestion, setDebQuestion] = useState('');
  const [debContext, setDebContext] = useState('');
  const [debSection, setDebSection] = useState<SectionCategory>('Culture');
  const [debFor, setDebFor] = useState('');
  const [debAgainst, setDebAgainst] = useState('');

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const handleVideoUpload = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('video/')) {
      setError('Please pick a valid video file (MP4, WebM, MOV).');
      return;
    }
    setError('');
    setShortVideoName(file.name);
    setShortVideoUrl(URL.createObjectURL(file));
  };

  const handleSubmitShort = (event: FormEvent) => {
    event.preventDefault();
    if (!shortHeadline.trim() || !shortCaption.trim()) {
      setError('Add a headline and caption for your short.');
      return;
    }
    const newShort: ShortVideo = {
      id: `short-${Date.now()}`,
      creatorId: user.id,
      creatorName: user.name,
      creatorHandle: user.handle,
      avatarColor: user.avatarColor,
      section: shortSection,
      headline: shortHeadline.trim(),
      caption: shortCaption.trim(),
      duration: shortVideoUrl ? 'Clip' : '0:45',
      coverImage: shortCover,
      videoUrl: shortVideoUrl,
      accentGradient: 'from-[#111110] via-[#27272A]/70 to-black',
      linkedArticleId: linkedArticleId || undefined,
      likes: 1,
      comments: [],
      createdAt: 'Just now'
    };
    onCreateShort(newShort);
    onClose();
  };

  const handleSubmitArticle = (event: FormEvent) => {
    event.preventDefault();
    if (!artTitle.trim() || !artDeck.trim() || !artBody.trim()) {
      setError('Title, summary, and article body are required.');
      return;
    }
    const paragraphs = artBody
      .split(/\n+/)
      .map((p) => p.trim())
      .filter(Boolean);

    const newArticle: Article = {
      id: `article-${Date.now()}`,
      section: artSection,
      region: artRegion,
      kicker: artRegion === 'Worldwide' ? 'Community Report' : `${artRegion} · Community`,
      title: artTitle.trim(),
      deck: artDeck.trim(),
      author: user.name,
      authorHandle: user.handle,
      authorRole: 'Contributor',
      authorId: user.id,
      isUserCreated: true,
      date: 'December 21, 2026',
      readTime: `${Math.max(2, Math.ceil(paragraphs.join(' ').split(/\s+/).length / 180))} min read`,
      location: artLocation.trim() || 'Global',
      image: artCover,
      imageAlt: artTitle.trim(),
      featuredTier: 'standard',
      paragraphs,
      pullQuote: {
        text: artDeck.trim(),
        attribution: user.name
      },
      marginNotes: [
        {
          label: 'Published by',
          text: `${user.name} (${user.handle})`
        },
        {
          label: 'Section',
          text: artSection
        }
      ]
    };
    onCreateArticle(newArticle);
    onClose();
  };

  const handleSubmitDebate = (event: FormEvent) => {
    event.preventDefault();
    if (!debQuestion.trim() || !debFor.trim() || !debAgainst.trim()) {
      setError('Enter the debate question plus both For and Against claims.');
      return;
    }
    const newDebate: DebateTopic = {
      id: `debate-${Date.now()}`,
      creatorId: user.id,
      authorName: user.name,
      authorHandle: user.handle,
      section: debSection,
      question: debQuestion.trim(),
      context: debContext.trim() || 'Community-submitted topic open for structured debate.',
      forClaim: debFor.trim(),
      againstClaim: debAgainst.trim(),
      forCount: 1,
      againstCount: 0,
      createdAt: 'Just now',
      arguments: []
    };
    onCreateDebate(newDebate);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#111110]/65 dark:bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="create-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[640px] max-h-[92vh] overflow-y-auto rounded-2xl bg-[#FFFFFF] dark:bg-[#151517] border border-[#111110] dark:border-[#2D2D31] shadow-[6px_6px_0px_#111110] dark:shadow-[6px_6px_0px_rgba(255,255,255,0.14)] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <p className="text-xs font-mono font-bold text-[#111110] dark:text-[#D4D4D8] mb-1">
              Creator Studio · {user.handle}
            </p>
            <h2
              id="create-modal-title"
              className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] text-[#111110] dark:text-[#F4F3EE]"
            >
              Publish Something New
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close creator studio"
            className="p-1.5 rounded-lg text-[#55544E] dark:text-[#9C9CA3] hover:bg-[#EBEAE2] dark:hover:bg-[#1F1F23] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 3 Studio Tabs */}
        <div className="grid grid-cols-3 gap-1.5 p-1 mb-6 rounded-xl bg-[#F4F3EE] dark:bg-[#0C0C0D] border border-[#111110]/15 dark:border-[#2D2D31]">
          {(
            [
              { id: 'short', label: 'Short Video', icon: Film },
              { id: 'article', label: 'Article', icon: FileText },
              { id: 'debate', label: 'Debate', icon: MessageSquare }
            ] as const
          ).map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setTab(item.id);
                  setError('');
                }}
                className={`inline-flex items-center justify-center gap-1.5 py-2.5 text-xs font-bold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'bg-[#111110] text-white border border-[#111110] dark:bg-white dark:text-[#0C0C0D] dark:border-white'
                    : 'text-[#55544E] dark:text-[#9C9CA3] hover:text-[#111110] dark:hover:text-[#F4F3EE]'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {tab === 'short' && (
          <form onSubmit={handleSubmitShort} className="space-y-4">
            <div className="p-4 rounded-xl bg-[#F4F3EE] dark:bg-[#0C0C0D] border border-dashed border-[#111110]/30 dark:border-[#3A3A40]">
              <label className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer">
                <div className="flex items-center gap-3">
                  <Upload className="w-5 h-5 text-[#111110] dark:text-[#D4D4D8] shrink-0" />
                  <div>
                    <p className="text-xs font-bold text-[#111110] dark:text-[#F4F3EE]">
                      {shortVideoName ? `Selected: ${shortVideoName}` : 'Upload vertical video (optional)'}
                    </p>
                    <p className="text-[11px] text-[#55544E] dark:text-[#9C9CA3]">
                      Or pick a news cover below to publish an animated Story Reel card.
                    </p>
                  </div>
                </div>
                <span className="px-3 py-1.5 text-xs font-bold rounded-lg bg-[#FFFFFF] dark:bg-[#151517] border border-[#111110]/25 dark:border-[#3A3A40] whitespace-nowrap shrink-0">
                  Choose file
                </span>
                <input
                  type="file"
                  accept="video/*"
                  onChange={handleVideoUpload}
                  className="sr-only"
                />
              </label>
            </div>

            <div>
              <label className="block text-xs font-bold mb-1.5 text-[#111110] dark:text-[#F4F3EE]">
                Reel headline
              </label>
              <input
                type="text"
                value={shortHeadline}
                onChange={(e) => setShortHeadline(e.target.value)}
                placeholder="60-second breakdown: Why solar prices dropped again"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#F4F3EE] dark:bg-[#0C0C0D] border border-[#111110]/25 dark:border-[#3A3A40] text-[#111110] dark:text-[#F4F3EE]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1.5 text-[#111110] dark:text-[#F4F3EE]">
                Caption
              </label>
              <textarea
                rows={3}
                value={shortCaption}
                onChange={(e) => setShortCaption(e.target.value)}
                placeholder="Give viewers the key takeaway in 1-2 punchy sentences..."
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#F4F3EE] dark:bg-[#0C0C0D] border border-[#111110]/25 dark:border-[#3A3A40] text-[#111110] dark:text-[#F4F3EE]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold mb-1.5 text-[#111110] dark:text-[#F4F3EE]">
                  Section
                </label>
                <select
                  value={shortSection}
                  onChange={(e) => setShortSection(e.target.value as SectionCategory)}
                  className="w-full px-3 py-2.5 text-sm rounded-lg bg-[#F4F3EE] dark:bg-[#0C0C0D] border border-[#111110]/25 dark:border-[#3A3A40] text-[#111110] dark:text-[#F4F3EE]"
                >
                  {SECTIONS.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1.5 text-[#111110] dark:text-[#F4F3EE]">
                  Link source article
                </label>
                <select
                  value={linkedArticleId}
                  onChange={(e) => setLinkedArticleId(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm rounded-lg bg-[#F4F3EE] dark:bg-[#0C0C0D] border border-[#111110]/25 dark:border-[#3A3A40] text-[#111110] dark:text-[#F4F3EE]"
                >
                  <option value="">None</option>
                  {articles.map((a) => (
                    <option key={a.id} value={a.id}>{a.title.slice(0, 48)}</option>
                  ))}
                </select>
              </div>
            </div>

            {!shortVideoUrl && (
              <div>
                <span className="block text-xs font-bold mb-2 text-[#111110] dark:text-[#F4F3EE]">
                  Pick background cover
                </span>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                  {COVER_OPTIONS.map((opt) => (
                    <button
                      key={opt.url}
                      type="button"
                      onClick={() => setShortCover(opt.url)}
                      className={`aspect-[3/4] rounded-lg overflow-hidden border-2 cursor-pointer ${
                        shortCover === opt.url
                          ? 'border-[#111110] ring-1 ring-[#111110]'
                          : 'border-transparent opacity-75 hover:opacity-100'
                      }`}
                      title={opt.label}
                    >
                      <img src={opt.url} alt={opt.label} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {error && <p className="text-xs font-semibold text-[#B42318] dark:text-[#F28E86]">{error}</p>}

            <button
              type="submit"
              className="w-full py-3 text-sm font-bold rounded-lg bg-[#111110] hover:bg-[#2B2B2A] text-white border border-[#111110] dark:bg-white dark:hover:bg-[#E5E5E5] dark:text-[#0C0C0D] dark:border-white cursor-pointer"
            >
              Post Short Video
            </button>
          </form>
        )}

        {tab === 'article' && (
          <form onSubmit={handleSubmitArticle} className="space-y-4">
            <div>
              <label className="block text-xs font-bold mb-1.5 text-[#111110] dark:text-[#F4F3EE]">
                Headline
              </label>
              <input
                type="text"
                value={artTitle}
                onChange={(e) => setArtTitle(e.target.value)}
                placeholder="Write a clear, punchy news headline"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#F4F3EE] dark:bg-[#0C0C0D] border border-[#111110]/25 dark:border-[#3A3A40] text-[#111110] dark:text-[#F4F3EE]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1.5 text-[#111110] dark:text-[#F4F3EE]">
                Short summary / deck
              </label>
              <input
                type="text"
                value={artDeck}
                onChange={(e) => setArtDeck(e.target.value)}
                placeholder="Summarize the story in one crisp sentence"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#F4F3EE] dark:bg-[#0C0C0D] border border-[#111110]/25 dark:border-[#3A3A40] text-[#111110] dark:text-[#F4F3EE]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold mb-1.5 text-[#111110] dark:text-[#F4F3EE]">
                  Section
                </label>
                <select
                  value={artSection}
                  onChange={(e) => setArtSection(e.target.value as SectionCategory)}
                  className="w-full px-3 py-2.5 text-sm rounded-lg bg-[#F4F3EE] dark:bg-[#0C0C0D] border border-[#111110]/25 dark:border-[#3A3A40] text-[#111110] dark:text-[#F4F3EE]"
                >
                  {SECTIONS.map((s) => (
                    <option key={s} value={s}>{s}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1.5 text-[#111110] dark:text-[#F4F3EE]">
                  News region
                </label>
                <select
                  value={artRegion}
                  onChange={(e) => setArtRegion(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm rounded-lg bg-[#F4F3EE] dark:bg-[#0C0C0D] border border-[#111110]/25 dark:border-[#3A3A40] text-[#111110] dark:text-[#F4F3EE]"
                >
                  <option value="Worldwide">Worldwide</option>
                  {NEWS_COUNTRIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold mb-1.5 text-[#111110] dark:text-[#F4F3EE]">
                  City
                </label>
                <input
                  type="text"
                  value={artLocation}
                  onChange={(e) => setArtLocation(e.target.value)}
                  placeholder="Karachi, London..."
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#F4F3EE] dark:bg-[#0C0C0D] border border-[#111110]/25 dark:border-[#3A3A40] text-[#111110] dark:text-[#F4F3EE]"
                />
              </div>
            </div>

            <div>
              <span className="block text-xs font-bold mb-2 text-[#111110] dark:text-[#F4F3EE]">
                Cover photo
              </span>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {COVER_OPTIONS.map((opt) => (
                  <button
                    key={opt.url}
                    type="button"
                    onClick={() => setArtCover(opt.url)}
                    className={`aspect-[4/3] rounded-lg overflow-hidden border-2 cursor-pointer ${
                      artCover === opt.url
                        ? 'border-[#111110] ring-1 ring-[#111110]'
                        : 'border-transparent opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img src={opt.url} alt={opt.label} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold mb-1.5 text-[#111110] dark:text-[#F4F3EE]">
                Full story body
              </label>
              <textarea
                rows={5}
                value={artBody}
                onChange={(e) => setArtBody(e.target.value)}
                placeholder="Write paragraphs separated by new lines..."
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#F4F3EE] dark:bg-[#0C0C0D] border border-[#111110]/25 dark:border-[#3A3A40] text-[#111110] dark:text-[#F4F3EE]"
              />
            </div>

            {error && <p className="text-xs font-semibold text-[#B42318] dark:text-[#F28E86]">{error}</p>}

            <button
              type="submit"
              className="w-full py-3 text-sm font-bold rounded-lg bg-[#111110] hover:bg-[#2B2B2A] text-white border border-[#111110] dark:bg-white dark:hover:bg-[#E5E5E5] dark:text-[#0C0C0D] dark:border-white cursor-pointer"
            >
              Publish Article to Feed
            </button>
          </form>
        )}

        {tab === 'debate' && (
          <form onSubmit={handleSubmitDebate} className="space-y-4">
            <div>
              <label className="block text-xs font-bold mb-1.5 text-[#111110] dark:text-[#F4F3EE]">
                Debate question
              </label>
              <input
                type="text"
                value={debQuestion}
                onChange={(e) => setDebQuestion(e.target.value)}
                placeholder="Should universities ban AI-written essays in exams?"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#F4F3EE] dark:bg-[#0C0C0D] border border-[#111110]/25 dark:border-[#3A3A40] text-[#111110] dark:text-[#F4F3EE]"
              />
            </div>

            <div>
              <label className="block text-xs font-bold mb-1.5 text-[#111110] dark:text-[#F4F3EE]">
                Context / background
              </label>
              <textarea
                rows={2}
                value={debContext}
                onChange={(e) => setDebContext(e.target.value)}
                placeholder="Briefly frame why people are arguing about this topic..."
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#F4F3EE] dark:bg-[#0C0C0D] border border-[#111110]/25 dark:border-[#3A3A40] text-[#111110] dark:text-[#F4F3EE]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold mb-1.5 text-[#111110] dark:text-[#D4D4D8]">
                  FOR (Pro) stance
                </label>
                <input
                  type="text"
                  value={debFor}
                  onChange={(e) => setDebFor(e.target.value)}
                  placeholder="Best case for YES..."
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#F4F3EE] dark:bg-[#0C0C0D] border border-[#111110]/25 dark:border-[#3A3A40] text-[#111110] dark:text-[#F4F3EE]"
                />
              </div>
              <div>
                <label className="block text-xs font-bold mb-1.5 text-[#B42318] dark:text-[#F28E86]">
                  AGAINST (Con) stance
                </label>
                <input
                  type="text"
                  value={debAgainst}
                  onChange={(e) => setDebAgainst(e.target.value)}
                  placeholder="Best case for NO..."
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#F4F3EE] dark:bg-[#0C0C0D] border border-[#111110]/25 dark:border-[#3A3A40] text-[#111110] dark:text-[#F4F3EE]"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold mb-1.5 text-[#111110] dark:text-[#F4F3EE]">
                Section
              </label>
              <select
                value={debSection}
                onChange={(e) => setDebSection(e.target.value as SectionCategory)}
                className="w-full px-3 py-2.5 text-sm rounded-lg bg-[#F4F3EE] dark:bg-[#0C0C0D] border border-[#111110]/25 dark:border-[#3A3A40] text-[#111110] dark:text-[#F4F3EE]"
              >
                {SECTIONS.map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            {error && <p className="text-xs font-semibold text-[#B42318] dark:text-[#F28E86]">{error}</p>}

            <button
              type="submit"
              className="w-full py-3 text-sm font-bold rounded-lg bg-[#111110] hover:bg-[#2B2B2A] text-white border border-[#111110] dark:bg-white dark:hover:bg-[#E5E5E5] dark:text-[#0C0C0D] dark:border-white cursor-pointer"
            >
              Launch Debate Topic
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
