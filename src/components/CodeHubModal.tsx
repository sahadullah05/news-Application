import { useEffect, useMemo, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Circle,
  Code2,
  Copy,
  Download,
  Search,
  X
} from 'lucide-react';
import { CURRICULUM_MODULES } from '../data/curriculum';

interface CodeHubModalProps {
  completedIds: string[];
  onToggleCompleted: (snippetId: string) => void;
  onClose: () => void;
}

export function CodeHubModal({
  completedIds,
  onToggleCompleted,
  onClose
}: CodeHubModalProps) {
  const [activeModuleId, setActiveModuleId] = useState(CURRICULUM_MODULES[0].id);
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = originalOverflow;
    };
  }, [onClose]);

  const totalSnippets = useMemo(
    () => CURRICULUM_MODULES.reduce((sum, m) => sum + m.snippets.length, 0),
    []
  );

  const normalizedQuery = query.trim().toLowerCase();

  const visibleSnippets = useMemo(() => {
    if (normalizedQuery) {
      return CURRICULUM_MODULES.flatMap((m) =>
        m.snippets
          .filter(
            (s) =>
              s.title.toLowerCase().includes(normalizedQuery) ||
              s.summary.toLowerCase().includes(normalizedQuery) ||
              s.tags.some((t) => t.toLowerCase().includes(normalizedQuery)) ||
              s.code.toLowerCase().includes(normalizedQuery) ||
              m.title.toLowerCase().includes(normalizedQuery)
          )
          .map((s) => ({ ...s, moduleTitle: m.shortTitle }))
      );
    }
    const mod = CURRICULUM_MODULES.find((m) => m.id === activeModuleId) || CURRICULUM_MODULES[0];
    return mod.snippets.map((s) => ({ ...s, moduleTitle: mod.shortTitle }));
  }, [activeModuleId, normalizedQuery]);

  const activeModule =
    CURRICULUM_MODULES.find((m) => m.id === activeModuleId) || CURRICULUM_MODULES[0];

  const handleCopy = async (id: string, code: string) => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      // Visual fallback
    }
    setCopiedId(id);
    window.setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 1800);
  };

  const handleDownloadAll = () => {
    const sections = CURRICULUM_MODULES.map((mod) => {
      const blocks = mod.snippets
        .map(
          (s) =>
            `### ${s.title}\n\n${s.summary}\n\n\`\`\`${s.language}\n${s.code}\n\`\`\`\n\n${s.keyPoints
              .map((p) => `- ${p}`)
              .join('\n')}`
        )
        .join('\n\n---\n\n');
      return `## ${mod.title}\n\n${mod.description}\n\n${blocks}`;
    }).join('\n\n');

    const markdown = `# THE DAILY — Full-Stack Web Dev Code Bundle\n\n${sections}\n`;
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'the-daily-fullstack-code.md';
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const completionPct = Math.round(
    (completedIds.length / Math.max(1, totalSnippets)) * 100
  );

  return (
    <div
      className="fixed inset-0 z-50 bg-[#111110]/70 dark:bg-black/85 backdrop-blur-sm flex items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="code-hub-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[1180px] h-full sm:h-[90vh] flex flex-col overflow-hidden sm:rounded-2xl bg-[#FFFFFF] dark:bg-[#151517] border-0 sm:border border-[#111110] dark:border-[#2D2D31] shadow-[6px_6px_0px_#111110] dark:shadow-[6px_6px_0px_rgba(255,255,255,0.14)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="shrink-0 px-4 sm:px-6 py-3.5 border-b border-[#111110] dark:border-[#2D2D31] bg-[#F4F3EE] dark:bg-[#121214] flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-8 h-8 rounded-lg bg-[#111110] text-white dark:bg-white dark:text-[#0C0C0D] flex items-center justify-center shrink-0">
              <Code2 className="w-4 h-4" />
            </span>
            <div className="min-w-0">
              <h2
                id="code-hub-title"
                className="font-display text-lg sm:text-xl font-extrabold leading-none tracking-[-0.02em] text-[#111110] dark:text-[#F4F3EE] truncate"
              >
                Full-Stack Code Hub
              </h2>
              <p className="mt-0.5 text-[11px] font-mono text-[#55544E] dark:text-[#9C9CA3] tabular-nums">
                {completedIds.length}/{totalSnippets} topics done ({completionPct}%)
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleDownloadAll}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg bg-[#111110] text-white dark:bg-white dark:text-[#0C0C0D] hover:opacity-90 cursor-pointer whitespace-nowrap"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Download All (.md)</span>
              <span className="sm:hidden">Export</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close Code Hub"
              className="p-1.5 rounded-lg text-[#55544E] dark:text-[#9C9CA3] hover:bg-[#EBEAE2] dark:hover:bg-[#1F1F23] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Search + progress bar */}
        <div className="shrink-0 px-4 sm:px-6 py-3 border-b border-[#111110]/15 dark:border-[#2D2D31] flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[#76756F]" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search topic or keyword (e.g. rebase, reduce, jwt, docker, multer)..."
              className="w-full pl-9 pr-3.5 py-2 text-sm rounded-lg bg-[#F4F3EE] dark:bg-[#0C0C0D] border border-[#111110]/20 dark:border-[#3A3A40] text-[#111110] dark:text-[#F4F3EE] focus:outline-none focus:border-[#111110] dark:focus:border-white"
            />
          </div>
          <div className="sm:w-44 h-2 rounded-full bg-[#EBEAE2] dark:bg-[#27272A] overflow-hidden shrink-0">
            <div
              className="h-full bg-[#111110] dark:bg-white transition-all duration-300"
              style={{ width: `${completionPct}%` }}
            />
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 min-h-0 flex flex-col lg:flex-row overflow-hidden">
          {/* Sidebar / Mobile strip */}
          <aside className="shrink-0 lg:w-60 border-b lg:border-b-0 lg:border-r border-[#111110]/15 dark:border-[#2D2D31] overflow-x-auto lg:overflow-y-auto no-scrollbar">
            <div className="flex lg:flex-col gap-1.5 p-3">
              {CURRICULUM_MODULES.map((mod) => {
                const active = !normalizedQuery && mod.id === activeModuleId;
                const doneCount = mod.snippets.filter((s) =>
                  completedIds.includes(s.id)
                ).length;
                return (
                  <button
                    key={mod.id}
                    type="button"
                    onClick={() => {
                      setQuery('');
                      setActiveModuleId(mod.id);
                    }}
                    className={`px-3 py-2 rounded-lg text-left text-xs font-bold whitespace-nowrap lg:whitespace-normal shrink-0 flex items-center justify-between gap-2 transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#111110] text-white dark:bg-white dark:text-[#0C0C0D]'
                        : 'text-[#4B4A45] dark:text-[#B8B8C0] hover:bg-[#F4F3EE] dark:hover:bg-[#1E1E22]'
                    }`}
                  >
                    <span className="truncate">{mod.shortTitle}</span>
                    <span
                      className={`text-[10px] font-mono tabular-nums ${
                        active
                          ? 'text-white/75 dark:text-[#0C0C0D]/70'
                          : 'text-[#76756F]'
                      }`}
                    >
                      {doneCount}/{mod.snippets.length}
                    </span>
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Code cards */}
          <div className="flex-1 min-h-0 overflow-y-auto p-4 sm:p-6 space-y-5">
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-extrabold tracking-[-0.02em] text-[#111110] dark:text-[#F4F3EE]">
                {normalizedQuery
                  ? `Search results (${visibleSnippets.length})`
                  : activeModule.title}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-[#55544E] dark:text-[#9C9CA3]">
                {normalizedQuery
                  ? `Showing code examples matching "${query.trim()}"`
                  : activeModule.description}
              </p>
            </div>

            {visibleSnippets.length === 0 ? (
              <div className="p-8 rounded-xl border border-dashed border-[#111110]/25 dark:border-[#3A3A40] text-center text-sm text-[#55544E] dark:text-[#9C9CA3]">
                No topics found matching "{query.trim()}".
              </div>
            ) : (
              visibleSnippets.map((snippet) => {
                const done = completedIds.includes(snippet.id);
                const copied = copiedId === snippet.id;
                return (
                  <article
                    key={snippet.id}
                    className="rounded-2xl overflow-hidden border border-[#111110]/25 dark:border-[#2D2D31] bg-[#FFFFFF] dark:bg-[#0C0C0D]"
                  >
                    <div className="p-4 sm:p-5 border-b border-[#111110]/12 dark:border-[#2D2D31] flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-1.5 mb-1.5">
                          <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.5 rounded bg-[#F4F3EE] dark:bg-[#1E1E22] text-[#111110] dark:text-[#D4D4D8]">
                            {snippet.language}
                          </span>
                          <span className="text-[10px] font-mono text-[#76756F]">
                            {snippet.moduleTitle}
                          </span>
                        </div>
                        <h4 className="font-display text-base sm:text-lg font-extrabold text-[#111110] dark:text-[#F4F3EE]">
                          {snippet.title}
                        </h4>
                        <p className="mt-1 text-xs sm:text-sm text-[#4B4A45] dark:text-[#B8B8C0]">
                          {snippet.summary}
                        </p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => onToggleCompleted(snippet.id)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg border cursor-pointer transition-colors ${
                            done
                              ? 'bg-[#111110] border-[#111110] text-white dark:bg-white dark:border-white dark:text-[#0C0C0D]'
                              : 'border-[#111110]/25 dark:border-[#3A3A40] text-[#4B4A45] dark:text-[#B8B8C0] hover:border-[#111110] dark:hover:border-white'
                          }`}
                        >
                          {done ? (
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          ) : (
                            <Circle className="w-3.5 h-3.5" />
                          )}
                          <span>{done ? 'Done' : 'Mark done'}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleCopy(snippet.id, snippet.code)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-lg border border-[#111110]/25 dark:border-[#3A3A40] text-[#111110] dark:text-[#F4F3EE] hover:bg-[#F4F3EE] dark:hover:bg-[#1E1E22] cursor-pointer"
                        >
                          {copied ? (
                            <Check className="w-3.5 h-3.5" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                          <span>{copied ? 'Copied' : 'Copy'}</span>
                        </button>
                      </div>
                    </div>

                    <div className="bg-[#111110] text-[#F4F3EE] p-4 sm:p-5 overflow-x-auto">
                      <pre className="text-[12px] leading-relaxed font-mono">
                        <code>{snippet.code}</code>
                      </pre>
                    </div>

                    {snippet.keyPoints.length > 0 && (
                      <div className="p-4 sm:px-5 bg-[#F4F3EE]/70 dark:bg-[#151517] border-t border-[#111110]/10 dark:border-[#2D2D31]">
                        <ul className="space-y-1 text-xs text-[#4B4A45] dark:text-[#B8B8C0] list-disc list-inside">
                          {snippet.keyPoints.map((pt) => (
                            <li key={pt}>{pt}</li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </article>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
