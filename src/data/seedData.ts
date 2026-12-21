import {
  ChatThread,
  CreatorSummary,
  DebateTopic,
  SectionCategory,
  ShortVideo
} from '../types/editorial';

export const ALL_SECTIONS: SectionCategory[] = [
  'World',
  'Business',
  'Crypto',
  'Culture',
  'Science'
];

export const NEWS_COUNTRIES = [
  'Pakistan',
  'India',
  'United States',
  'United Kingdom',
  'UAE',
  'Canada',
  'Germany',
  'Australia',
  'Japan',
  'Other'
];

export const AVATAR_COLORS = [
  '#27272A',
  '#111110',
  '#52525B',
  '#3F3F46',
  '#18181B',
  '#71717A'
];

export const COVER_OPTIONS = [
  {
    label: 'Electric Port',
    url: '/src/assets/images/hero_lead_dispatch_1797885738354.jpg'
  },
  {
    label: 'Finance Plaza',
    url: '/src/assets/images/feature_business_grid_1797885739819.jpg'
  },
  {
    label: 'Observatory Dome',
    url: '/src/assets/images/feature_science_lab_1797885739917.jpg'
  },
  {
    label: 'Gallery Light',
    url: '/src/assets/images/feature_culture_museum_1797885739627.jpg'
  },
  {
    label: 'Civic Courtyard',
    url: '/src/assets/images/feature_world_diplomacy_1797885739166.jpg'
  },
  {
    label: 'North Sea Wind',
    url: '/src/assets/images/spotlight_energy_essay_1797885740909.jpg'
  },
  {
    label: 'Trading Floor',
    url: '/src/assets/images/crypto_trading_desk_1797889742039.jpg'
  },
  {
    label: 'Custody Vault',
    url: '/src/assets/images/bitcoin_custody_vault_1797889742019.jpg'
  }
];

export const CREATORS: CreatorSummary[] = [
  {
    id: 'creator-elena',
    name: 'Elena Lindholm',
    handle: '@elena.reports',
    role: 'Trade & Climate Reporter',
    bio: 'Covering global shipping, clean energy grids, and regulated digital asset custody across Europe.',
    location: 'Rotterdam',
    avatarColor: '#27272A',
    followers: 14200
  },
  {
    id: 'creator-priya',
    name: 'Dr. Priya Nair',
    handle: '@priya.space',
    role: 'Science Correspondent',
    bio: 'Astrophysics, climate systems, and open science. Making complex research clear in under a minute.',
    location: 'Geneva',
    avatarColor: '#3F3F46',
    followers: 21800
  },
  {
    id: 'creator-hannah',
    name: 'Hannah Okafor',
    handle: '@hannah.spaces',
    role: 'Architecture Critic',
    bio: 'Cities, museums, media habits, and how design shapes everyday life.',
    location: 'London',
    avatarColor: '#18181B',
    followers: 9400
  },
  {
    id: 'creator-marcus',
    name: 'Marcus Bennett',
    handle: '@marcus.markets',
    role: 'Financial & Crypto Editor',
    bio: 'Tracking capital markets, spot crypto ETFs, trading structure, and macro policy daily.',
    location: 'London',
    avatarColor: '#111110',
    followers: 18500
  },
  {
    id: 'creator-zainab',
    name: 'Zainab Qureshi',
    handle: '@zainab.pk',
    role: 'South Asia Business Reporter',
    bio: 'Reporting on Pakistan fintech, instant payments, startups, and crypto policy.',
    location: 'Karachi',
    avatarColor: '#52525B',
    followers: 7850
  },
  {
    id: 'creator-rohan',
    name: 'Rohan Mehta',
    handle: '@rohan.m',
    role: 'India Markets Correspondent',
    bio: 'Following cross-border payment rails, infrastructure growth, and retail investing across India.',
    location: 'Mumbai',
    avatarColor: '#3F3F46',
    followers: 11300
  }
];

export const INITIAL_SHORTS: ShortVideo[] = [
  {
    id: 'short-electric-ships',
    creatorId: 'creator-elena',
    creatorName: 'Elena Lindholm',
    creatorHandle: '@elena.reports',
    avatarColor: '#27272A',
    section: 'Business',
    headline: 'Electric Cargo Ships Just Swapped Batteries in 22 Minutes',
    caption:
      'Forget waiting ten years for green oceans — short-sea vessels between Rotterdam and Oslo are already running quieter, cleaner, and near diesel parity.',
    duration: '0:42',
    coverImage: '/src/assets/images/hero_lead_dispatch_1797885738354.jpg',
    accentGradient: 'from-[#101828] via-[#1D3B6B]/70 to-black',
    linkedArticleId: 'electric-corridors-north-sea',
    likes: 1284,
    createdAt: '2h ago',
    comments: [
      {
        id: 'sc-1',
        authorName: 'Rohan Mehta',
        authorHandle: '@rohan.m',
        avatarColor: '#3F3F46',
        text: 'Finally a climate tech update that is actually working at scale today.',
        createdAt: '1h ago'
      },
      {
        id: 'sc-2',
        authorName: 'Maya Chen',
        authorHandle: '@mayabuilds',
        avatarColor: '#71717A',
        text: 'Containerized battery swaps make way more sense than plugging in for 6 hours.',
        createdAt: '44m ago'
      }
    ]
  },
  {
    id: 'short-desert-mirrors',
    creatorId: 'creator-priya',
    creatorName: 'Dr. Priya Nair',
    creatorHandle: '@priya.space',
    avatarColor: '#3F3F46',
    section: 'Science',
    headline: '36 Mirrors Flexing 1,000 Times a Second at 5,050 Meters',
    caption:
      'How ground-based desert observatories cancel out twinkling starlight to rival orbital telescopes at a fraction of the launch price.',
    duration: '0:58',
    coverImage: '/src/assets/images/feature_science_lab_1797885739917.jpg',
    accentGradient: 'from-[#0D1A1E] via-[#1A3642]/70 to-black',
    linkedArticleId: 'high-altitude-optics-atacama',
    likes: 2410,
    createdAt: '4h ago',
    comments: [
      {
        id: 'sc-3',
        authorName: 'Arjun Kapoor',
        authorHandle: '@arjun.k',
        avatarColor: '#27272A',
        text: '1,000 Hz actuators on glass is wild engineering.',
        createdAt: '2h ago'
      }
    ]
  },
  {
    id: 'short-quiet-museums',
    creatorId: 'creator-hannah',
    creatorName: 'Hannah Okafor',
    creatorHandle: '@hannah.spaces',
    avatarColor: '#18181B',
    section: 'Culture',
    headline: 'Why Gen-Z Is Ditching LED Rooms for Quiet Daylight Galleries',
    caption:
      'After years of flashy pop-ups, museums removing artificial noise and restoring raw stone daylight are seeing visitors stay 42% longer.',
    duration: '0:36',
    coverImage: '/src/assets/images/feature_culture_museum_1797885739627.jpg',
    accentGradient: 'from-[#2A2622] via-[#4A433B]/60 to-black',
    linkedArticleId: 'architecture-of-quiet-galleries',
    likes: 932,
    createdAt: '6h ago',
    comments: [
      {
        id: 'sc-4',
        authorName: 'Sofia Rossi',
        authorHandle: '@sofiar',
        avatarColor: '#52525B',
        text: 'Honest natural light beats neon selfie walls every single time.',
        createdAt: '3h ago'
      }
    ]
  },
  {
    id: 'short-north-sea-grid',
    creatorId: 'creator-marcus',
    creatorName: 'Marcus Bennett',
    creatorHandle: '@marcus.markets',
    avatarColor: '#111110',
    section: 'World',
    headline: '9 Countries Built One Shared Power Grid Under the Sea',
    caption:
      'Instead of wasting wind energy when one country sleeps, subsea DC hubs shift clean power across borders in real time.',
    duration: '0:51',
    coverImage: '/src/assets/images/spotlight_energy_essay_1797885740909.jpg',
    accentGradient: 'from-[#101A24] via-[#263C52]/65 to-black',
    linkedArticleId: 'north-sea-grid-accord',
    likes: 1645,
    createdAt: '8h ago',
    comments: []
  },
  {
    id: 'short-crypto-etf-liquidity',
    creatorId: 'creator-marcus',
    creatorName: 'Marcus Bennett',
    creatorHandle: '@marcus.markets',
    avatarColor: '#111110',
    section: 'Crypto',
    headline: 'Why Spot Crypto ETFs Changed Weekend Trading Volatility',
    caption:
      'Regulated desks and basis traders now anchor liquidity around market-close auctions — here is what shifts for everyday crypto traders.',
    duration: '0:48',
    coverImage: '/src/assets/images/crypto_trading_desk_1797889742039.jpg',
    accentGradient: 'from-[#18181B] via-[#3F3F46]/70 to-black',
    linkedArticleId: 'spot-etf-liquidity-shifts',
    likes: 1920,
    createdAt: '1h ago',
    comments: [
      {
        id: 'sc-5',
        authorName: 'Devon Patel',
        authorHandle: '@devon.fx',
        avatarColor: '#27272A',
        text: 'Orderbooks are way deeper now, though macro news still moves charts instantly.',
        createdAt: '32m ago'
      }
    ]
  }
];

export const INITIAL_DEBATES: DebateTopic[] = [
  {
    id: 'debate-phones-in-schools',
    creatorId: 'creator-hannah',
    authorName: 'Hannah Okafor',
    authorHandle: '@hannah.spaces',
    section: 'Culture',
    question: 'Should cities ban short-form algorithmic feeds for users under 18?',
    context:
      'Several countries are weighing age-verified feed limits while students and creators argue blanket bans overlook education and independent voices.',
    forClaim: 'Chronological-only feeds protect focus, sleep, and mental health.',
    againstClaim: 'Regulation cuts youth access to news, community, and creative careers.',
    forCount: 184,
    againstCount: 129,
    createdAt: '3h ago',
    arguments: [
      {
        id: 'arg-1',
        authorName: 'Elena Lindholm',
        authorHandle: '@elena.reports',
        avatarColor: '#27272A',
        stance: 'for',
        text: 'You do not have to ban apps altogether — simply switching default feeds from endless autoplay to chronological subscriptions removes the manipulative hook while keeping creators reachable.',
        createdAt: '2h ago',
        votes: 48,
        replies: [
          {
            id: 'rep-1',
            authorName: 'Zain Ali',
            authorHandle: '@zain.media',
            avatarColor: '#18181B',
            stance: 'against',
            text: 'Fair point, though chronological feeds make it way harder for brand-new student journalists to get discovered without already having followers.',
            createdAt: '1h ago',
            votes: 21
          }
        ]
      },
      {
        id: 'arg-2',
        authorName: 'Karan Verma',
        authorHandle: '@karan.v',
        avatarColor: '#3F3F46',
        stance: 'against',
        text: 'Hard bans just push teenagers onto sketchier unmoderated corners of the web. Media literacy inside classrooms and transparent recommendation controls work better long term.',
        createdAt: '1h ago',
        votes: 34,
        replies: []
      }
    ]
  },
  {
    id: 'debate-short-sea-vs-rail',
    creatorId: 'creator-elena',
    authorName: 'Elena Lindholm',
    authorHandle: '@elena.reports',
    section: 'Business',
    question: 'Should governments prioritize high-speed cargo rail over electric shipping hubs?',
    context:
      'With €4.2B flowing into coastal charging berths, urban planners disagree on whether inland rail corridors offer faster emissions cuts per dollar.',
    forClaim: 'Rail connects landlocked cities directly and avoids port congestion.',
    againstClaim: 'Coastal shipping carries vastly higher tonnage at lower infrastructure cost.',
    forCount: 112,
    againstCount: 147,
    createdAt: '7h ago',
    arguments: [
      {
        id: 'arg-3',
        authorName: 'Marcus Bennett',
        authorHandle: '@marcus.markets',
        avatarColor: '#111110',
        stance: 'against',
        text: 'Laying fresh rail tracks across dense cities takes 15 years of land permits. Upgrading existing harbor berths with modular battery packs delivers immediate ROI inside 3 years.',
        createdAt: '5h ago',
        votes: 29,
        replies: []
      }
    ]
  },
  {
    id: 'debate-open-science-data',
    creatorId: 'creator-priya',
    authorName: 'Dr. Priya Nair',
    authorHandle: '@priya.space',
    section: 'Science',
    question: 'Should publicly funded observatories release raw telescope imagery immediately?',
    context:
      'Traditional exclusive periods give lead teams 12 months to verify papers. Open-science advocates argue instant release speeds up global discovery.',
    forClaim: 'Public funding means immediate public access and faster peer verification.',
    againstClaim: 'Without embargo time, smaller teams get scooped by larger labs.',
    forCount: 204,
    againstCount: 86,
    createdAt: '1d ago',
    arguments: [
      {
        id: 'arg-4',
        authorName: 'Dr. Priya Nair',
        authorHandle: '@priya.space',
        avatarColor: '#3F3F46',
        stance: 'for',
        text: 'A short 90-day verification window balances credit with speed. Twelve-month lockups feel outdated when automated pipelines flag anomalies overnight.',
        createdAt: '18h ago',
        votes: 62,
        replies: []
      }
    ]
  },
  {
    id: 'debate-crypto-leverage-caps',
    creatorId: 'creator-marcus',
    authorName: 'Marcus Bennett',
    authorHandle: '@marcus.markets',
    section: 'Crypto',
    question: 'Should exchanges cap retail traders below 20x leverage on crypto futures?',
    context:
      'Sharp liquidation cascades continue to wipe out smaller accounts during routine swings. Some jurisdictions enforce strict leverage limits while traders argue for open market choice.',
    forClaim: 'Lower caps prevent catastrophic liquidations and protect newer traders.',
    againstClaim: 'Adults should control their own risk management without blanket limits.',
    forCount: 156,
    againstCount: 138,
    createdAt: '2h ago',
    arguments: [
      {
        id: 'arg-5',
        authorName: 'Devon Patel',
        authorHandle: '@devon.fx',
        avatarColor: '#27272A',
        stance: 'for',
        text: 'At 50x leverage, a normal 2% wick liquidates the entire position before fees even settle. Capping default retail leverage keeps newcomers in the game long enough to actually learn.',
        createdAt: '1h ago',
        votes: 41,
        replies: []
      }
    ]
  }
];

export const INITIAL_THREADS: ChatThread[] = [
  {
    id: 'thread-elena',
    participantName: 'Elena Lindholm',
    participantHandle: '@elena.reports',
    participantRole: 'Trade & Climate Reporter',
    avatarColor: '#27272A',
    unread: true,
    messages: [
      {
        id: 'm-1',
        senderId: 'creator-elena',
        senderName: 'Elena Lindholm',
        text: 'Hey! Thanks for reading the Rotterdam electric freight piece. Have you seen similar coastal routes being discussed in your region?',
        timestamp: '10:14 AM'
      }
    ]
  },
  {
    id: 'thread-priya',
    participantName: 'Dr. Priya Nair',
    participantHandle: '@priya.space',
    participantRole: 'Science Correspondent',
    avatarColor: '#3F3F46',
    unread: false,
    messages: [
      {
        id: 'm-2',
        senderId: 'creator-priya',
        senderName: 'Dr. Priya Nair',
        text: 'We are putting together a short Q&A reel on adaptive optics next week. Drop any questions you want answered in 45 seconds!',
        timestamp: 'Yesterday'
      }
    ]
  },
  {
    id: 'thread-hannah',
    participantName: 'Hannah Okafor',
    participantHandle: '@hannah.spaces',
    participantRole: 'Architecture Critic',
    avatarColor: '#18181B',
    unread: false,
    messages: [
      {
        id: 'm-3',
        senderId: 'creator-hannah',
        senderName: 'Hannah Okafor',
        text: 'Love the conversation happening in the youth feeds debate. Let me know if you want to co-write a reader response piece.',
        timestamp: 'Dec 19'
      }
    ]
  }
];
