import React from 'react';
import { Scale, X, ArrowRight, Compass, Layers } from 'lucide-react';
import { useComparison } from '../context/ComparisonContext';

interface ComparisonFloatingBarProps {
  navigate: (path: string) => void;
  currentPath: string;
}

export const ComparisonFloatingBar: React.FC<ComparisonFloatingBarProps> = ({ navigate, currentPath }) => {
  const {
    compareEngines,
    compareCoaches,
    activeType,
    removeEngineFromCompare,
    removeCoachFromCompare,
    clearCompareEngines,
    clearCompareCoaches,
  } = useComparison();

  // If we are already on the comparison page or no items, don't show the floating bar
  if (currentPath === '/compare') return null;

  const currentItems = activeType === 'ENGINE' ? compareEngines : compareCoaches;
  if (currentItems.length === 0) return null;

  const isEngine = activeType === 'ENGINE';

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 w-full max-w-2xl px-4 animate-slideUp">
      <div className="bg-slate-900/95 dark:bg-slate-900/95 border border-blue-500/50 rounded-2xl shadow-2xl backdrop-blur-md p-3.5 flex items-center justify-between gap-4 text-white">
        {/* Left info */}
        <div className="flex items-center gap-3 min-w-0">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center shrink-0 shadow-md shadow-blue-600/30">
            <Scale className="w-5 h-5 text-white" />
          </div>

          <div className="truncate">
            <div className="flex items-center gap-2">
              <span className="font-bold text-sm text-white">
                {isEngine ? 'Locomotive Comparison' : 'Coach Comparison'}
              </span>
              <span className="text-xs px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30 font-mono font-bold">
                {currentItems.length}/3
              </span>
            </div>

            {/* Thumbnails */}
            <div className="flex items-center gap-1.5 mt-1">
              {currentItems.map((item: any) => (
                <div
                  key={item.id}
                  className="relative group flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-slate-800 border border-slate-700 text-xs font-mono text-slate-200"
                >
                  <span className="truncate max-w-[90px] font-bold">{isEngine ? item.classCode : item.coachCode}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      isEngine ? removeEngineFromCompare(item.id) : removeCoachFromCompare(item.id);
                    }}
                    className="text-slate-400 hover:text-rose-400 cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => (isEngine ? clearCompareEngines() : clearCompareCoaches())}
            className="text-xs text-slate-400 hover:text-white px-2 py-1 cursor-pointer"
          >
            Clear
          </button>
          <button
            onClick={() => navigate('/compare')}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs shadow-md shadow-blue-600/30 transition-all hover:scale-105 cursor-pointer"
          >
            <span>Compare Now</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
};
