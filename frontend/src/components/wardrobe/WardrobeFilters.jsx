import React from 'react';
import { Search, Filter, Plus } from 'lucide-react';
import { CATEGORIES, OCCASIONS } from '../../utils/constants';

export const WardrobeFilters = ({
  filterCategory,
  setFilterCategory,
  filterOccasion,
  setFilterOccasion,
  searchQuery,
  setSearchQuery,
  onAddItemClick
}) => {
  return (
    <div className="glass-card rounded-2xl p-4 sm:p-5 mb-6 border border-slate-200 dark:border-slate-800 space-y-4">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Search Bar */}
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search items, colors, tags..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-dark-accent border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-brand-500 text-sm focus:outline-none"
          />
        </div>

        {/* Add Item Trigger */}
        <button
          onClick={onAddItemClick}
          className="w-full sm:w-auto px-5 py-2.5 rounded-xl text-white bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-500 hover:to-brand-400 font-semibold text-sm shadow-glow flex items-center justify-center space-x-2 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Add Garment</span>
        </button>
      </div>

      {/* Category Pills */}
      <div className="flex items-center space-x-2 overflow-x-auto pb-1 pt-2 no-scrollbar">
        <Filter className="w-4 h-4 text-slate-400 mr-2 flex-shrink-0" />
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setFilterCategory(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
              filterCategory === cat
                ? 'bg-brand-600 text-white shadow-glow'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>
    </div>
  );
};

export default WardrobeFilters;
