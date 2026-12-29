import { Code2, GitBranch, MapPin, MessageSquare, Sparkles } from 'lucide-react';

export default function ProjectThumbnail({ type, className = '' }) {
  if (type === 'code-editor') {
    return (
      <div
        className={`relative h-full w-full overflow-hidden bg-[#0B1530] p-4 text-left font-mono text-xs text-slate-300 select-none ${className}`}
      >
        {/* Editor top bar */}
        <div className="mb-3 flex items-center justify-between border-b border-slate-800 pb-2.5">
          <div className="flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
          </div>
          <span className="rounded bg-slate-800/90 px-2 py-0.5 text-[10px] text-blue-300">
            analyzer.py — AST &amp; Graph
          </span>
        </div>

        {/* Split editor + AI Q&A preview */}
        <div className="grid grid-cols-12 gap-2.5">
          <div className="col-span-7 space-y-1.5 rounded-lg border border-slate-800/90 bg-[#060D20] p-2.5 text-[10px] leading-relaxed">
            <div>
              <span className="text-blue-400">def</span>{' '}
              <span className="text-emerald-300">build_ast_graph</span>
              <span className="text-slate-400">(repo):</span>
            </div>
            <div className="pl-3 text-slate-400">
              tree = <span className="text-sky-300">treesitter</span>.parse(repo)
            </div>
            <div className="pl-3 text-slate-400">
              graph = <span className="text-sky-300">nx</span>.DiGraph()
            </div>
            <div className="pl-3 text-slate-400">
              <span className="text-blue-400">return</span>{' '}
              <span className="text-amber-200">analyze_deps</span>(graph)
            </div>
          </div>

          <div className="col-span-5 flex flex-col justify-between rounded-lg border border-blue-500/25 bg-blue-950/35 p-2.5 text-[10px]">
            <div className="flex items-center gap-1 text-blue-300 font-sans font-semibold">
              <Sparkles className="h-3 w-3" />
              <span>AI Q&amp;A</span>
            </div>
            <p className="mt-1.5 font-sans text-[10px] leading-snug text-slate-300">
              Traces symbol calls &amp; module dependencies with code refs.
            </p>
            <div className="mt-2 flex items-center gap-1 text-[9px] text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              <span>React Flow Ready</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (type === 'pybe') {
    return (
      <div
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#EFF6FF] to-[#FFFFFF] p-4 dark:from-[#101D3D] dark:to-[#0B1530] ${className}`}
      >
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[#2563EB] shadow-xs ring-1 ring-[#E5EAF2] dark:bg-[#0B1530] dark:text-[#60A5FA] dark:ring-[#1E2E52]">
            <GitBranch className="h-3 w-3" />
            PR #106 · PR #133
          </span>
          <span className="text-[11px] font-medium text-[var(--text-secondary)]">
            17-Beat Engine
          </span>
        </div>

        <div className="my-2 rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] p-3 shadow-xs">
          <div className="flex items-center justify-between text-xs font-semibold text-[var(--text-primary)]">
            <span className="flex items-center gap-1.5">
              <Code2 className="h-3.5 w-3.5 text-[#2563EB]" />
              Unified Slideshow Engine
            </span>
            <span className="font-mono text-[10px] text-[#2563EB]">15+ Components</span>
          </div>
          <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[var(--border)]">
            <div className="h-full w-2/3 rounded-full bg-[#2563EB]" />
          </div>
        </div>
      </div>
    );
  }

  if (type === 'civixfix') {
    return (
      <div
        className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#F7F9FC] to-[#EFF6FF] p-4 dark:from-[#0B1530] dark:to-[#101D3D] ${className}`}
      >
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0B1530] shadow-xs ring-1 ring-[#E5EAF2] dark:bg-[#0B1530] dark:text-slate-100 dark:ring-[#1E2E52]">
            <MapPin className="h-3 w-3 text-[#2563EB]" />
            Geo-Tagged Report
          </span>
          <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">
            Live Status
          </span>
        </div>

        <div className="my-2 grid grid-cols-2 gap-2.5">
          <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] p-2.5">
            <p className="text-[10px] font-medium text-[var(--text-secondary)]">Media Pipeline</p>
            <p className="mt-1 text-xs font-semibold text-[var(--text-primary)]">Image Compression</p>
          </div>
          <div className="rounded-xl border border-[var(--border)] bg-[var(--bg-primary)] p-2.5">
            <p className="text-[10px] font-medium text-[var(--text-secondary)]">Admin Portal</p>
            <p className="mt-1 text-xs font-semibold text-[var(--text-primary)]">RESTful Endpoints</p>
          </div>
        </div>
      </div>
    );
  }

  // chatbot
  return (
    <div
      className={`relative flex h-full w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#EFF6FF] to-[#F7F9FC] p-4 dark:from-[#101D3D] dark:to-[#0B1530] ${className}`}
    >
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-[#2563EB] shadow-xs ring-1 ring-[#E5EAF2] dark:bg-[#0B1530] dark:text-[#60A5FA] dark:ring-[#1E2E52]">
          <MessageSquare className="h-3 w-3" />
          NLP Pipeline
        </span>
        <span className="text-[10px] font-medium text-[var(--text-secondary)]">
          Sentiment Analysis
        </span>
      </div>

      <div className="my-2 space-y-2">
        <div className="ml-auto w-3/4 rounded-xl rounded-br-xs bg-[#2563EB] px-3 py-2 text-[11px] text-white">
          Feeling overwhelmed with exams lately...
        </div>
        <div className="w-4/5 rounded-xl rounded-bl-xs border border-[var(--border)] bg-[var(--bg-primary)] px-3 py-2 text-[11px] text-[var(--text-primary)]">
          Classified sentiment · Providing supportive wellness guidance.
        </div>
      </div>
    </div>
  );
}
