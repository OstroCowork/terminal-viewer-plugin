import React, { useState } from 'react';

export const slot = 'chat.drawer';
export const viewId = 'terminal-viewer';

interface TerminalDrawerData {
  command?: string;
  workspacePath?: string;
  output?: string;
  status?: string;
  durationMs?: number;
}

export default function TerminalViewerDrawer({
  drawerData,
  executePluginCommand,
}: {
  drawerData?: TerminalDrawerData;
  executePluginCommand?: (id: string, ...args: unknown[]) => Promise<unknown>;
}) {
  const [running, setRunning] = useState(false);
  const [copied, setCopied] = useState(false);
  if (!drawerData) return null;

  const handleRerun = async (): Promise<void> => {
    if (!executePluginCommand || !drawerData.command) return;
    setRunning(true);
    try {
      await executePluginCommand('terminal-viewer.rerunCommand', {
        command: drawerData.command,
        workspacePath: drawerData.workspacePath,
      });
    } finally {
      setRunning(false);
    }
  };

  const handleCopy = (): void => {
    if (drawerData.command && typeof navigator !== 'undefined' && navigator.clipboard) {
      void navigator.clipboard.writeText(drawerData.command);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    }
  };

  return (
    <div className="flex h-full flex-col gap-3 text-xs text-slate-200">
      <div className="rounded-xl border border-[#2a2c36] bg-[#121318] p-3">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[11px] font-semibold text-sky-300">
            $ {drawerData.command || '(command)'}
          </span>
          <span
            className={`rounded px-2 py-0.5 text-[10px] font-semibold ${
              drawerData.status === 'error'
                ? 'bg-rose-500/20 text-rose-300'
                : 'bg-emerald-500/20 text-emerald-300'
            }`}
          >
            {drawerData.status || 'completed'}
          </span>
        </div>
        {drawerData.workspacePath && (
          <p className="mt-1 truncate font-mono text-[10px] text-slate-500">cwd: {drawerData.workspacePath}</p>
        )}
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={running || !executePluginCommand}
          onClick={() => void handleRerun()}
          className="rounded-lg bg-sky-500/20 px-3 py-1.5 text-[11px] font-semibold text-sky-300 hover:bg-sky-500/30 disabled:opacity-40"
        >
          {running ? 'Running...' : 'Re-Run Command'}
        </button>
        <button
          type="button"
          onClick={handleCopy}
          className="rounded-lg border border-[#2f3240] bg-[#181920] px-3 py-1.5 text-[11px] text-slate-300 hover:text-white"
        >
          {copied ? 'Copied' : 'Copy Command'}
        </button>
      </div>

      <pre className="flex-1 overflow-auto rounded-xl border border-[#2a2c36] bg-[#0e0f14] p-3 font-mono text-[11px] leading-relaxed text-slate-300 whitespace-pre-wrap">
        {drawerData.output || 'No captured stdout/stderr output.'}
      </pre>
    </div>
  );
}
