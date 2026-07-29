import React, { useState } from 'react';
import { Layers, Plus, Trash2, Save, Sparkles, Check } from 'lucide-react';
import { useWardrobe } from '../../context/WardrobeContext';
import { stylistService } from '../../services/stylistService';

export const OutfitCanvas = ({ onOutfitSaved }) => {
  const { allItems } = useWardrobe();
  const [selectedItems, setSelectedItems] = useState([]);
  const [outfitTitle, setOutfitTitle] = useState('My Custom Silhouette');
  const [occasion, setOccasion] = useState('Smart Casual');
  const [saving, setSaving] = useState(false);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const toggleItem = (item) => {
    if (selectedItems.some(i => i.id === item.id)) {
      setSelectedItems(selectedItems.filter(i => i.id !== item.id));
    } else {
      setSelectedItems([...selectedItems, item]);
    }
  };

  const calculateScore = () => {
    if (selectedItems.length === 0) return 0;
    const base = 85 + (selectedItems.length * 3);
    return Math.min(base, 98);
  };

  const handleSave = async () => {
    if (selectedItems.length === 0) return;
    setSaving(true);

    const itemIdsStr = selectedItems.map(i => i.id).join(',');
    const topItem = selectedItems.find(i => i.category?.toLowerCase().includes('top'));
    const bottomItem = selectedItems.find(i => i.category?.toLowerCase().includes('bottom'));
    const shoeItem = selectedItems.find(i => i.category?.toLowerCase().includes('shoe'));
    const accessoryItems = selectedItems.filter(i => i.category?.toLowerCase().includes('accessory') || i.category?.toLowerCase().includes('watch') || i.category?.toLowerCase().includes('bag'));

    try {
      await stylistService.saveOutfit({
        title: outfitTitle || 'My Custom Silhouette',
        description: `Hand-selected mix & match ensemble featuring ${selectedItems.length} curated pieces.`,
        occasion,
        style_score: calculateScore(),
        top: topItem?.title || '',
        bottom: bottomItem?.title || '',
        shoes: shoeItem?.title || '',
        accessories: accessoryItems.map(i => i.title).join(', '),
        item_ids: itemIdsStr,
        ai_feedback: 'Custom user studio creation with high visual balance.'
      });
      setSavedSuccess(true);
      if (onOutfitSaved) onOutfitSaved();
      setTimeout(() => setSavedSuccess(false), 3000);
    } catch (err) {
      console.error("Failed to save outfit", err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Left Canvas Work Area */}
      <div className="lg:col-span-2 glass-card rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div>
            <input
              type="text"
              value={outfitTitle}
              onChange={(e) => setOutfitTitle(e.target.value)}
              className="text-xl font-bold bg-transparent border-b border-transparent hover:border-slate-300 focus:border-brand-500 text-slate-900 dark:text-white focus:outline-none py-1"
            />
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Select garments from your closet panel to compose a look
            </p>
          </div>

          <div className="flex items-center space-x-3">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-500 flex items-center space-x-1">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Score: {calculateScore()}%</span>
            </span>

            <button
              onClick={handleSave}
              disabled={saving || selectedItems.length === 0}
              className="px-5 py-2.5 rounded-xl font-semibold text-sm text-white bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-500 hover:to-brand-400 shadow-glow flex items-center space-x-2 disabled:opacity-50"
            >
              {savedSuccess ? <Check className="w-4 h-4 text-emerald-300" /> : <Save className="w-4 h-4" />}
              <span>{savedSuccess ? 'Saved!' : 'Save Look'}</span>
            </button>
          </div>
        </div>

        {/* Selected Items Drop Canvas */}
        {selectedItems.length === 0 ? (
          <div className="py-20 text-center border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-2xl p-6">
            <Layers className="w-10 h-10 text-slate-400 mx-auto mb-3" />
            <h4 className="font-semibold text-slate-700 dark:text-slate-300">Canvas is currently empty</h4>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Click any item from the right panel to add it to your studio mix.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {selectedItems.map((item) => (
              <div key={item.id} className="relative group glass-card rounded-xl overflow-hidden p-3 border border-slate-200 dark:border-slate-800">
                <img src={item.image_url} alt={item.title} className="h-40 w-full object-cover rounded-lg mb-2" />
                <h5 className="font-semibold text-xs text-slate-900 dark:text-white line-clamp-1">{item.title}</h5>
                <span className="text-[10px] text-slate-500 dark:text-slate-400">{item.category}</span>
                <button
                  onClick={() => toggleItem(item)}
                  className="absolute top-2 right-2 p-1.5 rounded-lg bg-rose-500 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Right Wardrobe Picker Drawer */}
      <div className="glass-card rounded-3xl p-6 border border-slate-200 dark:border-slate-800 h-[650px] flex flex-col">
        <h4 className="font-bold text-slate-900 dark:text-white mb-3 text-base flex items-center justify-between">
          <span>Garment Picker</span>
          <span className="text-xs text-slate-400 font-normal">{allItems.length} available</span>
        </h4>

        <div className="flex-1 overflow-y-auto space-y-3 pr-1">
          {allItems.map((item) => {
            const isSelected = selectedItems.some(i => i.id === item.id);
            return (
              <div
                key={item.id}
                onClick={() => toggleItem(item)}
                className={`flex items-center justify-between p-2.5 rounded-xl cursor-pointer border transition-all ${
                  isSelected
                    ? 'bg-brand-500/10 border-brand-500'
                    : 'bg-slate-50 dark:bg-dark-accent border-slate-200 dark:border-slate-800 hover:border-slate-300'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <img src={item.image_url} alt={item.title} className="w-12 h-12 rounded-lg object-cover" />
                  <div>
                    <h5 className="font-semibold text-xs text-slate-900 dark:text-white line-clamp-1">{item.title}</h5>
                    <span className="text-[10px] text-slate-500 dark:text-slate-400">{item.color} • {item.category}</span>
                  </div>
                </div>

                <div className={`p-1.5 rounded-lg ${isSelected ? 'bg-brand-500 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-600'}`}>
                  {isSelected ? <Check className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default OutfitCanvas;
