import React from 'react';
import { ChevronDown } from 'lucide-react';

interface ShowMoreButtonProps {
  remaining: number;
  pageSize: number;
  noun: string;
  onClick: () => void;
}

export const ShowMoreButton: React.FC<ShowMoreButtonProps> = ({ remaining, pageSize, noun, onClick }) => {
  if (remaining <= 0) return null;
  const next = Math.min(remaining, pageSize);

  return (
    <div className="flex justify-center mt-6 sm:mt-8">
      <button
        type="button"
        onClick={onClick}
        className="inline-flex items-center gap-1.5 w-full sm:w-auto justify-center px-5 py-2.5 rounded-lg border border-slate-300 bg-white text-xs sm:text-sm font-semibold text-slate-800 hover:bg-slate-50 hover:border-slate-400 transition-colors"
      >
        Show {next} more {noun}
        <span className="text-slate-500 font-normal">({remaining} left)</span>
        <ChevronDown className="w-4 h-4 text-slate-500" />
      </button>
    </div>
  );
};
