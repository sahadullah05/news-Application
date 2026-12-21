import { FormEvent, useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import { EditionChoice, SubscriptionState } from '../types/editorial';

interface SubscribeModalProps {
  existingSubscription: SubscriptionState | null;
  onSubscribe: (email: string, edition: EditionChoice) => void;
  onUnsubscribe: () => void;
  onClose: () => void;
}

const EDITIONS: { value: EditionChoice; description: string }[] = [
  {
    value: 'Morning Brief',
    description: 'Sharp global reporting and market context in your inbox at 06:30.'
  },
  {
    value: 'Weekly Review',
    description: 'Our best long-form essays, science drops, and culture picks every Sunday.'
  },
  {
    value: 'All Dispatches',
    description: 'Full digital access to daily editions and every special report.'
  }
];

export function SubscribeModal({
  existingSubscription,
  onSubscribe,
  onUnsubscribe,
  onClose
}: SubscribeModalProps) {
  const [email, setEmail] = useState(existingSubscription?.email || '');
  const [edition, setEdition] = useState<EditionChoice>(
    existingSubscription?.edition || 'Morning Brief'
  );
  const [error, setError] = useState('');

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    onSubscribe(cleaned, edition);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-[#111110]/65 dark:bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="subscribe-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[520px] rounded-2xl bg-[#FFFFFF] dark:bg-[#151517] border border-[#111110] dark:border-[#2D2D31] shadow-[6px_6px_0px_#111110] dark:shadow-[6px_6px_0px_rgba(255,255,255,0.14)] p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <p className="text-xs font-bold text-[#111110] dark:text-[#D4D4D8] mb-1">
              Reader Pass
            </p>
            <h2
              id="subscribe-modal-title"
              className="font-display text-2xl sm:text-3xl font-extrabold tracking-[-0.03em] text-[#111110] dark:text-[#F4F3EE]"
            >
              {existingSubscription ? 'Manage Your Pass' : 'Join THE DAILY'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close subscription dialog"
            className="p-1.5 rounded-lg text-[#55544E] dark:text-[#9C9CA3] hover:bg-[#EBEAE2] dark:hover:bg-[#1F1F23] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {existingSubscription ? (
          <div className="space-y-6">
            <div className="p-4 rounded-xl bg-[#111110] text-white border border-[#111110] dark:bg-white dark:text-[#0C0C0D] flex items-start gap-3">
              <Check className="w-4 h-4 text-white dark:text-[#0C0C0D] shrink-0 mt-0.5" strokeWidth={2.5} />
              <div className="text-sm text-white dark:text-[#0C0C0D]">
                <p className="font-bold">You’re locked in for {existingSubscription.edition}.</p>
                <p className="mt-1 text-xs font-medium text-white/80 dark:text-[#0C0C0D]/75">
                  Delivered to {existingSubscription.email}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 pt-2">
              <button
                type="button"
                onClick={onUnsubscribe}
                className="text-xs font-semibold text-[#B42318] dark:text-[#F28E86] hover:underline cursor-pointer"
              >
                Cancel subscription
              </button>
              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2.5 text-xs font-bold rounded-lg bg-[#111110] text-[#F4F3EE] dark:bg-[#F4F3EE] dark:text-[#111110] cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5">
            <p className="text-sm leading-relaxed text-[#4B4A45] dark:text-[#B8B8C0]">
              Smart reporting with zero clutter. Pick your preferred edition below.
            </p>

            <div className="space-y-2.5">
              {EDITIONS.map((item) => {
                const selected = edition === item.value;
                return (
                  <button
                    key={item.value}
                    type="button"
                    onClick={() => setEdition(item.value)}
                    className={`w-full p-4 rounded-xl text-left border transition-all cursor-pointer ${
                      selected
                        ? 'border-[#111110] dark:border-white bg-[#111110]/[0.05] dark:bg-white/10'
                        : 'border-[#111110]/20 dark:border-[#2D2D31] hover:border-[#111110] dark:hover:border-[#6E6E77]'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-[#111110] dark:text-[#F4F3EE]">
                        {item.value}
                      </span>
                      <span className="text-xs font-bold text-[#111110] dark:text-white">
                        {selected ? 'Selected' : 'Pick'}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-[#4B4A45] dark:text-[#A3A3AA]">
                      {item.description}
                    </p>
                  </button>
                );
              })}
            </div>

            <div>
              <label
                htmlFor="modal-subscribe-email"
                className="block text-xs font-bold text-[#111110] dark:text-[#F4F3EE] mb-2"
              >
                Email address
              </label>
              <input
                id="modal-subscribe-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@domain.com"
                className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#F4F3EE] dark:bg-[#0C0C0D] border border-[#111110]/30 dark:border-[#3A3A40] text-[#111110] dark:text-[#F4F3EE] placeholder:text-[#76756F] focus:outline-none focus:border-[#111110] dark:focus:border-white"
              />
              {error && (
                <p className="mt-2 text-xs font-medium text-[#B42318] dark:text-[#F28E86]" role="alert">
                  {error}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full py-3 text-sm font-bold rounded-lg bg-[#111110] hover:bg-[#2B2B2A] text-white border border-[#111110] dark:bg-white dark:hover:bg-[#E5E5E5] dark:text-[#0C0C0D] dark:border-white transition-all hover:-translate-y-[1px] hover:shadow-[3px_3px_0px_#111110] cursor-pointer"
            >
              Confirm Subscription
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
