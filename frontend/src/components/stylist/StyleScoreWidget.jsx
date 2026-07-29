import React from 'react';
import { Sparkles, ShieldCheck, Flame } from 'lucide-react';

export const StyleScoreWidget = ({ score = 92, badgeText = "Haute Harmony" }) => {
  return (
    <div className="glass-card rounded-2xl p-5 border border-slate-200 dark:border-slate-800 flex items-center justify-between">
      <div className="flex items-center space-x-4">
        <div className="relative flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-brand-600 to-amber-500 text-white font-extrabold text-xl shadow-glow">
          <span>{score}</span>
          <span className="text-xs font-normal align-top font-mono">%</span>
        </div>
        <div>
          <div className="flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Harmony Score</span>
          </div>
          <h4 className="text-slate-900 dark:text-white font-bold text-base mt-0.5">{badgeText}</h4>
        </div>
      </div>

      <div className="hidden sm:flex items-center space-x-2 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300">
        <ShieldCheck className="w-4 h-4 text-emerald-500" />
        <span>Color Balanced</span>
      </div>
    </div>
  );
};

export default StyleScoreWidget;
