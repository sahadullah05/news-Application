import { useEffect, useState } from 'react';
import {
  Bitcoin,
  Briefcase,
  Check,
  FlaskConical,
  Globe,
  Layers,
  MapPin,
  Palette,
  X
} from 'lucide-react';
import { ALL_SECTIONS, NEWS_COUNTRIES } from '../data/seedData';
import { NewsScope, SectionCategory, UserPreferences } from '../types/editorial';

interface PreferencesModalProps {
  initialPreferences: UserPreferences;
  isOnboarding?: boolean;
  onSave: (prefs: UserPreferences) => void;
  onClose: () => void;
}

const CATEGORY_META: {
  id: SectionCategory;
  label: string;
  desc: string;
  icon: typeof Globe;
}[] = [
  { id: 'World', label: 'World', desc: 'Global politics & diplomacy', icon: Globe },
  { id: 'Business', label: 'Business', desc: 'Markets, startups & trade', icon: Briefcase },
  { id: 'Crypto', label: 'Crypto', desc: 'Crypto, trading & Web3', icon: Bitcoin },
  { id: 'Culture', label: 'Culture', desc: 'Media, design & cities', icon: Palette },
  { id: 'Science', label: 'Science', desc: 'Tech, space & climate', icon: FlaskConical }
];

const SCOPE_OPTIONS: {
  id: NewsScope;
  label: string;
  desc: string;
  icon: typeof Globe;
}[] = [
  {
    id: 'worldwide',
    label: 'Worldwide',
    desc: 'Top stories from around the globe',
    icon: Globe
  },
  {
    id: 'country',
    label: 'My Country',
    desc: 'Local news for your country',
    icon: MapPin
  },
  {
    id: 'both',
    label: 'Both',
    desc: 'Mix of my country + global news',
    icon: Layers
  }
];

export function PreferencesModal({
  initialPreferences,
  isOnboarding = false,
  onSave,
  onClose
}: PreferencesModalProps) {
  const [regionScope, setRegionScope] = useState<NewsScope>(initialPreferences.regionScope);
  const [country, setCountry] = useState<string>(initialPreferences.country || 'Pakistan');
  const [selectedCategories, setSelectedCategories] = useState<SectionCategory[]>(
    initialPreferences.preferredCategories.length > 0
      ? initialPreferences.preferredCategories
      : ALL_SECTIONS
  );
  const [error, setError] = useState('');

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const toggleCategory = (cat: SectionCategory) => {
    setError('');
    setSelectedCategories((prev) =>
      prev.includes(cat) ? prev.filter((c) => c !== cat) : [...prev, cat]
    );
  };

  const handleSave = () => {
    if (selectedCategories.length === 0) {
      setError('Pick at least one news category.');
      return;
    }
    onSave({
      regionScope,
      country,
      preferredCategories: selectedCategories
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#111110]/65 dark:bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="prefs-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[540px] max-h-[92vh] overflow-y-auto rounded-2xl bg-[#FFFFFF] dark:bg-[#151517] border border-[#111110] dark:border-[#2D2D31] shadow-[6px_6px_0px_#111110] dark:shadow-[6px_6px_0px_rgba(255,255,255,0.14)] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-5">
          <div>
            <p className="text-xs font-mono font-bold text-[#55544E] dark:text-[#9C9CA3] mb-1">
              {isOnboarding ? 'Customize Your Feed' : 'Feed Preferences'}
            </p>
            <h2
              id="prefs-modal-title"
              className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] text-[#111110] dark:text-[#F4F3EE]"
            >
              {isOnboarding ? 'What news do you like?' : 'Personalize your feed'}
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-[#55544E] dark:text-[#9C9CA3]">
              Choose worldwide updates, your country, and the topics you want in your For You feed.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close preferences"
            className="p-1.5 rounded-lg text-[#55544E] dark:text-[#9C9CA3] hover:bg-[#EBEAE2] dark:hover:bg-[#1F1F23] cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* 1. Worldwide vs My Country */}
        <div className="mb-6">
          <span className="block text-xs font-bold mb-2.5 text-[#111110] dark:text-[#F4F3EE]">
            News region
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {SCOPE_OPTIONS.map((opt) => {
              const Icon = opt.icon;
              const active = regionScope === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setRegionScope(opt.id)}
                  className={`p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#111110] border-[#111110] text-white dark:bg-white dark:border-white dark:text-[#0C0C0D]'
                      : 'bg-[#F4F3EE] dark:bg-[#0C0C0D] border-[#111110]/20 dark:border-[#2D2D31] text-[#111110] dark:text-[#F4F3EE] hover:border-[#111110] dark:hover:border-white'
                  }`}
                >
                  <Icon className="w-4 h-4 mb-1.5" strokeWidth={2.2} />
                  <p className="text-xs font-bold">{opt.label}</p>
                  <p
                    className={`mt-0.5 text-[11px] leading-snug ${
                      active
                        ? 'text-white/75 dark:text-[#0C0C0D]/70'
                        : 'text-[#55544E] dark:text-[#9C9CA3]'
                    }`}
                  >
                    {opt.desc}
                  </p>
                </button>
              );
            })}
          </div>

          {(regionScope === 'country' || regionScope === 'both') && (
            <div className="mt-3">
              <label
                htmlFor="prefs-country"
                className="block text-xs font-bold mb-1.5 text-[#111110] dark:text-[#F4F3EE]"
              >
                Select your country
              </label>
              <select
                id="prefs-country"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#F4F3EE] dark:bg-[#0C0C0D] border border-[#111110]/25 dark:border-[#3A3A40] text-[#111110] dark:text-[#F4F3EE] focus:outline-none focus:border-[#111110] dark:focus:border-white"
              >
                {NEWS_COUNTRIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          )}
        </div>

        {/* 2. Categories Multi-Select */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-xs font-bold text-[#111110] dark:text-[#F4F3EE]">
              Favorite topics ({selectedCategories.length}/{ALL_SECTIONS.length})
            </span>
            <button
              type="button"
              onClick={() => {
                setError('');
                setSelectedCategories(ALL_SECTIONS);
              }}
              className="text-[11px] font-bold text-[#55544E] dark:text-[#9C9CA3] hover:text-[#111110] dark:hover:text-white cursor-pointer"
            >
              Select all
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {CATEGORY_META.map((cat) => {
              const Icon = cat.icon;
              const active = selectedCategories.includes(cat.id);
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => toggleCategory(cat.id)}
                  className={`p-3 rounded-xl border flex items-center gap-3 text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#111110] border-[#111110] text-white dark:bg-white dark:border-white dark:text-[#0C0C0D]'
                      : 'bg-[#F4F3EE] dark:bg-[#0C0C0D] border-[#111110]/20 dark:border-[#2D2D31] text-[#111110] dark:text-[#F4F3EE] hover:border-[#111110] dark:hover:border-white'
                  }`}
                >
                  <span
                    className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${
                      active
                        ? 'bg-white/15 dark:bg-[#0C0C0D]/10'
                        : 'bg-[#FFFFFF] dark:bg-[#151517] border border-[#111110]/15 dark:border-[#2D2D31]'
                    }`}
                  >
                    <Icon className="w-4 h-4" strokeWidth={2.2} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold">{cat.label}</p>
                    <p
                      className={`text-[11px] truncate ${
                        active
                          ? 'text-white/75 dark:text-[#0C0C0D]/70'
                          : 'text-[#55544E] dark:text-[#9C9CA3]'
                      }`}
                    >
                      {cat.desc}
                    </p>
                  </div>
                  {active && <Check className="w-4 h-4 shrink-0" strokeWidth={2.5} />}
                </button>
              );
            })}
          </div>
        </div>

        {error && (
          <p className="mb-3 text-xs font-semibold text-[#B42318] dark:text-[#F28E86]" role="alert">
            {error}
          </p>
        )}

        <div className="flex flex-col sm:flex-row items-center gap-2.5">
          <button
            type="button"
            onClick={handleSave}
            className="w-full flex-1 py-3 text-sm font-bold rounded-lg bg-[#111110] hover:bg-[#2B2B2A] text-white border border-[#111110] dark:bg-white dark:hover:bg-[#E5E5E5] dark:text-[#0C0C0D] dark:border-white transition-colors cursor-pointer"
          >
            {isOnboarding ? 'Save & Open My Feed' : 'Save Preferences'}
          </button>
          {isOnboarding && (
            <button
              type="button"
              onClick={onClose}
              className="w-full sm:w-auto px-5 py-3 text-sm font-bold rounded-lg text-[#55544E] dark:text-[#9C9CA3] hover:text-[#111110] dark:hover:text-white cursor-pointer"
            >
              Skip for now
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
