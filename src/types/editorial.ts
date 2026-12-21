export type SectionCategory = 'World' | 'Business' | 'Crypto' | 'Culture' | 'Science';

export type NewsScope = 'worldwide' | 'country' | 'both';

export type FilterView = 'For You' | 'All' | SectionCategory | 'Saved';

export type AppTab = 'Feed' | 'Shorts' | 'Debates' | 'Messages' | 'Profile';

export type EditionChoice = 'Morning Brief' | 'Weekly Review' | 'All Dispatches';

export type DebateStance = 'for' | 'against' | 'neutral';

export interface MarginNote {
  label: string;
  text: string;
}

export interface UserPreferences {
  regionScope: NewsScope;
  country: string;
  preferredCategories: SectionCategory[];
}

export interface UserAccount {
  id: string;
  name: string;
  handle: string;
  email: string;
  password: string;
  bio: string;
  avatarColor: string;
  avatarUrl?: string;
  country?: string;
  regionScope?: NewsScope;
  preferredCategories?: SectionCategory[];
  tags?: string[];
  followers: number;
  following: number;
  joinedAt: string;
}

export interface CreatorSummary {
  id: string;
  name: string;
  handle: string;
  role: string;
  bio?: string;
  location?: string;
  tags?: string[];
  avatarColor: string;
  avatarUrl?: string;
  followers: number;
}

export interface ArticleComment {
  id: string;
  authorName: string;
  authorHandle: string;
  avatarColor: string;
  text: string;
  createdAt: string;
}

export interface Article {
  id: string;
  section: SectionCategory;
  region?: string;
  kicker: string;
  title: string;
  deck: string;
  author: string;
  authorHandle?: string;
  authorRole: string;
  date: string;
  readTime: string;
  location: string;
  image?: string;
  imageAlt?: string;
  figureCaption?: string;
  featuredTier?: 'lead' | 'secondary' | 'spotlight' | 'standard';
  paragraphs: string[];
  pullQuote: {
    text: string;
    attribution: string;
  };
  marginNotes: MarginNote[];
  likesCount?: number;
  isUserCreated?: boolean;
  authorId?: string;
}

export interface ShortComment {
  id: string;
  authorName: string;
  authorHandle: string;
  avatarColor: string;
  text: string;
  createdAt: string;
}

export interface ShortVideo {
  id: string;
  creatorId: string;
  creatorName: string;
  creatorHandle: string;
  avatarColor: string;
  section: SectionCategory;
  headline: string;
  caption: string;
  duration: string;
  coverImage?: string;
  videoUrl?: string;
  accentGradient: string;
  linkedArticleId?: string;
  likes: number;
  comments: ShortComment[];
  createdAt: string;
}

export interface DebateReply {
  id: string;
  authorName: string;
  authorHandle: string;
  avatarColor: string;
  stance: DebateStance;
  text: string;
  createdAt: string;
  votes: number;
}

export interface DebateArgument {
  id: string;
  authorName: string;
  authorHandle: string;
  avatarColor: string;
  stance: DebateStance;
  text: string;
  createdAt: string;
  votes: number;
  replies: DebateReply[];
}

export interface DebateTopic {
  id: string;
  creatorId: string;
  authorName: string;
  authorHandle: string;
  section: SectionCategory;
  question: string;
  context: string;
  forClaim: string;
  againstClaim: string;
  forCount: number;
  againstCount: number;
  createdAt: string;
  arguments: DebateArgument[];
}

export interface ChatMessage {
  id: string;
  senderId: string;
  senderName: string;
  text: string;
  timestamp: string;
}

export interface ChatThread {
  id: string;
  participantName: string;
  participantHandle: string;
  participantRole: string;
  avatarColor: string;
  unread: boolean;
  messages: ChatMessage[];
}

export interface MarketIndex {
  symbol: string;
  name: string;
  value: string;
  change: string;
  direction: 'up' | 'down';
}

export interface SubscriptionState {
  email: string;
  edition: EditionChoice;
  subscribedAt: string;
}
