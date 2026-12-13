import { useEffect, useState } from 'react';
import { RotateCcw, Terminal as TerminalIcon } from 'lucide-react';

export interface TerminalStep {
  command: string;
  output?: string | string[];
  prompt?: string;
}

interface InteractiveTerminalProps {
  title?: string;
  steps: TerminalStep[];
  typingSpeedMs?: number;
  className?: string;
  compact?: boolean;
}

export function InteractiveTerminal({
  title = 'kali@linux: ~',
  steps,
  typingSpeedMs = 34,
  className = '',
  compact = false,
}: InteractiveTerminalProps) {
  const [stepIndex, setStepIndex] = useState(0);
  const [typedChars, setTypedChars] = useState(0);
  const [showOutput, setShowOutput] = useState(false);
  const [runId, setRunId] = useState(0);

  // Reset animation whenever steps or runId changes
  useEffect(() => {
    setStepIndex(0);
    setTypedChars(0);
    setShowOutput(false);
  }, [steps, runId]);

  useEffect(() => {
    if (stepIndex >= steps.length) return;

    const currentStep = steps[stepIndex];
    const cmdLen = currentStep.command.length;

    if (typedChars < cmdLen) {
      const timer = setTimeout(() => {
        setTypedChars((prev) => prev + 1);
      }, typingSpeedMs);
      return () => clearTimeout(timer);
    }

    if (!showOutput) {
      const timer = setTimeout(() => {
        setShowOutput(true);
      }, 220);
      return () => clearTimeout(timer);
    }

    // Move to next step if available
    if (stepIndex < steps.length - 1) {
      const timer = setTimeout(() => {
        setStepIndex((prev) => prev + 1);
        setTypedChars(0);
        setShowOutput(false);
      }, 550);
      return () => clearTimeout(timer);
    }
  }, [stepIndex, typedChars, showOutput, steps, typingSpeedMs]);

  const handleReplay = () => {
    setRunId((id) => id + 1);
  };

  return (
    <div
      className={`rounded-xl overflow-hidden bg-[#05070B] border border-white/12 shadow-[0_20px_50px_rgba(0,0,0,0.75)] flex flex-col ${className}`}
    >
      {/* Terminal Header */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#0C111C] border-b border-white/10">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-red-500/80" />
          <span className="h-3 w-3 rounded-full bg-amber-400/80" />
          <span className="h-3 w-3 rounded-full bg-[#22C55E]/80" />
        </div>
        <div className="flex items-center gap-2 text-xs font-mono-code text-slate-400">
          <TerminalIcon className="w-3.5 h-3.5 text-[#00E5FF]" />
          <span>{title}</span>
        </div>
        <button
          type="button"
          onClick={handleReplay}
          title="Replay terminal animation"
          className="flex items-center gap-1.5 text-xs font-mono-code text-slate-400 hover:text-[#00E5FF] transition-colors cursor-pointer px-2 py-0.5 rounded hover:bg-white/5"
        >
          <RotateCcw className="w-3 h-3" />
          <span className="hidden sm:inline">Replay</span>
        </button>
      </div>

      {/* Terminal Body */}
      <div
        className={`font-mono-code ${
          compact ? 'p-4 text-xs sm:text-sm' : 'p-5 text-sm sm:text-base'
        } leading-relaxed text-slate-200 overflow-y-auto space-y-3 flex-1`}
      >
        {steps.map((step, idx) => {
          if (idx > stepIndex) return null;
          const isCurrent = idx === stepIndex;
          const displayedCommand = isCurrent
            ? step.command.slice(0, typedChars)
            : step.command;
          const shouldDisplayOutput = isCurrent ? showOutput : true;
          const isTypingCurrent = isCurrent && typedChars < step.command.length;
          const isLastFinished =
            isCurrent &&
            idx === steps.length - 1 &&
            typedChars >= step.command.length &&
            showOutput;

          const outputLines = Array.isArray(step.output)
            ? step.output
            : step.output
            ? step.output.split('\n')
            : [];

          return (
            <div key={`${runId}-${idx}`} className="space-y-1">
              <div className="flex items-start gap-2 flex-wrap">
                <span className="text-[#00E5FF] font-semibold select-none shrink-0">
                  {step.prompt ?? 'kali@linux:~$'}
                </span>
                <span className="text-[#22C55E] font-medium break-all">
                  {displayedCommand}
                  {isTypingCurrent && (
                    <span className="inline-block w-2.5 h-4 sm:h-5 bg-[#22C55E] align-middle ml-0.5 animate-cursor" />
                  )}
                </span>
              </div>

              {shouldDisplayOutput && outputLines.length > 0 && (
                <div className="text-slate-300/90 pl-1 whitespace-pre-wrap break-words text-xs sm:text-sm leading-6">
                  {outputLines.map((line, lineIdx) => (
                    <div key={lineIdx}>{line}</div>
                  ))}
                </div>
              )}

              {isLastFinished && (
                <div className="flex items-center gap-2 pt-1">
                  <span className="text-[#00E5FF] font-semibold select-none">
                    {step.prompt ?? 'kali@linux:~$'}
                  </span>
                  <span className="inline-block w-2.5 h-4 sm:h-5 bg-[#22C55E] animate-cursor" />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
