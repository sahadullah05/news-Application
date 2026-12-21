import {
  Clapperboard,
  Home,
  MessageCircle,
  MessageSquareText,
  Plus,
  User
} from 'lucide-react';
import { AppTab, UserAccount } from '../types/editorial';

interface HeaderProps {
  activeTab: AppTab;
  user: UserAccount | null;
  unreadMessages: number;
  onSelectTab: (tab: AppTab) => void;
  onOpenCreate: () => void;
  onOpenAuth: () => void;
}

const NAV_ITEMS: {
  label: string;
  tab: AppTab;
  icon: typeof Home;
}[] = [
  { label: 'Feed', tab: 'Feed', icon: Home },
  { label: 'Shorts', tab: 'Shorts', icon: Clapperboard },
  { label: 'Debates', tab: 'Debates', icon: MessageSquareText },
  { label: 'Messages', tab: 'Messages', icon: MessageCircle },
  { label: 'Profile', tab: 'Profile', icon: User }
];

export function Header({
  activeTab,
  user,
  unreadMessages,
  onSelectTab,
  onOpenCreate,
  onOpenAuth
}: HeaderProps) {
  return (
    <>
      <header className="sticky top-0 z-40 bg-[#F4F3EE]/95 dark:bg-[#0C0C0D]/95 backdrop-blur-md border-b border-[#111110] dark:border-[#2D2D31]">
        <div className="max-w-[1280px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-3 lg:gap-6">
          {/* Zone 1: Stacked VYRO logo mark above THE DAILY wordmark */}
          <button
            type="button"
            onClick={() => onSelectTab('Feed')}
            className="flex flex-col items-start justify-center leading-none whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111110] dark:focus-visible:ring-white rounded-sm group"
          >
            <span className="inline-flex items-center gap-1 mb-0.5 text-[9px] sm:text-[10px] font-mono font-semibold tracking-[0.22em] text-[#55544E] dark:text-[#9C9CA3] group-hover:text-[#111110] dark:group-hover:text-white transition-colors">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                aria-hidden="true"
                className="w-2.5 h-2.5 sm:w-3 sm:h-3 shrink-0"
              >
                <path
                  d="M3.5 5L12 19.5L20.5 5H16.2L12 12.6L7.8 5H3.5Z"
                  fill="currentColor"
                />
                <circle cx="12" cy="5.5" r="1.75" fill="currentColor" />
              </svg>
              <span>VYRO</span>
            </span>
            <span className="font-display text-[19px] sm:text-[22px] font-extrabold leading-none tracking-[-0.04em] text-[#111110] dark:text-[#F4F3EE]">
              THE DAILY
            </span>
          </button>

          {/* Zone 2: 5 clean icon + label nav links (desktop) */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-1 lg:gap-3 xl:gap-4"
          >
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.tab;
              const showUnreadCount = item.tab === 'Messages' && unreadMessages > 0;
              return (
                <button
                  key={item.tab}
                  type="button"
                  onClick={() => onSelectTab(item.tab)}
                  className={`inline-flex items-center gap-1.5 lg:gap-2 px-2.5 lg:px-3 py-2 rounded-lg text-xs lg:text-sm font-semibold tracking-[-0.01em] whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111110] dark:focus-visible:ring-white ${
                    isActive
                      ? 'bg-[#111110] text-white dark:bg-white dark:text-[#0C0C0D]'
                      : 'text-[#55544E] dark:text-[#9C9CA3] hover:text-[#111110] dark:hover:text-[#F4F3EE] hover:bg-[#111110]/[0.06] dark:hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" strokeWidth={isActive ? 2.25 : 1.9} />
                  <span>{item.label}</span>
                  {showUnreadCount && (
                    <span className="font-mono text-[11px] tabular-nums opacity-85">
                      ({unreadMessages})
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single clear primary action */}
          <div className="flex items-center shrink-0">
            {user ? (
              <button
                type="button"
                onClick={onOpenCreate}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-[13px] font-bold tracking-[-0.01em] bg-[#111110] hover:bg-[#2B2B2A] text-white border border-[#111110] dark:bg-white dark:hover:bg-[#E5E5E5] dark:text-[#0C0C0D] dark:border-white rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111110]"
              >
                <Plus className="w-4 h-4" strokeWidth={2.5} />
                <span>Create</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onOpenAuth}
                className="px-4 py-2 text-xs sm:text-[13px] font-bold tracking-[-0.01em] bg-[#111110] hover:bg-[#2B2B2A] text-white border border-[#111110] dark:bg-white dark:hover:bg-[#E5E5E5] dark:text-[#0C0C0D] dark:border-white rounded-lg transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#111110]"
              >
                Log In
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Mobile bottom icon navigation bar (TikTok/Instagram clarity) */}
      <nav
        aria-label="Mobile navigation"
        className="md:hidden fixed bottom-0 inset-x-0 z-40 h-[calc(3.5rem+env(safe-area-inset-bottom))] pb-[env(safe-area-inset-bottom)] bg-[#FFFFFF]/95 dark:bg-[#111114]/95 backdrop-blur-md border-t border-[#111110] dark:border-[#2D2D31] grid grid-cols-5"
      >
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.tab;
          const showUnreadCount = item.tab === 'Messages' && unreadMessages > 0;
          return (
            <button
              key={item.tab}
              type="button"
              onClick={() => onSelectTab(item.tab)}
              className={`relative flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold transition-colors cursor-pointer ${
                isActive
                  ? 'text-[#111110] dark:text-white'
                  : 'text-[#6B6A64] dark:text-[#8E8E98]'
              }`}
            >
              <Icon className="w-[18px] h-[18px]" strokeWidth={isActive ? 2.4 : 1.8} />
              <span>{item.label}{showUnreadCount ? ` (${unreadMessages})` : ''}</span>
              {isActive && (
                <span className="absolute top-0 inset-x-3 h-[2px] bg-[#111110] dark:bg-white" />
              )}
            </button>
          );
        })}
      </nav>
    </>
  );
}
