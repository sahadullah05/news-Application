import { FormEvent, useState } from 'react';
import {
  ArrowBigDown,
  ArrowBigUp,
  MessageSquare,
  Plus,
  Reply
} from 'lucide-react';
import { DebateStance, DebateTopic, UserAccount } from '../types/editorial';

interface DebatesArenaProps {
  debates: DebateTopic[];
  activeDebateId: string | null;
  user: UserAccount | null;
  votedItems: Record<string, 'up' | 'down'>;
  onSelectDebate: (id: string) => void;
  onVoteArgument: (debateId: string, argId: string, dir: 'up' | 'down') => void;
  onAddArgument: (debateId: string, stance: DebateStance, text: string) => void;
  onAddReply: (
    debateId: string,
    argId: string,
    stance: DebateStance,
    text: string
  ) => void;
  onOpenCreateDebate: () => void;
  onOpenAuth: () => void;
  onViewCreator: (query: { id?: string; name?: string; handle?: string }) => void;
}

export function DebatesArena({
  debates,
  activeDebateId,
  user,
  votedItems,
  onSelectDebate,
  onVoteArgument,
  onAddArgument,
  onAddReply,
  onOpenCreateDebate,
  onOpenAuth,
  onViewCreator
}: DebatesArenaProps) {
  const selectedDebate =
    debates.find((d) => d.id === activeDebateId) || debates[0];

  const [stance, setStance] = useState<DebateStance>('for');
  const [argText, setArgText] = useState('');
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyText, setReplyText] = useState('');
  const [replyStance, setReplyStance] = useState<DebateStance>('against');

  if (!selectedDebate) return null;

  const totalVotes = Math.max(1, selectedDebate.forCount + selectedDebate.againstCount);
  const forPct = Math.round((selectedDebate.forCount / totalVotes) * 100);
  const againstPct = 100 - forPct;

  const handleSubmitArgument = (event: FormEvent) => {
    event.preventDefault();
    if (!user) {
      onOpenAuth();
      return;
    }
    if (!argText.trim()) return;
    onAddArgument(selectedDebate.id, stance, argText.trim());
    setArgText('');
  };

  const handleSubmitReply = (event: FormEvent, argId: string) => {
    event.preventDefault();
    if (!user) {
      onOpenAuth();
      return;
    }
    if (!replyText.trim()) return;
    onAddReply(selectedDebate.id, argId, replyStance, replyText.trim());
    setReplyText('');
    setReplyingTo(null);
  };

  return (
    <section className="max-w-[1280px] 2xl:max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs font-mono font-bold text-[#111110] dark:text-[#D4D4D8] mb-1">
            Structured Topic Arguments
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#111110] dark:text-[#F4F3EE]">
            Debates
          </h1>
          <p className="mt-1.5 text-sm text-[#4B4A45] dark:text-[#B8B8C0] max-w-xl">
            Pick a side, back your point with clear reasoning, upvote sharp takes, and reply directly to counter-arguments.
          </p>
        </div>

        <button
          type="button"
          onClick={user ? onOpenCreateDebate : onOpenAuth}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs sm:text-sm font-bold rounded-lg bg-[#111110] hover:bg-[#2B2B2A] text-white border border-[#111110] dark:bg-white dark:hover:bg-[#E5E5E5] dark:text-[#0C0C0D] dark:border-white transition-all hover:-translate-y-[1px] hover:shadow-[3px_3px_0px_#111110] whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" strokeWidth={2.5} />
          <span>Start Debate</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
        {/* Topic Queue: horizontal swipe strip on mobile/tablet, vertical sidebar on laptop/desktop */}
        <div className="lg:col-span-4 flex lg:flex-col gap-3 overflow-x-auto lg:overflow-visible snap-x snap-mandatory pb-2 lg:pb-0 no-scrollbar -mx-4 px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0">
          {debates.map((topic) => {
            const active = topic.id === selectedDebate.id;
            const total = Math.max(1, topic.forCount + topic.againstCount);
            const pct = Math.round((topic.forCount / total) * 100);
            return (
              <button
                key={topic.id}
                type="button"
                onClick={() => onSelectDebate(topic.id)}
                className={`w-[260px] sm:w-[300px] shrink-0 lg:w-full snap-start p-4 sm:p-5 rounded-2xl text-left border transition-all cursor-pointer ${
                  active
                    ? 'bg-[#FFFFFF] dark:bg-[#151517] border-[#111110] dark:border-white shadow-[4px_4px_0px_#111110] dark:shadow-[4px_4px_0px_rgba(255,255,255,0.25)]'
                    : 'bg-[#FFFFFF] dark:bg-[#151517] border-[#111110]/20 dark:border-[#2D2D31] hover:border-[#111110] dark:hover:border-[#6E6E77]'
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono mb-2">
                  <span className="font-bold text-[#111110] dark:text-[#D4D4D8]">
                    {topic.section}
                  </span>
                  <span className="text-[#55544E] dark:text-[#9C9CA3]">
                    {topic.arguments.length} takes
                  </span>
                </div>
                <h2 className="font-display text-base font-extrabold leading-snug text-[#111110] dark:text-[#F4F3EE]">
                  {topic.question}
                </h2>
                <div className="mt-3 h-2 w-full rounded-full overflow-hidden bg-[#D4D4D4] dark:bg-[#3F3F46] flex">
                  <div className="bg-[#111110] dark:bg-white" style={{ width: `${pct}%` }} />
                </div>
                <div className="mt-1.5 flex items-center justify-between text-[11px] font-mono tabular-nums text-[#55544E] dark:text-[#9C9CA3]">
                  <span>For {pct}%</span>
                  <span>Against {100 - pct}%</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right column: Active Debate Thread */}
        <div className="lg:col-span-8 space-y-6">
          {/* Debate Overview Card */}
          <div className="p-5 sm:p-8 rounded-2xl bg-[#FFFFFF] dark:bg-[#151517] border border-[#111110] dark:border-[#2D2D31] shadow-[5px_5px_0px_#111110] dark:shadow-[5px_5px_0px_rgba(255,255,255,0.14)]">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-mono text-[#55544E] dark:text-[#9C9CA3] mb-3">
              <span className="font-bold text-[#111110] dark:text-[#D4D4D8]">
                {selectedDebate.section}
              </span>
              <span aria-hidden="true">/</span>
              <button
                type="button"
                onClick={() =>
                  onViewCreator({
                    id: selectedDebate.creatorId,
                    name: selectedDebate.authorName,
                    handle: selectedDebate.authorHandle
                  })
                }
                className="hover:text-[#111110] dark:hover:text-white hover:underline cursor-pointer"
              >
                Opened by {selectedDebate.authorHandle}
              </button>
              <span aria-hidden="true">/</span>
              <span>{selectedDebate.createdAt}</span>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl font-extrabold leading-tight tracking-[-0.03em] text-[#111110] dark:text-[#F4F3EE] headline-balance">
              {selectedDebate.question}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#4B4A45] dark:text-[#B8B8C0]">
              {selectedDebate.context}
            </p>

            {/* Two-side Framing Grid */}
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-4 rounded-xl bg-[#F4F3EE] dark:bg-[#1E1E22] border border-[#111110]/30 dark:border-white/25">
                <p className="text-xs font-mono font-bold text-[#111110] dark:text-[#D4D4D8] mb-1">
                  FOR ({forPct}%)
                </p>
                <p className="text-sm font-medium text-[#111110] dark:text-[#F4F3EE]">
                  {selectedDebate.forClaim}
                </p>
              </div>
              <div className="p-4 rounded-xl bg-[#FFFFFF] dark:bg-[#141416] border border-[#111110]/15 dark:border-[#3F3F46]">
                <p className="text-xs font-mono font-bold text-[#B42318] dark:text-[#F28E86] mb-1">
                  AGAINST ({againstPct}%)
                </p>
                <p className="text-sm font-medium text-[#111110] dark:text-[#F4F3EE]">
                  {selectedDebate.againstClaim}
                </p>
              </div>
            </div>

            {/* Live Consensus Ratio Bar */}
            <div className="mt-5">
              <div className="h-3 w-full rounded-full overflow-hidden bg-[#D4D4D4] dark:bg-[#3F3F46] flex">
                <div
                  className="bg-[#111110] dark:bg-white transition-all duration-300"
                  style={{ width: `${forPct}%` }}
                />
              </div>
              <p className="mt-2 text-xs font-mono tabular-nums text-[#55544E] dark:text-[#9C9CA3]">
                {selectedDebate.forCount + selectedDebate.againstCount} total votes ·{' '}
                {selectedDebate.forCount} For · {selectedDebate.againstCount} Against
              </p>
            </div>
          </div>

          {/* Add New Argument Composer */}
          <form
            onSubmit={handleSubmitArgument}
            className="p-5 sm:p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#151517] border border-[#111110] dark:border-[#2D2D31] space-y-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="font-display text-base font-extrabold text-[#111110] dark:text-[#F4F3EE]">
                Make your argument
              </span>
              <div className="flex items-center gap-1.5">
                {(['for', 'against', 'neutral'] as DebateStance[]).map((option) => {
                  const active = stance === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setStance(option)}
                      className={`px-3 py-1 text-xs font-bold rounded-lg border capitalize cursor-pointer transition-colors ${
                        active
                          ? option === 'for'
                            ? 'bg-[#111110] border-[#111110] text-white dark:bg-white dark:border-white dark:text-[#0C0C0D]'
                            : option === 'against'
                              ? 'bg-[#B42318] border-[#111110] text-white'
                              : 'bg-[#111110] border-[#111110] text-white dark:bg-[#F4F3EE] dark:text-[#111110]'
                          : 'border-[#111110]/20 dark:border-[#2D2D31] text-[#55544E] dark:text-[#9C9CA3]'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            <textarea
              rows={3}
              value={argText}
              onChange={(e) => setArgText(e.target.value)}
              placeholder={
                user
                  ? 'Write a clear, respectful argument backed by evidence or experience...'
                  : 'Log in to post your stance and reply to others...'
              }
              className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-[#F4F3EE] dark:bg-[#0C0C0D] border border-[#111110]/20 dark:border-[#3A3A40] text-[#111110] dark:text-[#F4F3EE] focus:outline-none focus:border-[#111110] dark:focus:border-white"
            />

            <div className="flex justify-end">
              <button
                type="submit"
                className="px-5 py-2.5 text-xs font-bold rounded-lg bg-[#111110] hover:bg-[#2B2B2A] text-white border border-[#111110] dark:bg-white dark:hover:bg-[#E5E5E5] dark:text-[#0C0C0D] dark:border-white cursor-pointer"
              >
                {user ? 'Post Argument' : 'Log In to Argue'}
              </button>
            </div>
          </form>

          {/* Argument Thread List */}
          <div className="space-y-4">
            {selectedDebate.arguments.length === 0 ? (
              <div className="p-10 rounded-2xl bg-[#FFFFFF] dark:bg-[#151517] border border-dashed border-[#111110]/30 dark:border-[#3A3A40] text-center">
                <MessageSquare className="w-6 h-6 mx-auto text-[#76756F] mb-2" />
                <p className="font-display text-lg font-bold text-[#111110] dark:text-[#F4F3EE]">
                  Be the first to open this debate
                </p>
              </div>
            ) : (
              selectedDebate.arguments.map((arg) => {
                const voteState = votedItems[arg.id];
                return (
                  <article
                    key={arg.id}
                    className="p-5 sm:p-6 rounded-2xl bg-[#FFFFFF] dark:bg-[#151517] border border-[#111110] dark:border-[#2D2D31]"
                  >
                    <div className="flex items-start gap-4">
                      {/* Reddit-style Up/Down Vote column */}
                      <div className="flex flex-col items-center gap-0.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => onVoteArgument(selectedDebate.id, arg.id, 'up')}
                          aria-label="Upvote argument"
                          className={`p-1 rounded cursor-pointer ${
                            voteState === 'up'
                              ? 'text-[#111110] dark:text-[#D4D4D8]'
                              : 'text-[#76756F] hover:text-[#111110] dark:hover:text-[#F4F3EE]'
                          }`}
                        >
                          <ArrowBigUp className="w-5 h-5" fill={voteState === 'up' ? 'currentColor' : 'none'} />
                        </button>
                        <span className="font-mono text-xs font-bold tabular-nums text-[#111110] dark:text-[#F4F3EE]">
                          {arg.votes}
                        </span>
                        <button
                          type="button"
                          onClick={() => onVoteArgument(selectedDebate.id, arg.id, 'down')}
                          aria-label="Downvote argument"
                          className={`p-1 rounded cursor-pointer ${
                            voteState === 'down'
                              ? 'text-[#B42318] dark:text-[#F28E86]'
                              : 'text-[#76756F] hover:text-[#111110] dark:hover:text-[#F4F3EE]'
                          }`}
                        >
                          <ArrowBigDown className="w-5 h-5" fill={voteState === 'down' ? 'currentColor' : 'none'} />
                        </button>
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2 text-xs mb-2">
                          <button
                            type="button"
                            onClick={() =>
                              onViewCreator({
                                name: arg.authorName,
                                handle: arg.authorHandle
                              })
                            }
                            className="font-bold text-[#111110] dark:text-[#F4F3EE] hover:underline cursor-pointer"
                          >
                            {arg.authorHandle}
                          </button>
                          <span aria-hidden="true">·</span>
                          <span
                            className={`font-mono font-bold uppercase ${
                              arg.stance === 'for'
                                ? 'text-[#111110] dark:text-[#D4D4D8]'
                                : arg.stance === 'against'
                                  ? 'text-[#B42318] dark:text-[#F28E86]'
                                  : 'text-[#55544E] dark:text-[#9C9CA3]'
                            }`}
                          >
                            {arg.stance}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono text-[#76756F]">{arg.createdAt}</span>
                        </div>

                        <p className="text-sm leading-relaxed text-[#1F1F1D] dark:text-[#E7E6E1]">
                          {arg.text}
                        </p>

                        <button
                          type="button"
                          onClick={() => {
                            if (!user) {
                              onOpenAuth();
                              return;
                            }
                            setReplyingTo(replyingTo === arg.id ? null : arg.id);
                          }}
                          className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#55544E] dark:text-[#9C9CA3] hover:text-[#111110] dark:hover:text-white cursor-pointer"
                        >
                          <Reply className="w-3.5 h-3.5" />
                          <span>Reply ({arg.replies.length})</span>
                        </button>

                        {/* Reply Form */}
                        {replyingTo === arg.id && (
                          <form
                            onSubmit={(e) => handleSubmitReply(e, arg.id)}
                            className="mt-4 p-3.5 rounded-xl bg-[#F4F3EE] dark:bg-[#0C0C0D] border border-[#111110]/15 dark:border-[#2D2D31] space-y-2.5"
                          >
                            <div className="flex items-center gap-1.5">
                              {(['for', 'against', 'neutral'] as DebateStance[]).map((st) => (
                                <button
                                  key={st}
                                  type="button"
                                  onClick={() => setReplyStance(st)}
                                  className={`px-2.5 py-1 text-[11px] font-bold rounded capitalize cursor-pointer ${
                                    replyStance === st
                                      ? 'bg-white text-[#111110]'
                                      : 'text-[#55544E] dark:text-[#9C9CA3]'
                                  }`}
                                >
                                  {st}
                                </button>
                              ))}
                            </div>
                            <input
                              type="text"
                              value={replyText}
                              onChange={(e) => setReplyText(e.target.value)}
                              placeholder="Write your counter-point or follow-up..."
                              className="w-full px-3 py-2 text-sm rounded-lg bg-[#FFFFFF] dark:bg-[#151517] border border-[#111110]/20 dark:border-[#3A3A40]"
                            />
                            <div className="flex items-center gap-2">
                              <button
                                type="submit"
                                className="px-3.5 py-1.5 text-xs font-bold rounded-lg bg-[#111110] text-white dark:bg-white dark:text-[#0C0C0D] cursor-pointer"
                              >
                                Send Reply
                              </button>
                              <button
                                type="button"
                                onClick={() => setReplyingTo(null)}
                                className="text-xs text-[#55544E] cursor-pointer"
                              >
                                Cancel
                              </button>
                            </div>
                          </form>
                        )}

                        {/* Nested Replies */}
                        {arg.replies.length > 0 && (
                          <div className="mt-4 pt-4 border-t border-[#111110]/12 dark:border-[#2D2D31] space-y-3 pl-3">
                            {arg.replies.map((rep) => (
                              <div key={rep.id} className="text-sm">
                                <div className="flex items-center gap-2 text-xs mb-1">
                                  <span className="font-bold text-[#111110] dark:text-[#F4F3EE]">
                                    {rep.authorHandle}
                                  </span>
                                  <span aria-hidden="true">·</span>
                                  <span className="font-mono uppercase font-bold text-[#111110] dark:text-[#D4D4D8]">
                                    {rep.stance}
                                  </span>
                                  <span aria-hidden="true">·</span>
                                  <span className="font-mono text-[#76756F]">{rep.createdAt}</span>
                                </div>
                                <p className="text-[#4B4A45] dark:text-[#C8C8CE] leading-relaxed">
                                  {rep.text}
                                </p>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
