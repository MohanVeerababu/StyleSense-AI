import React, { useEffect, useState } from 'react';
import { Heart, Trash2, Sparkles, Layers } from 'lucide-react';
import { stylistService } from '../../services/stylistService';

export const SavedOutfitsGrid = ({ refreshTrigger }) => {
  const [outfits, setOutfits] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openOutfitId, setOpenOutfitId] = useState(null);

  const fetchOutfits = async () => {
    setLoading(true);
    try {
      const data = await stylistService.getSavedOutfits();
      setOutfits(data);
    } catch (err) {
      console.error("Failed to load saved outfits", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOutfits();
  }, [refreshTrigger]);

  const handleToggleFavorite = async (id) => {
    try {
      const updated = await stylistService.toggleFavorite(id);
      setOutfits(prev => prev.map(o => o.id === id ? { ...o, is_favorite: updated.is_favorite } : o));
    } catch (err) {
      console.error("Failed to toggle favorite", err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await stylistService.deleteOutfit(id);
      setOutfits(prev => prev.filter(o => o.id !== id));
    } catch (err) {
      console.error("Failed to delete outfit", err);
    }
  };

  if (loading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {[1, 2, 3].map(n => (
          <div key={n} className="h-64 rounded-3xl glass-card animate-pulse bg-slate-200 dark:bg-slate-800" />
        ))}
      </div>
    );
  }

  if (outfits.length === 0) {
    return (
      <div className="text-center py-12 glass-card rounded-3xl p-6 border border-slate-200 dark:border-slate-800">
        <Layers className="w-10 h-10 text-slate-400 mx-auto mb-2" />
        <h4 className="font-bold text-slate-700 dark:text-slate-300">No saved outfits yet</h4>
        <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
          Use the AI Outfit Architect or Studio Canvas to compose and save looks.
        </p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {outfits.map((outfit) => {
        const isOpen = openOutfitId === outfit.id;
        return (
          <div key={outfit.id} className="glass-card rounded-3xl p-6 border border-slate-200 dark:border-slate-800 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="px-3 py-1 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400 text-xs font-bold uppercase tracking-wider">
                  {outfit.occasion}
                </span>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleToggleFavorite(outfit.id)}
                    className={`p-2 rounded-xl transition-colors ${
                      outfit.is_favorite ? 'text-rose-500 bg-rose-50 dark:bg-rose-950/40' : 'text-slate-400 hover:text-rose-500'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${outfit.is_favorite ? 'fill-rose-500' : ''}`} />
                  </button>
                  <button
                    onClick={() => handleDelete(outfit.id)}
                    className="p-2 rounded-xl text-slate-400 hover:text-rose-500 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <h4 className="font-bold text-slate-900 dark:text-white text-lg">{outfit.title}</h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2">{outfit.description}</p>
            </div>

            {/* Garments Preview row */}
            {outfit.items && outfit.items.length > 0 && (
              <div className="flex items-center space-x-2 overflow-x-auto py-2">
                {outfit.items.map((item) => (
                  <img
                    key={item.id}
                    src={item.image_url}
                    alt={item.title}
                    title={item.title}
                    className="w-12 h-12 rounded-xl object-cover border border-slate-200 dark:border-slate-700 flex-shrink-0"
                  />
                ))}
              </div>
            )}

            <div className="space-y-3">
              <button
                onClick={() => setOpenOutfitId(isOpen ? null : outfit.id)}
                className="w-full px-4 py-2 rounded-2xl bg-slate-100 dark:bg-slate-900 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-800 transition-all"
              >
                {isOpen ? 'Hide outfit details' : 'View saved outfit'}
              </button>

              {isOpen && (
                <div className="rounded-3xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/40 p-4 space-y-3 text-xs text-slate-600 dark:text-slate-300">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-slate-400">Top</span>
                      <p className="mt-1 font-semibold text-slate-900 dark:text-white">{outfit.top || 'Not specified'}</p>
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-slate-400">Bottom</span>
                      <p className="mt-1 font-semibold text-slate-900 dark:text-white">{outfit.bottom || 'Not specified'}</p>
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-slate-400">Shoes</span>
                      <p className="mt-1 font-semibold text-slate-900 dark:text-white">{outfit.shoes || 'Not specified'}</p>
                    </div>
                    <div>
                      <span className="block text-[10px] uppercase tracking-wider text-slate-400">Accessories</span>
                      <p className="mt-1 font-semibold text-slate-900 dark:text-white">{outfit.accessories || 'Not specified'}</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
              <span className="flex items-center space-x-1 font-bold text-brand-600 dark:text-brand-400">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Harmony {outfit.style_score}%</span>
              </span>
              <span>{new Date(outfit.created_at).toLocaleDateString()}</span>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default SavedOutfitsGrid;
