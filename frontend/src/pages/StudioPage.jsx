import React, { useState } from 'react';
import { Navbar } from '../components/common/Navbar';
import { Sidebar } from '../components/common/Sidebar';
import { OutfitCanvas } from '../components/outfits/OutfitCanvas';
import { SavedOutfitsGrid } from '../components/outfits/SavedOutfitsGrid';
import { Layers, Bookmark } from 'lucide-react';

export const StudioPage = () => {
  const [activeTab, setActiveTab] = useState('canvas');
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleOutfitSaved = () => {
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0B0F17] text-slate-900 dark:text-slate-100">
      <Navbar />

      <div className="flex">
        <Sidebar />

        <main className="flex-1 p-6 sm:p-8 max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white font-sans">Outfit Studio & Lookbook</h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Compose custom mix & match outfits or manage your saved lookbook collections.
              </p>
            </div>

            <div className="flex items-center space-x-2 glass-panel p-1 rounded-2xl border border-slate-200 dark:border-slate-800">
              <button
                onClick={() => setActiveTab('canvas')}
                className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition-all ${
                  activeTab === 'canvas'
                    ? 'bg-brand-600 text-white shadow-glow'
                    : 'text-slate-600 dark:text-slate-300 hover:text-brand-500'
                }`}
              >
                <Layers className="w-4 h-4" />
                <span>Mix & Match Canvas</span>
              </button>

              <button
                onClick={() => setActiveTab('saved')}
                className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition-all ${
                  activeTab === 'saved'
                    ? 'bg-brand-600 text-white shadow-glow'
                    : 'text-slate-600 dark:text-slate-300 hover:text-brand-500'
                }`}
              >
                <Bookmark className="w-4 h-4" />
                <span>Saved Lookbook</span>
              </button>
            </div>
          </div>

          {activeTab === 'canvas' ? (
            <OutfitCanvas onOutfitSaved={handleOutfitSaved} />
          ) : (
            <SavedOutfitsGrid refreshTrigger={refreshTrigger} />
          )}
        </main>
      </div>
    </div>
  );
};

export default StudioPage;
