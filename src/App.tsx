import { FormEvent, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Bookmark,
  Check,
  Clapperboard,
  Code2,
  FileText,
  Home,
  MessageCircle,
  MessageSquareText,
  Play,
  SlidersHorizontal,
  User
} from 'lucide-react';
import { ARTICLES } from './data/articles';
import {
  ALL_SECTIONS,
  CREATORS,
  INITIAL_DEBATES,
  INITIAL_SHORTS,
  INITIAL_THREADS
} from './data/seedData';
import {
  AppTab,
  Article,
  ChatThread,
  CreatorSummary,
  DebateStance,
  DebateTopic,
  EditionChoice,
  FilterView,
  ShortVideo,
  SubscriptionState,
  UserAccount,
  UserPreferences
} from './types/editorial';
import { Header } from './components/Header';
import { UtilityRibbon } from './components/UtilityRibbon';
import { EditorialImage } from './components/EditorialImage';
import { ArticleReader } from './components/ArticleReader';
import { SearchOverlay } from './components/SearchOverlay';
import { SubscribeModal } from './components/SubscribeModal';
import { AuthModal } from './components/AuthModal';
import { CreateModal } from './components/CreateModal';
import { PreferencesModal } from './components/PreferencesModal';
import { CreatorProfileModal } from './components/CreatorProfileModal';
import { ShortsFeed } from './components/ShortsFeed';
import { DebatesArena } from './components/DebatesArena';
import { MessagesView } from './components/MessagesView';
import { ProfileView } from './components/ProfileView';
import { CodeHubModal } from './components/CodeHubModal';
import { useTheme } from './context/ThemeContext';
import { useAppDispatch, useAppSelector } from './store/store';
import {
  setActiveView as setReduxActiveView,
  toggleCompletedSnippet,
  toggleSavedArticle
} from './store/uiSlice';

const TAB_TO_PATH: Record<AppTab, string> = {
  Feed: '/',
  Shorts: '/shorts',
  Debates: '/debates',
  Messages: '/messages',
  Profile: '/profile'
};

function pathToTab(pathname: string): AppTab {
  if (pathname.startsWith('/shorts')) return 'Shorts';
  if (pathname.startsWith('/debates')) return 'Debates';
  if (pathname.startsWith('/messages')) return 'Messages';
  if (pathname.startsWith('/profile')) return 'Profile';
  return 'Feed';
}

const STORAGE_KEYS = {
  theme: 'the_daily_theme',
  saved: 'the_daily_saved_ids',
  subscription: 'the_daily_subscription',
  accounts: 'the_daily_accounts',
  currentUserId: 'the_daily_current_user_id',
  articles: 'the_daily_articles_v2',
  shorts: 'the_daily_shorts_v2',
  debates: 'the_daily_debates_v2',
  curriculumDone: 'the_daily_curriculum_done',
  threads: 'the_daily_threads_v2',
  likedShorts: 'the_daily_liked_shorts',
  following: 'the_daily_following',
  friends: 'the_daily_friends',
  votedDebateItems: 'the_daily_voted_items',
  guestPrefs: 'the_daily_guest_prefs'
};

const DEFAULT_PREFS: UserPreferences = {
  regionScope: 'both',
  country: 'Pakistan',
  preferredCategories: ALL_SECTIONS
};

const FILTER_OPTIONS: { label: string; value: FilterView }[] = [
  { label: 'For You', value: 'For You' },
  { label: 'All', value: 'All' },
  { label: 'World', value: 'World' },
  { label: 'Business', value: 'Business' },
  { label: 'Crypto', value: 'Crypto' },
  { label: 'Culture', value: 'Culture' },
  { label: 'Science', value: 'Science' },
  { label: 'Saved', value: 'Saved' }
];

const FOOTER_NAV: { label: string; tab: AppTab; icon: typeof Home }[] = [
  { label: 'Feed', tab: 'Feed', icon: Home },
  { label: 'Shorts', tab: 'Shorts', icon: Clapperboard },
  { label: 'Debates', tab: 'Debates', icon: MessageSquareText },
  { label: 'Messages', tab: 'Messages', icon: MessageCircle },
  { label: 'Profile', tab: 'Profile', icon: User }
];

function loadJSON<T>(key: string, fallback: T): T {
  if (typeof window === 'undefined') return fallback;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function mergeSeedById<T extends { id: string }>(stored: T[], defaults: T[]): T[] {
  const existingIds = new Set(stored.map((item) => item.id));
  const missing = defaults.filter((item) => !existingIds.has(item.id));
  return missing.length > 0 ? [...stored, ...missing] : stored;
}

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const dispatch = useAppDispatch();
  const savedIds = useAppSelector((state) => state.ui.savedIds);
  const activeView = useAppSelector((state) => state.ui.activeView);
  const completedSnippetIds = useAppSelector((state) => state.ui.completedSnippetIds);
  const location = useLocation();
  const navigate = useNavigate();
  const activeTab = pathToTab(location.pathname);

  const setActiveTab = useCallback(
    (tab: AppTab) => {
      navigate(TAB_TO_PATH[tab]);
    },
    [navigate]
  );

  const setActiveView = useCallback(
    (view: FilterView) => {
      dispatch(setReduxActiveView(view));
    },
    [dispatch]
  );

  const [accounts, setAccounts] = useState<UserAccount[]>(() =>
    loadJSON(STORAGE_KEYS.accounts, [])
  );
  const [currentUserId, setCurrentUserId] = useState<string | null>(() => {
    if (typeof window === 'undefined') return null;
    return window.localStorage.getItem(STORAGE_KEYS.currentUserId);
  });

  const [articles, setArticles] = useState<Article[]>(() =>
    mergeSeedById(loadJSON(STORAGE_KEYS.articles, ARTICLES), ARTICLES)
  );
  const [shorts, setShorts] = useState<ShortVideo[]>(() =>
    mergeSeedById(loadJSON(STORAGE_KEYS.shorts, INITIAL_SHORTS), INITIAL_SHORTS)
  );
  const [debates, setDebates] = useState<DebateTopic[]>(() =>
    mergeSeedById(loadJSON(STORAGE_KEYS.debates, INITIAL_DEBATES), INITIAL_DEBATES)
  );
  const [threads, setThreads] = useState<ChatThread[]>(() =>
    loadJSON(STORAGE_KEYS.threads, INITIAL_THREADS)
  );

  const [likedShortIds, setLikedShortIds] = useState<string[]>(() =>
    loadJSON(STORAGE_KEYS.likedShorts, [])
  );
  const [followingIds, setFollowingIds] = useState<string[]>(() =>
    loadJSON(STORAGE_KEYS.following, ['creator-elena'])
  );
  const [friendIds, setFriendIds] = useState<string[]>(() =>
    loadJSON(STORAGE_KEYS.friends, [])
  );
  const [votedItems, setVotedItems] = useState<Record<string, 'up' | 'down'>>(() =>
    loadJSON(STORAGE_KEYS.votedDebateItems, {})
  );
  const [subscription, setSubscription] = useState<SubscriptionState | null>(() =>
    loadJSON(STORAGE_KEYS.subscription, null)
  );

  const [activeShortId, setActiveShortId] = useState<string | null>(INITIAL_SHORTS[0]?.id || null);
  const [activeDebateId, setActiveDebateId] = useState<string | null>(INITIAL_DEBATES[0]?.id || null);
  const [activeThreadId, setActiveThreadId] = useState<string | null>(INITIAL_THREADS[0]?.id || null);
  const [selectedCreator, setSelectedCreator] = useState<CreatorSummary | null>(null);

  const [openArticleId, setOpenArticleId] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [subscribeOpen, setSubscribeOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);
  const [createDefaultTab, setCreateDefaultTab] = useState<'short' | 'article' | 'debate'>('short');
  const [prefsOpen, setPrefsOpen] = useState(false);
  const [prefsOnboarding, setPrefsOnboarding] = useState(false);
  const [guestPrefs, setGuestPrefs] = useState<UserPreferences>(() =>
    loadJSON(STORAGE_KEYS.guestPrefs, DEFAULT_PREFS)
  );
  const [codeHubOpen, setCodeHubOpen] = useState(false);

  const [briefEmail, setBriefEmail] = useState('');
  const [briefError, setBriefError] = useState('');

  const dispatchesRef = useRef<HTMLElement>(null);

  const currentUser = useMemo(
    () => accounts.find((a) => a.id === currentUserId) || null,
    [accounts, currentUserId]
  );

  const activePreferences = useMemo<UserPreferences>(() => {
    if (currentUser?.preferredCategories && currentUser.preferredCategories.length > 0) {
      return {
        regionScope: currentUser.regionScope || 'both',
        country: currentUser.country || 'Pakistan',
        preferredCategories: currentUser.preferredCategories
      };
    }
    return guestPrefs;
  }, [currentUser, guestPrefs]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.accounts, JSON.stringify(accounts));
  }, [accounts]);

  useEffect(() => {
    if (currentUserId) {
      window.localStorage.setItem(STORAGE_KEYS.currentUserId, currentUserId);
    } else {
      window.localStorage.removeItem(STORAGE_KEYS.currentUserId);
    }
  }, [currentUserId]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.articles, JSON.stringify(articles));
  }, [articles]);

  useEffect(() => {
    const serializable = shorts.map((s) =>
      s.videoUrl?.startsWith('blob:') ? { ...s, videoUrl: undefined } : s
    );
    window.localStorage.setItem(STORAGE_KEYS.shorts, JSON.stringify(serializable));
  }, [shorts]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.debates, JSON.stringify(debates));
  }, [debates]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.threads, JSON.stringify(threads));
  }, [threads]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.likedShorts, JSON.stringify(likedShortIds));
  }, [likedShortIds]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.following, JSON.stringify(followingIds));
  }, [followingIds]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.friends, JSON.stringify(friendIds));
  }, [friendIds]);

  useEffect(() => {
    window.localStorage.setItem(STORAGE_KEYS.votedDebateItems, JSON.stringify(votedItems));
  }, [votedItems]);

  useEffect(() => {
    if (subscription) {
      window.localStorage.setItem(STORAGE_KEYS.subscription, JSON.stringify(subscription));
    } else {
      window.localStorage.removeItem(STORAGE_KEYS.subscription);
    }
  }, [subscription]);

  useEffect(() => {
    const handleShortcut = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  const unreadMessages = useMemo(
    () => (currentUser ? threads.filter((t) => t.unread).length : 0),
    [threads, currentUser]
  );

  const leadArticle = useMemo(
    () => articles.find((a) => a.featuredTier === 'lead') || articles[0],
    [articles]
  );

  const filteredDispatches = useMemo(() => {
    if (activeView === 'Saved') {
      return articles.filter((a) => savedIds.includes(a.id));
    }
    if (activeView === 'All') {
      return articles.filter((a) => a.id !== leadArticle.id);
    }
    if (activeView === 'For You') {
      const matched = articles.filter((a) => {
        const categoryMatch = activePreferences.preferredCategories.includes(a.section);
        if (!categoryMatch) return false;
        const artRegion = a.region || 'Worldwide';
        if (activePreferences.regionScope === 'worldwide') {
          return artRegion === 'Worldwide';
        }
        if (activePreferences.regionScope === 'country') {
          return artRegion === activePreferences.country;
        }
        return artRegion === activePreferences.country || artRegion === 'Worldwide';
      });
      if (activePreferences.regionScope === 'both') {
        return [...matched].sort((a, b) => {
          const aLocal = a.region === activePreferences.country ? 0 : 1;
          const bLocal = b.region === activePreferences.country ? 0 : 1;
          return aLocal - bLocal;
        });
      }
      return matched;
    }
    return articles.filter((a) => a.section === activeView);
  }, [articles, activeView, savedIds, leadArticle.id, activePreferences]);

  const activeArticleIndex = useMemo(
    () => articles.findIndex((a) => a.id === openArticleId),
    [articles, openArticleId]
  );
  const activeArticle = activeArticleIndex >= 0 ? articles[activeArticleIndex] : null;

  const toggleSave = (articleId: string) => {
    dispatch(toggleSavedArticle(articleId));
  };

  const toggleLikeShort = (shortId: string) => {
    setLikedShortIds((prev) =>
      prev.includes(shortId) ? prev.filter((id) => id !== shortId) : [...prev, shortId]
    );
  };

  const toggleFollow = (creatorId: string) => {
    setFollowingIds((prev) =>
      prev.includes(creatorId) ? prev.filter((id) => id !== creatorId) : [...prev, creatorId]
    );
  };

  const toggleFriend = (creatorId: string) => {
    setFriendIds((prev) =>
      prev.includes(creatorId) ? prev.filter((id) => id !== creatorId) : [...prev, creatorId]
    );
  };

  const allKnownCreators = useMemo<CreatorSummary[]>(() => {
    const accountCreators: CreatorSummary[] = accounts.map((acc) => ({
      id: acc.id,
      name: acc.name,
      handle: acc.handle,
      role: 'Community Member',
      bio: acc.bio,
      location: acc.country,
      tags: acc.tags,
      avatarColor: acc.avatarColor,
      avatarUrl: acc.avatarUrl,
      followers: acc.followers
    }));
    return [...accountCreators, ...CREATORS];
  }, [accounts]);

  const handleViewCreator = (query: {
    id?: string;
    name?: string;
    handle?: string;
    role?: string;
  }) => {
    const byId = query.id
      ? allKnownCreators.find((c) => c.id === query.id)
      : undefined;
    const byHandle = query.handle
      ? allKnownCreators.find(
          (c) => c.handle.toLowerCase() === query.handle!.toLowerCase()
        )
      : undefined;
    const byName = query.name
      ? allKnownCreators.find(
          (c) => c.name.toLowerCase() === query.name!.toLowerCase()
        )
      : undefined;

    const matched = byId || byHandle || byName;
    if (matched) {
      setSelectedCreator(matched);
      return;
    }

    const fallbackName = query.name || query.handle?.replace(/^@/, '') || 'Creator';
    const slug = (query.handle || fallbackName)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-');
    setSelectedCreator({
      id: query.id || `creator-${slug}`,
      name: fallbackName,
      handle: query.handle || `@${fallbackName.toLowerCase().replace(/[^a-z0-9]+/g, '.')}`,
      role: query.role || 'Contributor',
      bio: 'Publishing news, short videos, and debate takes on THE DAILY.',
      avatarColor: '#27272A',
      followers: 420
    });
  };

  const handleMessageCreator = (creator: CreatorSummary) => {
    if (!currentUser) {
      setSelectedCreator(null);
      setAuthOpen(true);
      return;
    }
    const existing = threads.find(
      (t) =>
        t.participantHandle.toLowerCase() === creator.handle.toLowerCase() ||
        t.participantName.toLowerCase() === creator.name.toLowerCase()
    );
    if (existing) {
      setActiveThreadId(existing.id);
    } else {
      const newThreadId = `thread-${creator.id}`;
      const newThread: ChatThread = {
        id: newThreadId,
        participantName: creator.name,
        participantHandle: creator.handle,
        participantRole: creator.role,
        avatarColor: creator.avatarColor,
        unread: false,
        messages: []
      };
      setThreads((prev) => [newThread, ...prev]);
      setActiveThreadId(newThreadId);
    }
    setSelectedCreator(null);
    setActiveTab('Messages');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCreate = (defaultType: 'short' | 'article' | 'debate' = 'short') => {
    if (!currentUser) {
      setAuthOpen(true);
      return;
    }
    setCreateDefaultTab(defaultType);
    setCreateOpen(true);
  };

  const handleAuthSuccess = (user: UserAccount, isNew: boolean) => {
    if (isNew) {
      setAccounts((prev) => [user, ...prev]);
    }
    setCurrentUserId(user.id);
    setAuthOpen(false);
    setPrefsOnboarding(true);
    setPrefsOpen(true);
    setActiveTab('Feed');
    setActiveView('For You');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSavePreferences = (prefs: UserPreferences) => {
    setGuestPrefs(prefs);
    try {
      window.localStorage.setItem(STORAGE_KEYS.guestPrefs, JSON.stringify(prefs));
    } catch {
      // Ignore storage quota errors
    }
    if (currentUser) {
      setAccounts((prev) =>
        prev.map((acc) => (acc.id === currentUser.id ? { ...acc, ...prefs } : acc))
      );
    }
    setPrefsOpen(false);
    setPrefsOnboarding(false);
    setActiveTab('Feed');
    setActiveView('For You');
    setTimeout(() => {
      dispatchesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const handleUpdateProfile = (
    updates: Partial<
      Pick<UserAccount, 'name' | 'handle' | 'bio' | 'avatarColor' | 'avatarUrl' | 'tags'>
    >
  ) => {
    if (!currentUser) return;
    setAccounts((prev) =>
      prev.map((acc) => (acc.id === currentUser.id ? { ...acc, ...updates } : acc))
    );
  };

  const handleLogout = () => {
    setCurrentUserId(null);
    setActiveTab('Feed');
  };

  const handleCreateShort = (short: ShortVideo) => {
    setShorts((prev) => [short, ...prev]);
    setActiveShortId(short.id);
    setActiveTab('Shorts');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCreateArticle = (article: Article) => {
    setArticles((prev) => [article, ...prev]);
    setActiveView('All');
    setActiveTab('Feed');
    setOpenArticleId(article.id);
  };

  const handleCreateDebate = (debate: DebateTopic) => {
    setDebates((prev) => [debate, ...prev]);
    setActiveDebateId(debate.id);
    setActiveTab('Debates');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddShortComment = (shortId: string, text: string) => {
    if (!currentUser) return;
    setShorts((prev) =>
      prev.map((s) =>
        s.id === shortId
          ? {
              ...s,
              comments: [
                ...s.comments,
                {
                  id: `sc-${Date.now()}`,
                  authorName: currentUser.name,
                  authorHandle: currentUser.handle,
                  avatarColor: currentUser.avatarColor,
                  text,
                  createdAt: 'Just now'
                }
              ]
            }
          : s
      )
    );
  };

  const handleVoteArgument = (debateId: string, argId: string, dir: 'up' | 'down') => {
    const prevVote = votedItems[argId];
    let delta = 0;
    const nextVotes = { ...votedItems };

    if (prevVote === dir) {
      delete nextVotes[argId];
      delta = dir === 'up' ? -1 : 1;
    } else if (!prevVote) {
      nextVotes[argId] = dir;
      delta = dir === 'up' ? 1 : -1;
    } else {
      nextVotes[argId] = dir;
      delta = dir === 'up' ? 2 : -2;
    }

    setVotedItems(nextVotes);
    setDebates((prev) =>
      prev.map((d) =>
        d.id === debateId
          ? {
              ...d,
              arguments: d.arguments.map((a) =>
                a.id === argId ? { ...a, votes: a.votes + delta } : a
              )
            }
          : d
      )
    );
  };

  const handleAddArgument = (debateId: string, stance: DebateStance, text: string) => {
    if (!currentUser) return;
    setDebates((prev) =>
      prev.map((d) =>
        d.id === debateId
          ? {
              ...d,
              forCount: stance === 'for' ? d.forCount + 1 : d.forCount,
              againstCount: stance === 'against' ? d.againstCount + 1 : d.againstCount,
              arguments: [
                {
                  id: `arg-${Date.now()}`,
                  authorName: currentUser.name,
                  authorHandle: currentUser.handle,
                  avatarColor: currentUser.avatarColor,
                  stance,
                  text,
                  createdAt: 'Just now',
                  votes: 1,
                  replies: []
                },
                ...d.arguments
              ]
            }
          : d
      )
    );
  };

  const handleAddReply = (
    debateId: string,
    argId: string,
    stance: DebateStance,
    text: string
  ) => {
    if (!currentUser) return;
    setDebates((prev) =>
      prev.map((d) =>
        d.id === debateId
          ? {
              ...d,
              arguments: d.arguments.map((a) =>
                a.id === argId
                  ? {
                      ...a,
                      replies: [
                        ...a.replies,
                        {
                          id: `rep-${Date.now()}`,
                          authorName: currentUser.name,
                          authorHandle: currentUser.handle,
                          avatarColor: currentUser.avatarColor,
                          stance,
                          text,
                          createdAt: 'Just now',
                          votes: 1
                        }
                      ]
                    }
                  : a
              )
            }
          : d
      )
    );
  };

  const handleSendMessage = (threadId: string, text: string) => {
    if (!currentUser) return;
    const timestamp = new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit'
    });
    setThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? {
              ...t,
              unread: false,
              messages: [
                ...t.messages,
                {
                  id: `msg-${Date.now()}`,
                  senderId: currentUser.id,
                  senderName: currentUser.name,
                  text,
                  timestamp
                }
              ]
            }
          : t
      )
    );
  };

  const handleMarkThreadRead = (threadId: string) => {
    setThreads((prev) =>
      prev.map((t) => (t.id === threadId ? { ...t, unread: false } : t))
    );
  };

  const handleSelectTab = (tab: AppTab) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggleSavedView = () => {
    setActiveTab('Feed');
    const nextView: FilterView = activeView === 'Saved' ? 'All' : 'Saved';
    setActiveView(nextView);
    setTimeout(() => {
      dispatchesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 40);
  };

  const handleSubscribe = (email: string, edition: EditionChoice) => {
    setSubscription({ email, edition, subscribedAt: new Date().toISOString() });
  };

  const handleInlineBriefSubmit = (event: FormEvent) => {
    event.preventDefault();
    const cleaned = briefEmail.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setBriefError('Please enter a valid email address.');
      return;
    }
    setBriefError('');
    handleSubscribe(cleaned, 'Morning Brief');
    setBriefEmail('');
  };

  const handleNavigateReader = (direction: 'prev' | 'next') => {
    if (activeArticleIndex < 0) return;
    const nextIdx = direction === 'next' ? activeArticleIndex + 1 : activeArticleIndex - 1;
    if (nextIdx >= 0 && nextIdx < articles.length) {
      setOpenArticleId(articles[nextIdx].id);
    }
  };

  const isShortsView = activeTab === 'Shorts';

  return (
    <div
      className={`${
        isShortsView ? 'h-[100dvh] overflow-hidden' : 'min-h-screen'
      } flex flex-col pb-[calc(3.5rem+env(safe-area-inset-bottom))] md:pb-0 bg-[#F4F3EE] text-[#111110] dark:bg-[#0C0C0D] dark:text-[#F4F3EE] transition-colors duration-200`}
    >
      <div className="shrink-0">
        <Header
          activeTab={activeTab}
          user={currentUser}
          unreadMessages={unreadMessages}
          onSelectTab={handleSelectTab}
          onOpenCreate={() => handleOpenCreate('short')}
          onOpenAuth={() => setAuthOpen(true)}
        />
      </div>

      <div className="shrink-0">
        <UtilityRibbon
          savedCount={savedIds.length}
          activeView={activeView}
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenSearch={() => setSearchOpen(true)}
          onToggleSavedView={handleToggleSavedView}
          onOpenCodeHub={() => setCodeHubOpen(true)}
        />
      </div>

      <main className={isShortsView ? 'flex-1 min-h-0 flex flex-col' : 'flex-1'}>
        {activeTab === 'Shorts' && (
          <ShortsFeed
            shorts={shorts}
            activeShortId={activeShortId}
            articles={articles}
            user={currentUser}
            likedShortIds={likedShortIds}
            followingIds={followingIds}
            onSelectShortId={setActiveShortId}
            onToggleLike={toggleLikeShort}
            onToggleFollow={toggleFollow}
            onAddComment={handleAddShortComment}
            onOpenArticle={(article) => setOpenArticleId(article.id)}
            onOpenCreateShort={() => handleOpenCreate('short')}
            onOpenAuth={() => setAuthOpen(true)}
            onViewCreator={handleViewCreator}
          />
        )}

        {activeTab === 'Debates' && (
          <DebatesArena
            debates={debates}
            activeDebateId={activeDebateId}
            user={currentUser}
            votedItems={votedItems}
            onSelectDebate={setActiveDebateId}
            onVoteArgument={handleVoteArgument}
            onAddArgument={handleAddArgument}
            onAddReply={handleAddReply}
            onOpenCreateDebate={() => handleOpenCreate('debate')}
            onOpenAuth={() => setAuthOpen(true)}
            onViewCreator={handleViewCreator}
          />
        )}

        {activeTab === 'Messages' && (
          <MessagesView
            threads={threads}
            activeThreadId={activeThreadId}
            user={currentUser}
            onSendMessage={handleSendMessage}
            onMarkThreadRead={handleMarkThreadRead}
            onOpenAuth={() => setAuthOpen(true)}
            onViewCreator={handleViewCreator}
          />
        )}

        {activeTab === 'Profile' && (
          <ProfileView
            user={currentUser}
            creators={allKnownCreators}
            articles={articles}
            shorts={shorts}
            debates={debates}
            savedIds={savedIds}
            followingIds={followingIds}
            friendIds={friendIds}
            onOpenAuth={() => setAuthOpen(true)}
            onLogout={handleLogout}
            onUpdateProfile={handleUpdateProfile}
            onOpenPreferences={() => {
              setPrefsOnboarding(false);
              setPrefsOpen(true);
            }}
            onToggleFollow={toggleFollow}
            onToggleAdd={toggleFriend}
            onViewCreator={handleViewCreator}
            onOpenCreate={handleOpenCreate}
            onOpenArticle={(article) => setOpenArticleId(article.id)}
            onOpenShort={(id) => {
              setActiveShortId(id);
              setActiveTab('Shorts');
            }}
            onOpenDebate={(id) => {
              setActiveDebateId(id);
              setActiveTab('Debates');
            }}
          />
        )}

        {activeTab === 'Feed' && (
          <>
            {/* 1. Top Featured Story */}
            <section className="max-w-[1280px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-5 pb-3 sm:pt-8 sm:pb-5">
              <div className="rounded-2xl overflow-hidden bg-[#FFFFFF] dark:bg-[#151517] border border-[#111110] dark:border-[#2D2D31] shadow-[5px_5px_0px_#111110] dark:shadow-[5px_5px_0px_rgba(255,255,255,0.14)] grid grid-cols-1 lg:grid-cols-12 items-stretch">
                <div className="lg:col-span-7 flex flex-col">
                  <button
                    type="button"
                    onClick={() => setOpenArticleId(leadArticle.id)}
                    className="group relative flex-1 text-left cursor-pointer"
                  >
                    <EditorialImage
                      src={leadArticle.image}
                      alt={leadArticle.imageAlt || leadArticle.title}
                      title={leadArticle.title}
                      aspectClass="aspect-[16/10] lg:aspect-auto lg:h-full lg:min-h-[380px]"
                      loading="eager"
                    />
                  </button>
                </div>

                <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#111110] dark:border-[#2D2D31]">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-mono text-[#55544E] dark:text-[#9C9CA3] mb-3">
                      <span className="font-bold text-[#111110] dark:text-[#D4D4D8]">
                        Top Story
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{leadArticle.section}</span>
                      <span aria-hidden="true">·</span>
                      <span>{leadArticle.readTime}</span>
                    </div>

                    <h1 className="font-display text-[clamp(1.8rem,3vw,2.5rem)] font-extrabold leading-[1.08] tracking-[-0.03em] text-[#111110] dark:text-[#F4F3EE] headline-balance">
                      <button
                        type="button"
                        onClick={() => setOpenArticleId(leadArticle.id)}
                        className="text-left hover:text-[#525252] dark:hover:text-white transition-colors cursor-pointer"
                      >
                        {leadArticle.title}
                      </button>
                    </h1>

                    <p className="mt-4 text-sm sm:text-[15px] leading-relaxed text-[#4B4A45] dark:text-[#B8B8C0]">
                      {leadArticle.deck}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#111110]/15 dark:border-[#2D2D31] flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setOpenArticleId(leadArticle.id)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold rounded-lg bg-[#111110] hover:bg-[#2B2B2A] text-white dark:bg-white dark:hover:bg-[#E5E5E5] dark:text-[#0C0C0D] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Read Story</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleSave(leadArticle.id)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2.5 text-sm font-semibold rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        savedIds.includes(leadArticle.id)
                          ? 'bg-[#111110] border-[#111110] text-white dark:bg-white dark:text-[#0C0C0D]'
                          : 'border-[#111110]/25 dark:border-[#3A3A40] text-[#111110] dark:text-[#F4F3EE] hover:border-[#111110] dark:hover:border-white'
                      }`}
                    >
                      <Bookmark
                        className="w-4 h-4"
                        fill={savedIds.includes(leadArticle.id) ? 'currentColor' : 'none'}
                      />
                      <span>{savedIds.includes(leadArticle.id) ? 'Saved' : 'Save'}</span>
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* Simple 3-Step Quick Action Bar so every visitor instantly understands the site */}
            <section className="max-w-[1280px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <button
                  type="button"
                  onClick={() => handleOpenCreate('short')}
                  className="p-4 rounded-xl bg-[#FFFFFF] dark:bg-[#151517] border border-[#111110]/20 dark:border-[#2D2D31] hover:border-[#111110] dark:hover:border-white flex items-center gap-3.5 text-left transition-all cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#111110] text-white dark:bg-white dark:text-[#0C0C0D] flex items-center justify-center shrink-0">
                    <Clapperboard className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#111110] dark:text-white">
                      Post a Short Video
                    </p>
                    <p className="text-xs text-[#55544E] dark:text-[#9C9CA3]">
                      Share news in vertical reels
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleOpenCreate('article')}
                  className="p-4 rounded-xl bg-[#FFFFFF] dark:bg-[#151517] border border-[#111110]/20 dark:border-[#2D2D31] hover:border-[#111110] dark:hover:border-white flex items-center gap-3.5 text-left transition-all cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#111110] text-white dark:bg-white dark:text-[#0C0C0D] flex items-center justify-center shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#111110] dark:text-white">
                      Write an Article
                    </p>
                    <p className="text-xs text-[#55544E] dark:text-[#9C9CA3]">
                      Publish stories to the feed
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => handleOpenCreate('debate')}
                  className="p-4 rounded-xl bg-[#FFFFFF] dark:bg-[#151517] border border-[#111110]/20 dark:border-[#2D2D31] hover:border-[#111110] dark:hover:border-white flex items-center gap-3.5 text-left transition-all cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#111110] text-white dark:bg-white dark:text-[#0C0C0D] flex items-center justify-center shrink-0">
                    <MessageSquareText className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#111110] dark:text-white">
                      Start a Debate
                    </p>
                    <p className="text-xs text-[#55544E] dark:text-[#9C9CA3]">
                      Argue For vs Against any topic
                    </p>
                  </div>
                </button>
              </div>
            </section>

            {/* 2. Short News Videos Strip */}
            <section className="max-w-[1280px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
              <div className="flex items-center justify-between gap-4 mb-5">
                <div>
                  <div className="flex items-center gap-2">
                    <Clapperboard className="w-5 h-5 text-[#111110] dark:text-white" />
                    <h2 className="font-display text-xl sm:text-2xl font-extrabold tracking-[-0.03em] text-[#111110] dark:text-[#F4F3EE]">
                      Short Videos
                    </h2>
                  </div>
                  <p className="text-xs text-[#55544E] dark:text-[#9C9CA3] mt-0.5">
                    Tap any reel to watch, like, and comment
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleSelectTab('Shorts')}
                  className="text-xs font-bold text-[#111110] dark:text-[#D4D4D8] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                >
                  View all Shorts →
                </button>
              </div>

              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
                {shorts.slice(0, 4).map((short) => (
                  <button
                    key={short.id}
                    type="button"
                    onClick={() => {
                      setActiveShortId(short.id);
                      handleSelectTab('Shorts');
                    }}
                    className="group relative aspect-[9/13] rounded-2xl overflow-hidden bg-[#111110] border border-[#111110] dark:border-[#2D2D31] text-left transition-transform duration-200 hover:-translate-y-1 hover:shadow-[4px_4px_0px_#111110] dark:hover:shadow-[4px_4px_0px_rgba(255,255,255,0.22)] cursor-pointer"
                  >
                    {short.coverImage && (
                      <img
                        src={short.coverImage}
                        alt={short.headline}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/15" />
                    <div className="absolute top-3 left-3 w-8 h-8 rounded-full bg-white text-[#111110] flex items-center justify-center">
                      <Play className="w-3.5 h-3.5 ml-0.5" fill="currentColor" />
                    </div>
                    <div className="absolute inset-x-0 bottom-0 p-4 text-white">
                      <p className="text-[11px] font-mono text-white/80">
                        {short.creatorHandle} · {short.duration}
                      </p>
                      <p className="mt-1 font-display text-sm font-bold leading-snug line-clamp-3">
                        {short.headline}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* 3. Unified Articles Feed + Simple Debates Sidebar */}
            <section
              ref={dispatchesRef}
              id="articles"
              className="max-w-[1280px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 scroll-mt-20"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
                {/* Clean Article Feed */}
                <div className="lg:col-span-8 min-w-0">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3.5 sm:gap-4 pb-4 border-b-2 border-[#111110] dark:border-[#F4F3EE]">
                    <div>
                      <h2 className="font-display text-2xl font-extrabold tracking-[-0.03em] text-[#111110] dark:text-[#F4F3EE]">
                        {activeView === 'Saved'
                          ? 'Saved Articles'
                          : activeView === 'For You'
                          ? 'Your Feed'
                          : 'All Articles'}
                      </h2>
                      <p className="mt-0.5 text-xs text-[#55544E] dark:text-[#9C9CA3]">
                        {activeView === 'For You'
                          ? 'Tailored by your selected region and favorite topics'
                          : 'Filter by topic or open any article to read in full'}
                      </p>
                    </div>

                    <div
                      role="tablist"
                      aria-label="Filter articles"
                      className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5 w-full sm:w-auto"
                    >
                      {FILTER_OPTIONS.map((option) => {
                        const isSelected = activeView === option.value;
                        return (
                          <button
                            key={option.value}
                            role="tab"
                            aria-selected={isSelected}
                            type="button"
                            onClick={() => setActiveView(option.value)}
                            className={`px-3 py-1.5 text-xs font-bold rounded-lg border whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-[#111110] border-[#111110] text-white dark:bg-white dark:border-white dark:text-[#0C0C0D]'
                                : 'bg-[#FFFFFF] dark:bg-[#151517] border-[#111110]/20 dark:border-[#2D2D31] text-[#4B4A45] dark:text-[#B4B4BC] hover:border-[#111110] dark:hover:border-white'
                            }`}
                          >
                            {option.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {activeView === 'For You' && (
                    <div className="mt-4 px-4 py-3 rounded-xl bg-[#EBEAE2]/80 dark:bg-[#151517] border border-[#111110]/15 dark:border-[#2D2D31] flex flex-wrap items-center justify-between gap-3">
                      <p className="text-xs font-mono text-[#4B4A45] dark:text-[#B8B8C0]">
                        Region:{' '}
                        <strong className="text-[#111110] dark:text-white">
                          {activePreferences.regionScope === 'country'
                            ? activePreferences.country
                            : activePreferences.regionScope === 'both'
                            ? `Worldwide + ${activePreferences.country}`
                            : 'Worldwide'}
                        </strong>
                        {' · '}
                        Topics:{' '}
                        <strong className="text-[#111110] dark:text-white">
                          {activePreferences.preferredCategories.join(', ')}
                        </strong>
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          setPrefsOnboarding(false);
                          setPrefsOpen(true);
                        }}
                        className="inline-flex items-center gap-1.5 text-xs font-bold text-[#111110] dark:text-white hover:underline cursor-pointer shrink-0"
                      >
                        <SlidersHorizontal className="w-3.5 h-3.5" />
                        <span>Customize</span>
                      </button>
                    </div>
                  )}

                  {filteredDispatches.length === 0 ? (
                    <div className="mt-6 p-10 rounded-2xl bg-[#FFFFFF] dark:bg-[#151517] border border-[#111110] dark:border-[#2D2D31] text-center">
                      <p className="font-display text-xl font-bold text-[#111110] dark:text-[#F4F3EE]">
                        {activeView === 'Saved'
                          ? 'No saved articles yet'
                          : 'No stories match your current filters'}
                      </p>
                      <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                        {activeView === 'For You' && (
                          <button
                            type="button"
                            onClick={() => {
                              setPrefsOnboarding(false);
                              setPrefsOpen(true);
                            }}
                            className="px-4 py-2 text-xs font-bold rounded-lg bg-[#111110] text-white dark:bg-white dark:text-[#0C0C0D] cursor-pointer"
                          >
                            Edit preferences
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => setActiveView('All')}
                          className="px-4 py-2 text-xs font-bold rounded-lg border border-[#111110]/30 dark:border-[#3A3A40] text-[#111110] dark:text-white cursor-pointer"
                        >
                          Show all articles
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="mt-5 space-y-4">
                      {filteredDispatches.map((article) => {
                        const saved = savedIds.includes(article.id);
                        const regionLabel = article.region || 'Worldwide';
                        return (
                          <article
                            key={article.id}
                            className="p-4 sm:p-5 rounded-2xl bg-[#FFFFFF] dark:bg-[#151517] border border-[#111110]/20 dark:border-[#2D2D31] hover:border-[#111110] dark:hover:border-white grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-5 items-center transition-colors"
                          >
                            <div className={`min-w-0 ${article.image ? 'sm:col-span-8' : 'sm:col-span-12'}`}>
                              <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#55544E] dark:text-[#9C9CA3] mb-1.5">
                                <span className="font-bold text-[#111110] dark:text-[#D4D4D8]">
                                  {article.section}
                                </span>
                                <span aria-hidden="true">·</span>
                                <span>{regionLabel}</span>
                                <span aria-hidden="true">·</span>
                                <span className="tabular-nums">{article.date}</span>
                              </div>

                              <h3 className="font-display text-lg sm:text-xl font-extrabold leading-snug tracking-[-0.02em] text-[#111110] dark:text-[#F4F3EE] headline-balance">
                                <button
                                  type="button"
                                  onClick={() => setOpenArticleId(article.id)}
                                  className="text-left hover:text-[#525252] dark:hover:text-white transition-colors cursor-pointer"
                                >
                                  {article.title}
                                </button>
                              </h3>

                              <p className="mt-1.5 text-sm leading-relaxed text-[#4B4A45] dark:text-[#B8B8C0] line-clamp-2">
                                {article.deck}
                              </p>

                              <div className="mt-3.5 flex items-center justify-between gap-4">
                                <span className="text-xs text-[#55544E] dark:text-[#9C9CA3]">
                                  <button
                                    type="button"
                                    onClick={() =>
                                      handleViewCreator({
                                        id: article.authorId,
                                        name: article.author,
                                        handle: article.authorHandle,
                                        role: article.authorRole
                                      })
                                    }
                                    className="font-bold text-[#111110] dark:text-[#F4F3EE] hover:underline cursor-pointer"
                                  >
                                    {article.author}
                                  </button>{' '}
                                  · {article.readTime}
                                </span>

                                <button
                                  type="button"
                                  onClick={() => toggleSave(article.id)}
                                  className={`inline-flex items-center gap-1.5 text-xs font-bold transition-colors cursor-pointer ${
                                    saved
                                      ? 'text-[#111110] dark:text-[#D4D4D8]'
                                      : 'text-[#76756F] hover:text-[#111110] dark:hover:text-white'
                                  }`}
                                >
                                  <Bookmark className="w-3.5 h-3.5" fill={saved ? 'currentColor' : 'none'} />
                                  <span>{saved ? 'Saved' : 'Save'}</span>
                                </button>
                              </div>
                            </div>

                            {article.image && (
                              <div className="sm:col-span-4">
                                <button
                                  type="button"
                                  onClick={() => setOpenArticleId(article.id)}
                                  className="group block w-full rounded-xl overflow-hidden border border-[#111110]/20 dark:border-[#2D2D31] cursor-pointer"
                                >
                                  <EditorialImage
                                    src={article.image}
                                    alt={article.imageAlt || article.title}
                                    title={article.title}
                                    aspectClass="aspect-[16/10] sm:aspect-[4/3]"
                                  />
                                </button>
                              </div>
                            )}
                          </article>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Right rail: Simple Active Debates Card */}
                <aside className="lg:col-span-4">
                  <div className="sticky top-24 p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#151517] border border-[#111110] dark:border-[#2D2D31]">
                    <div className="flex items-center justify-between pb-3 border-b-2 border-[#111110] dark:border-white">
                      <div className="flex items-center gap-2">
                        <MessageSquareText className="w-4 h-4 text-[#111110] dark:text-white" />
                        <h2 className="font-display text-lg font-extrabold text-[#111110] dark:text-[#F4F3EE]">
                          Live Debates
                        </h2>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleSelectTab('Debates')}
                        className="text-xs font-bold text-[#111110] dark:text-[#D4D4D8] hover:underline cursor-pointer"
                      >
                        See all
                      </button>
                    </div>
                    <p className="mt-2.5 text-xs text-[#55544E] dark:text-[#9C9CA3]">
                      Tap a topic to vote and argue your side
                    </p>

                    <div className="mt-3 divide-y divide-[#111110]/12 dark:divide-[#2D2D31]">
                      {debates.slice(0, 3).map((deb) => {
                        const total = Math.max(1, deb.forCount + deb.againstCount);
                        const pct = Math.round((deb.forCount / total) * 100);
                        return (
                          <button
                            key={deb.id}
                            type="button"
                            onClick={() => {
                              setActiveDebateId(deb.id);
                              handleSelectTab('Debates');
                            }}
                            className="w-full py-4 last:pb-0 text-left group cursor-pointer"
                          >
                            <p className="font-display text-[15px] font-bold leading-snug text-[#111110] dark:text-[#F4F3EE] group-hover:text-[#525252] dark:group-hover:text-white transition-colors">
                              {deb.question}
                            </p>
                            <div className="mt-2.5 h-2 w-full rounded-full overflow-hidden bg-[#D4D4D4] dark:bg-[#3F3F46] flex">
                              <div className="bg-[#111110] dark:bg-white" style={{ width: `${pct}%` }} />
                            </div>
                            <p className="mt-1.5 text-[11px] font-mono tabular-nums text-[#55544E] dark:text-[#9C9CA3]">
                              For {pct}% · Against {100 - pct}%
                            </p>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </aside>
              </div>
            </section>

            {/* 4. Simple Newsletter Signup */}
            <section className="max-w-[1280px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
              <div className="rounded-2xl bg-[#111110] text-white border border-[#111110] dark:bg-[#17171A] dark:border-[#3A3A40] shadow-[6px_6px_0px_rgba(17,17,16,0.22)] dark:shadow-[6px_6px_0px_rgba(255,255,255,0.16)] p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
                <div className="lg:col-span-7">
                  <h2 className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] headline-balance">
                    Get the daily news summary by email.
                  </h2>
                  <p className="mt-2 text-sm text-white/75">
                    One calm email every morning. Unsubscribe anytime.
                  </p>
                </div>

                <div className="lg:col-span-5">
                  {subscription ? (
                    <div className="flex items-start gap-3 p-4 rounded-xl bg-white/10 border border-white/25 text-white">
                      <Check className="w-4 h-4 text-white shrink-0 mt-0.5" strokeWidth={2.5} />
                      <div className="text-xs">
                        <p className="font-bold">Subscribed — {subscription.edition}</p>
                        <p className="mt-1 text-white/80">
                          Confirmed for {subscription.email}.{' '}
                          <button
                            type="button"
                            onClick={() => setSubscribeOpen(true)}
                            className="underline text-white cursor-pointer"
                          >
                            Manage
                          </button>
                        </p>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleInlineBriefSubmit} className="space-y-2">
                      <div className="flex flex-col sm:flex-row gap-2.5">
                        <input
                          type="email"
                          value={briefEmail}
                          onChange={(e) => setBriefEmail(e.target.value)}
                          placeholder="you@domain.com"
                          className="flex-1 px-4 py-3 text-sm font-medium rounded-lg bg-[#FFFFFF] border border-[#111110] text-[#111110]"
                        />
                        <button
                          type="submit"
                          className="px-6 py-3 text-sm font-bold rounded-lg bg-white hover:bg-[#E5E5E5] text-[#111110] whitespace-nowrap cursor-pointer"
                        >
                          Join Free
                        </button>
                      </div>
                      {briefError && <p className="text-xs font-bold text-[#FCA5A5]">{briefError}</p>}
                    </form>
                  )}
                </div>
              </div>
            </section>
          </>
        )}
      </main>

      {/* Clean Footer with matching nav icons */}
      {!isShortsView && (
        <footer className="border-t border-[#111110] dark:border-[#2D2D31] bg-[#EBEAE2] dark:bg-[#121214]">
          <div className="max-w-[1280px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div>
              <button
                type="button"
                onClick={() => handleSelectTab('Feed')}
                className="flex flex-col items-start leading-none cursor-pointer group"
              >
                <span className="inline-flex items-center gap-1 mb-0.5 text-[9px] font-mono font-semibold tracking-[0.22em] text-[#55544E] dark:text-[#9C9CA3] group-hover:text-[#111110] dark:group-hover:text-white transition-colors">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    aria-hidden="true"
                    className="w-2.5 h-2.5 shrink-0"
                  >
                    <path
                      d="M3.5 5L12 19.5L20.5 5H16.2L12 12.6L7.8 5H3.5Z"
                      fill="currentColor"
                    />
                    <circle cx="12" cy="5.5" r="1.75" fill="currentColor" />
                  </svg>
                  <span>VYRO</span>
                </span>
                <span className="font-display text-xl font-extrabold leading-none tracking-[-0.04em] text-[#111110] dark:text-[#F4F3EE]">
                  THE DAILY
                </span>
              </button>
              <p className="mt-1 text-xs text-[#4B4A45] dark:text-[#9C9CA3]">
                Read news · Watch Shorts · Debate topics · Message creators
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4 text-xs font-bold text-[#4B4A45] dark:text-[#9C9CA3]">
              {FOOTER_NAV.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.tab}
                    type="button"
                    onClick={() => handleSelectTab(item.tab)}
                    className="inline-flex items-center gap-1.5 hover:text-[#111110] dark:hover:text-white cursor-pointer"
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
              <button
                type="button"
                onClick={() => setCodeHubOpen(true)}
                className="inline-flex items-center gap-1.5 hover:text-[#111110] dark:hover:text-white cursor-pointer"
              >
                <Code2 className="w-3.5 h-3.5" />
                <span>Code Hub</span>
              </button>
            </div>
          </div>
        </footer>
      )}

      {/* Modals */}
      {activeArticle && (
        <ArticleReader
          article={activeArticle}
          isSaved={savedIds.includes(activeArticle.id)}
          onToggleSave={toggleSave}
          onClose={() => setOpenArticleId(null)}
          onNavigate={handleNavigateReader}
          hasPrev={activeArticleIndex > 0}
          hasNext={activeArticleIndex < articles.length - 1}
          onViewCreator={handleViewCreator}
        />
      )}

      {searchOpen && (
        <SearchOverlay
          articles={articles}
          onClose={() => setSearchOpen(false)}
          onSelectArticle={(article) => setOpenArticleId(article.id)}
        />
      )}

      {subscribeOpen && (
        <SubscribeModal
          existingSubscription={subscription}
          onSubscribe={handleSubscribe}
          onUnsubscribe={() => setSubscription(null)}
          onClose={() => setSubscribeOpen(false)}
        />
      )}

      {authOpen && (
        <AuthModal
          existingAccounts={accounts}
          onAuthSuccess={handleAuthSuccess}
          onClose={() => setAuthOpen(false)}
        />
      )}

      {createOpen && currentUser && (
        <CreateModal
          defaultTab={createDefaultTab}
          user={currentUser}
          articles={articles}
          onCreateShort={handleCreateShort}
          onCreateArticle={handleCreateArticle}
          onCreateDebate={handleCreateDebate}
          onClose={() => setCreateOpen(false)}
        />
      )}

      {prefsOpen && (
        <PreferencesModal
          initialPreferences={activePreferences}
          isOnboarding={prefsOnboarding}
          onSave={handleSavePreferences}
          onClose={() => {
            setPrefsOpen(false);
            setPrefsOnboarding(false);
          }}
        />
      )}

      {selectedCreator && (
        <CreatorProfileModal
          creator={selectedCreator}
          articles={articles}
          shorts={shorts}
          debates={debates}
          isSelf={currentUser?.id === selectedCreator.id}
          isFollowing={followingIds.includes(selectedCreator.id)}
          isAdded={friendIds.includes(selectedCreator.id)}
          onToggleFollow={toggleFollow}
          onToggleAdd={toggleFriend}
          onMessage={handleMessageCreator}
          onOpenArticle={(article) => setOpenArticleId(article.id)}
          onOpenShort={(id) => {
            setActiveShortId(id);
            setActiveTab('Shorts');
          }}
          onOpenDebate={(id) => {
            setActiveDebateId(id);
            setActiveTab('Debates');
          }}
          onClose={() => setSelectedCreator(null)}
        />
      )}

      {codeHubOpen && (
        <CodeHubModal
          completedIds={completedSnippetIds}
          onToggleCompleted={(snippetId) => dispatch(toggleCompletedSnippet(snippetId))}
          onClose={() => setCodeHubOpen(false)}
        />
      )}
    </div>
  );
}
