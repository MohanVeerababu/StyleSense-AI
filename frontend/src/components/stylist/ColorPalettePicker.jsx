import React from 'react';
import { Palette } from 'lucide-react';

export const ColorPalettePicker = ({ colors = ['#111827', '#E5E0D8', '#374151', '#FFFFFF'], onSelectColor }) => {
  return (
    <div className="glass-card rounded-2xl p-5 border border-slate-200 dark:border-slate-800">
      <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-3">
        <Palette className="w-4 h-4 text-amber-500" />
        <span>Palette Harmony Analysis</span>
      </div>

      <div className="flex items-center space-x-3">
        {colors.map((color, index) => (
          <button
            key={index}
            onClick={() => onSelectColor && onSelectColor(color)}
            className="group relative flex-1 h-12 rounded-xl transition-all duration-300 transform hover:scale-105 shadow-sm border border-slate-200 dark:border-slate-700 flex items-end p-1.5"
            style={{ backgroundColor: color }}
            title={`Copy ${color}`}
          >
            <span className="text-[10px] font-mono font-bold px-1 rounded bg-black/70 text-white opacity-0 group-hover:opacity-100 transition-opacity">
              {color}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default ColorPalettePicker;
