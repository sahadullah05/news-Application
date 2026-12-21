import { FormEvent, useEffect, useState } from 'react';
import { ArrowLeft, Send } from 'lucide-react';
import { ChatThread, UserAccount } from '../types/editorial';

interface MessagesViewProps {
  threads: ChatThread[];
  activeThreadId?: string | null;
  user: UserAccount | null;
  onSendMessage: (threadId: string, text: string) => void;
  onMarkThreadRead: (threadId: string) => void;
  onOpenAuth: () => void;
  onViewCreator: (query: { name?: string; handle?: string; role?: string }) => void;
}

export function MessagesView({
  threads,
  activeThreadId,
  user,
  onSendMessage,
  onMarkThreadRead,
  onOpenAuth,
  onViewCreator
}: MessagesViewProps) {
  const [selectedThreadId, setSelectedThreadId] = useState(
    activeThreadId || threads[0]?.id || ''
  );
  const [mobileShowChat, setMobileShowChat] = useState(Boolean(activeThreadId));
  const [draft, setDraft] = useState('');

  useEffect(() => {
    if (activeThreadId) {
      setSelectedThreadId(activeThreadId);
      setMobileShowChat(true);
    }
  }, [activeThreadId]);

  const activeThread =
    threads.find((t) => t.id === selectedThreadId) || threads[0];

  if (!user) {
    return (
      <section className="max-w-[720px] mx-auto px-5 sm:px-8 py-16">
        <div className="rounded-2xl bg-[#FFFFFF] dark:bg-[#151517] border border-[#111110] dark:border-[#2D2D31] shadow-[6px_6px_0px_#111110] dark:shadow-[6px_6px_0px_rgba(255,255,255,0.14)] p-8 sm:p-12 text-center">
          <h1 className="font-display text-3xl font-extrabold tracking-[-0.03em] text-[#111110] dark:text-[#F4F3EE]">
            Creator Direct Messages
          </h1>
          <p className="mt-3 text-sm text-[#4B4A45] dark:text-[#B8B8C0] max-w-md mx-auto">
            Log in or sign up to chat directly with journalists, debate partners, and fellow readers.
          </p>
          <button
            type="button"
            onClick={onOpenAuth}
            className="mt-7 px-6 py-3 text-sm font-bold rounded-lg bg-[#111110] hover:bg-[#2B2B2A] text-white border border-[#111110] dark:bg-white dark:hover:bg-[#E5E5E5] dark:text-[#0C0C0D] dark:border-white cursor-pointer"
          >
            Sign Up / Log In
          </button>
        </div>
      </section>
    );
  }

  const handleSelectThread = (id: string) => {
    setSelectedThreadId(id);
    setMobileShowChat(true);
    onMarkThreadRead(id);
  };

  const handleSend = (event: FormEvent) => {
    event.preventDefault();
    if (!draft.trim() || !activeThread) return;
    onSendMessage(activeThread.id, draft.trim());
    setDraft('');
  };

  return (
    <section className="max-w-[1200px] 2xl:max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      <div className="mb-5 sm:mb-6">
        <p className="text-xs font-mono font-bold text-[#111110] dark:text-[#D4D4D8] mb-1">
          Direct Chat
        </p>
        <h1 className="font-display text-2xl sm:text-4xl font-extrabold tracking-[-0.03em] text-[#111110] dark:text-[#F4F3EE]">
          Messages
        </h1>
      </div>

      <div className="rounded-2xl overflow-hidden bg-[#FFFFFF] dark:bg-[#151517] border border-[#111110] dark:border-[#2D2D31] shadow-[5px_5px_0px_#111110] dark:shadow-[5px_5px_0px_rgba(255,255,255,0.14)] grid grid-cols-1 md:grid-cols-12 h-[calc(100dvh-230px)] min-h-[420px] max-h-[680px] md:h-[580px]">
        {/* Thread list */}
        <div
          className={`${
            mobileShowChat ? 'hidden md:block' : 'block'
          } md:col-span-4 border-b md:border-b-0 md:border-r border-[#111110] dark:border-[#2D2D31] overflow-y-auto divide-y divide-[#111110]/12 dark:divide-[#2D2D31]`}
        >
          {threads.map((thread) => {
            const active = activeThread?.id === thread.id;
            const lastMsg = thread.messages[thread.messages.length - 1];
            return (
              <button
                key={thread.id}
                type="button"
                onClick={() => handleSelectThread(thread.id)}
                className={`w-full p-4 text-left flex items-start gap-3 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#111110]/[0.06] dark:bg-white/10'
                    : 'hover:bg-[#F4F3EE] dark:hover:bg-[#1B1B1F]'
                }`}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center font-display text-sm font-bold text-white shrink-0"
                  style={{ backgroundColor: thread.avatarColor }}
                >
                  {thread.participantName.slice(0, 1)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[#111110] dark:text-[#F4F3EE] truncate">
                      {thread.participantName}
                    </span>
                    {thread.unread && (
                      <span className="text-[10px] font-mono font-bold text-[#111110] dark:text-[#D4D4D8]">
                        New
                      </span>
                    )}
                  </div>
                  <p className="text-xs font-mono text-[#55544E] dark:text-[#9C9CA3] truncate">
                    {thread.participantHandle}
                  </p>
                  {lastMsg && (
                    <p className="mt-1 text-xs text-[#4B4A45] dark:text-[#B8B8C0] truncate">
                      {lastMsg.text}
                    </p>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Chat Pane */}
        <div
          className={`${
            mobileShowChat ? 'flex' : 'hidden md:flex'
          } md:col-span-8 flex-col min-h-0`}
        >
          {activeThread && (
            <>
              <div className="shrink-0 p-3.5 sm:px-6 border-b border-[#111110] dark:border-[#2D2D31] flex items-center gap-2.5 bg-[#F4F3EE] dark:bg-[#121214]">
                <button
                  type="button"
                  onClick={() => setMobileShowChat(false)}
                  aria-label="Back to conversations"
                  className="md:hidden p-2 -ml-1 rounded-lg text-[#111110] dark:text-white hover:bg-[#EBEAE2] dark:hover:bg-[#1F1F23] shrink-0 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onViewCreator({
                      name: activeThread.participantName,
                      handle: activeThread.participantHandle,
                      role: activeThread.participantRole
                    })
                  }
                  className="flex-1 min-w-0 flex items-center gap-3 text-left hover:opacity-80 transition-opacity cursor-pointer"
                >
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold text-white shrink-0"
                    style={{ backgroundColor: activeThread.avatarColor }}
                  >
                    {activeThread.participantName.slice(0, 1)}
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-bold text-[#111110] dark:text-[#F4F3EE] truncate">
                      {activeThread.participantName}
                    </p>
                    <p className="text-[11px] sm:text-xs font-mono text-[#55544E] dark:text-[#9C9CA3] truncate">
                      {activeThread.participantHandle} · {activeThread.participantRole}
                    </p>
                  </div>
                </button>
              </div>

              <div className="flex-1 min-h-0 p-4 sm:p-6 space-y-3.5 overflow-y-auto">
                {activeThread.messages.map((msg) => {
                  const isMe = msg.senderId === user.id;
                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}
                    >
                      <div
                        className={`max-w-[85%] sm:max-w-[75%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed break-words ${
                          isMe
                            ? 'bg-[#111110] text-white border border-[#111110] dark:bg-white dark:text-[#0C0C0D] dark:border-white font-medium'
                            : 'bg-[#F4F3EE] dark:bg-[#202026] text-[#111110] dark:text-[#F4F3EE]'
                        }`}
                      >
                        {msg.text}
                      </div>
                      <span className="mt-1 text-[10px] font-mono text-[#76756F]">
                        {msg.timestamp}
                      </span>
                    </div>
                  );
                })}
              </div>

              <form
                onSubmit={handleSend}
                className="shrink-0 p-3 sm:p-4 sm:px-6 border-t border-[#111110] dark:border-[#2D2D31] flex items-center gap-2"
              >
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder={`Message ${activeThread.participantName}...`}
                  className="flex-1 min-w-0 px-3.5 sm:px-4 py-2.5 text-sm rounded-lg bg-[#F4F3EE] dark:bg-[#0C0C0D] border border-[#111110]/20 dark:border-[#3A3A40] text-[#111110] dark:text-[#F4F3EE] focus:outline-none focus:border-[#111110] dark:focus:border-white"
                />
                <button
                  type="submit"
                  aria-label="Send message"
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 sm:px-4 py-2.5 text-xs font-bold rounded-lg bg-[#111110] hover:bg-[#2B2B2A] text-white border border-[#111110] dark:bg-white dark:hover:bg-[#E5E5E5] dark:text-[#0C0C0D] dark:border-white shrink-0 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Send</span>
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
