import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Navbar } from '../components/common/Navbar';
import { useAuth } from '../context/AuthContext';
import { Sparkles, Palette, Check, ArrowRight, AlertCircle, Shirt } from 'lucide-react';
import {
  MALE_STYLE_CATEGORIES,
  FEMALE_STYLE_CATEGORIES,
  FAVORITE_COLOR_SWATCHES
} from '../utils/constants';

export const StylePreferencePage = () => {
  const { user, updateProfile } = useAuth();
  const navigate = useNavigate();

  // Determine dynamic category list based on user's saved gender
  const userGender = (user?.gender || 'Female').toLowerCase();
  
  let availableCategories = FEMALE_STYLE_CATEGORIES;
  if (userGender.includes('male') && !userGender.includes('fe')) {
    availableCategories = MALE_STYLE_CATEGORIES;
  } else if (userGender.includes('non-binary') || userGender.includes('prefer')) {
    // Combine unique categories for non-binary options
    availableCategories = [
      ...MALE_STYLE_CATEGORIES,
      ...FEMALE_STYLE_CATEGORIES.filter(f => !MALE_STYLE_CATEGORIES.some(m => m.id === f.id))
    ];
  }

  // Parse existing multi-select values or set default selection
  const initialStyles = user?.style_preferences
    ? user.style_preferences.split(',').map(s => s.trim()).filter(Boolean)
    : [availableCategories[0].id];

  const initialColors = user?.favorite_colors
    ? user.favorite_colors.split(',').map(c => c.trim()).filter(Boolean)
    : ['Obsidian Black', 'Oatmeal Cream'];

  const [selectedStyles, setSelectedStyles] = useState(initialStyles);
  const [selectedColors, setSelectedColors] = useState(initialColors);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  // Toggle selection in array helper
  const toggleStyle = (styleId) => {
    if (selectedStyles.includes(styleId)) {
      if (selectedStyles.length === 1) return; // Keep at least 1
      setSelectedStyles(selectedStyles.filter(s => s !== styleId));
    } else {
      setSelectedStyles([...selectedStyles, styleId]);
    }
  };

  const toggleColor = (colorName) => {
    if (selectedColors.includes(colorName)) {
      if (selectedColors.length === 1) return; // Keep at least 1
      setSelectedColors(selectedColors.filter(c => c !== colorName));
    } else {
      setSelectedColors([...selectedColors, colorName]);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setError('');

    if (selectedStyles.length === 0) {
      setError('Please select at least one style preference.');
      return;
    }

    if (selectedColors.length === 0) {
      setError('Please select at least one favorite color.');
      return;
    }

    setSaving(true);
    try {
      await updateProfile({
        style_preferences: selectedStyles.join(', '),
        favorite_colors: selectedColors.join(', '),
        preferred_style: selectedStyles.join(' & '),
      });

      // Redirect to Occasion Preference page as requested
      navigate('/occasion-preference');
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to save style preferences into database.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0B0F17] text-slate-900 dark:text-slate-100 flex flex-col">
      <Navbar />

      <main className="flex-1 max-w-4xl mx-auto w-full px-4 sm:px-6 py-10">
        {/* Header Title */}
        <div className="text-center max-w-xl mx-auto mb-10">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400 text-xs font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Profile Setup • Step 2 of 3</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight font-sans">
            Style & Color Preferences
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2">
            Tailored for <span className="font-semibold text-brand-600 dark:text-brand-400 capitalize">{user?.gender || 'your silhouette'}</span>. Select all style genres and favorite colors you love to wear.
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200/60 dark:border-rose-900/60 flex items-center space-x-3 text-rose-600 dark:text-rose-400 text-xs font-medium max-w-2xl mx-auto">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSave} className="bg-white/90 dark:bg-[#131927]/90 backdrop-blur-2xl rounded-3xl p-6 sm:p-10 shadow-2xl border border-slate-100 dark:border-slate-800/80 space-y-10">
          
          {/* Section 1: Dynamic Gender-Based Style Categories (Multiple Selections) */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400 flex items-center space-x-2">
                <Shirt className="w-4 h-4" />
                <span>Preferred Style Genres (Select Multiple)</span>
              </h3>
              <span className="text-[11px] font-semibold text-slate-400">
                {selectedStyles.length} selected
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {availableCategories.map((cat) => {
                const isSelected = selectedStyles.includes(cat.id);
                return (
                  <div
                    key={cat.id}
                    onClick={() => toggleStyle(cat.id)}
                    className={`group relative p-5 rounded-2xl cursor-pointer border transition-all duration-200 ${
                      isSelected
                        ? 'bg-brand-500/10 border-brand-500 ring-2 ring-brand-500 shadow-glow'
                        : 'bg-slate-50/80 dark:bg-slate-900/80 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <h4 className="font-bold text-sm text-slate-900 dark:text-white">{cat.label}</h4>
                      <div className={`w-5 h-5 rounded-md flex items-center justify-center transition-colors ${
                        isSelected ? 'bg-brand-500 text-white' : 'border border-slate-300 dark:border-slate-700'
                      }`}>
                        {isSelected && <Check className="w-3.5 h-3.5" />}
                      </div>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-relaxed">
                      {cat.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="border-t border-slate-100 dark:border-slate-800" />

          {/* Section 2: Favorite Color Swatches (Multiple Selections) */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-amber-500 flex items-center space-x-2">
                <Palette className="w-4 h-4" />
                <span>Favorite Colors (Select Multiple)</span>
              </h3>
              <span className="text-[11px] font-semibold text-slate-400">
                {selectedColors.length} selected
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {FAVORITE_COLOR_SWATCHES.map((col) => {
                const isSelected = selectedColors.includes(col.name);
                return (
                  <div
                    key={col.name}
                    onClick={() => toggleColor(col.name)}
                    className={`p-3.5 rounded-2xl cursor-pointer border flex items-center space-x-3 transition-all duration-200 ${
                      isSelected
                        ? 'bg-amber-500/10 border-amber-500 ring-2 ring-amber-500 shadow-glow-gold'
                        : 'bg-slate-50/80 dark:bg-slate-900/80 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <span
                      className="w-7 h-7 rounded-full border border-white/20 shadow-sm flex-shrink-0"
                      style={{ backgroundColor: col.hex }}
                    />
                    <div className="flex-1 min-w-0">
                      <h5 className="font-semibold text-xs text-slate-900 dark:text-white truncate">{col.name}</h5>
                    </div>
                    {isSelected && <Check className="w-4 h-4 text-amber-500 flex-shrink-0" />}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="pt-4 flex items-center justify-between border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={() => navigate('/profile-setup')}
              className="px-6 py-3 rounded-full text-slate-600 dark:text-slate-300 font-semibold text-sm hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Back to Measurements
            </button>

            <button
              type="submit"
              disabled={saving}
              className="px-10 py-4 rounded-full text-white bg-slate-900 dark:bg-white dark:text-slate-900 hover:bg-slate-800 font-bold text-sm shadow-lg flex items-center space-x-2 transition-all disabled:opacity-50"
            >
              <span>{saving ? 'Saving to Database...' : 'Save & Continue to Occasions'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </form>
      </main>
    </div>
  );
};

export default StylePreferencePage;
