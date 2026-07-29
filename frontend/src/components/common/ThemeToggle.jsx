import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export const ThemeToggle = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle Theme"
      className="p-2.5 rounded-xl bg-slate-100 dark:bg-dark-accent text-slate-700 dark:text-slate-200 hover:text-brand-500 dark:hover:text-brand-400 border border-slate-200 dark:border-slate-800 transition-all duration-200 focus:outline-none"
    >
      {isDark ? (
        <Sun className="w-5 h-5 text-amber-400 animate-pulse" />
      ) : (
        <Moon className="w-5 h-5 text-brand-600" />
      )}
    </button>
  );
};

export default ThemeToggle;
