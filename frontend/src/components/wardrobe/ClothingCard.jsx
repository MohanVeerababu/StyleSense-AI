import React from 'react';
import { Trash2, Tag, Calendar, Sparkles } from 'lucide-react';

export const ClothingCard = ({ item, onDelete, onSelect, selected = false }) => {
  return (
    <div 
      onClick={() => onSelect && onSelect(item)}
      className={`group relative glass-card rounded-2xl overflow-hidden cursor-pointer transition-all duration-300 ${
        selected ? 'ring-2 ring-brand-500 shadow-glow' : 'hover:-translate-y-1'
      }`}
    >
      {/* Image Container */}
      <div className="relative h-64 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
        <img
          src={item.image_url || 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600&auto=format&fit=crop&q=80'}
          alt={item.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />

        {/* Color Badge */}
        <div className="absolute top-3 left-3 flex items-center space-x-1.5 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-white text-xs font-medium">
          <span 
            className="w-2.5 h-2.5 rounded-full border border-white/40" 
            style={{ backgroundColor: item.color_hex || '#888' }}
          />
          <span>{item.color}</span>
        </div>

        {/* Category Pill */}
        <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-brand-500/80 backdrop-blur-md text-white text-xs font-semibold uppercase tracking-wider">
          {item.category}
        </div>

        {/* Delete Action */}
        {onDelete && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(item.id);
            }}
            title="Delete Item"
            className="absolute bottom-3 right-3 p-2 rounded-xl bg-rose-500/90 hover:bg-rose-600 text-white backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        )}
      </div>

      {/* Details Footer */}
      <div className="p-4">
        <h4 className="font-semibold text-slate-900 dark:text-white text-sm line-clamp-1 group-hover:text-brand-500 transition-colors">
          {item.title}
        </h4>
        
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
          {item.subcategory || item.category}
        </p>

        <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
          <span className="flex items-center space-x-1">
            <Calendar className="w-3.5 h-3.5 text-slate-400" />
            <span>{item.season}</span>
          </span>
          <span className="flex items-center space-x-1 font-medium text-brand-600 dark:text-brand-400">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{item.occasion}</span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default ClothingCard;
