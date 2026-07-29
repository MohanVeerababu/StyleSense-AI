import React from 'react';
import { ClothingCard } from './ClothingCard';
import { Shirt, Plus } from 'lucide-react';

export const WardrobeGrid = ({ items, loading, onDeleteItem, onSelectItem, selectedItems = [], onAddClick }) => {
  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div key={n} className="h-80 rounded-2xl glass-card animate-pulse bg-slate-200 dark:bg-slate-800/50" />
        ))}
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="text-center py-16 glass-card rounded-3xl p-8 border border-dashed border-slate-300 dark:border-slate-800">
        <div className="w-16 h-16 rounded-3xl bg-brand-500/10 text-brand-500 flex items-center justify-center mx-auto mb-4">
          <Shirt className="w-8 h-8" />
        </div>
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">Your closet is empty</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 max-w-md mx-auto">
          Start adding your garments to enable AI outfit generation, palette matching, and style scores.
        </p>
        <button
          onClick={onAddClick}
          className="mt-6 px-6 py-3 rounded-xl text-white bg-gradient-to-r from-brand-600 to-brand-500 font-semibold text-sm shadow-glow inline-flex items-center space-x-2"
        >
          <Plus className="w-4 h-4" />
          <span>Add First Item</span>
        </button>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {items.map((item) => {
        const isSelected = selectedItems.some(i => i.id === item.id);
        return (
          <ClothingCard
            key={item.id}
            item={item}
            onDelete={onDeleteItem}
            onSelect={onSelectItem}
            selected={isSelected}
          />
        );
      })}
    </div>
  );
};

export default WardrobeGrid;
