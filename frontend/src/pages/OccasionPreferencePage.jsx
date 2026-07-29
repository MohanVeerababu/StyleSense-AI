import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Navbar } from '../components/common/Navbar';
import { useAuth } from '../context/AuthContext';
import { Sparkles, Calendar, Check, ArrowRight, AlertCircle } from 'lucide-react';
import { SINGLE_OCCASION_OPTIONS } from '../utils/constants';

export const OccasionPreferencePage = () => {
  const { user, completeProfile } = useAuth();
  const navigate = useNavigate();

  // Allow ONLY ONE selection
  const [selectedOccasion, setSelectedOccasion] = useState(
    user?.selected_occasion || SINGLE_OCCASION_OPTIONS[0].id
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const handleSelect = (id) => {
    setSelectedOccasion(id);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!selectedOccasion) {
      setError('Please select an occasion.');
      return;
    }

    setSaving(true);
    try {
      // Save single selected occasion into PostgreSQL database
      await completeProfile({
        selected_occasion: selectedOccasion,
        preferred_occasions: selectedOccasion,
        is_profile_completed: true
      });

      // Redirect user directly to AI Recommendation engine with auto-curate enabled
      navigate(`/stylist?occasion=${encodeURIComponent(selectedOccasion)}&auto=true`);
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to save occasion into database.');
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
            <span>Profile Setup • Final Step</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight font-sans">
            Select Your Target Occasion
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2">
            Choose the specific event you want AI outfit recommendations for. (Single choice)
          </p>
        </div>

        {error && (
          <div className="mb-6 p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200/60 dark:border-rose-900/60 flex items-center space-x-3 text-rose-600 dark:text-rose-400 text-xs font-medium max-w-2xl mx-auto">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="bg-white/90 dark:bg-[#131927]/90 backdrop-blur-2xl rounded-3xl p-6 sm:p-10 shadow-2xl border border-slate-100 dark:border-slate-800/80 space-y-8">
          
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400 flex items-center space-x-2">
                <Calendar className="w-4 h-4" />
                <span>Choose 1 Occasion for AI Stylist</span>
              </h3>
              <span className="text-[11px] font-semibold text-slate-400">
                Selected: <span className="text-brand-500 font-bold">{selectedOccasion}</span>
              </span>
            </div>

            {/* 11 Occasions Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3.5">
              {SINGLE_OCCASION_OPTIONS.map((occ) => {
                const isSelected = selectedOccasion === occ.id;
                return (
                  <div
                    key={occ.id}
                    onClick={() => handleSelect(occ.id)}
                    className={`group relative p-4 rounded-2xl cursor-pointer border transition-all duration-200 flex flex-col justify-between ${
                      isSelected
                        ? 'bg-brand-500/10 border-brand-500 ring-2 ring-brand-500 shadow-glow'
                        : 'bg-slate-50/80 dark:bg-slate-900/80 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <h4 className="font-bold text-sm text-slate-900 dark:text-white">{occ.label}</h4>
                      <div className={`w-4 h-4 rounded-full flex items-center justify-center transition-colors ${
                        isSelected ? 'bg-brand-500 text-white' : 'border border-slate-300 dark:border-slate-700'
                      }`}>
                        {isSelected && <Check className="w-3 h-3" />}
                      </div>
                    </div>
                    <p className="text-[10px] text-slate-500 dark:text-slate-400 line-clamp-2">
                      {occ.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-4 flex items-center justify-between border-t border-slate-100 dark:border-slate-800">
            <button
              type="button"
              onClick={() => navigate('/style-preference')}
              className="px-6 py-3 rounded-full text-slate-600 dark:text-slate-300 font-semibold text-sm hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              Back to Style Preferences
            </button>

            <button
              type="submit"
              disabled={saving}
              className="px-10 py-4 rounded-full text-white bg-gradient-to-r from-brand-600 via-brand-500 to-amber-500 hover:from-brand-500 hover:to-amber-400 font-bold text-sm shadow-glow flex items-center space-x-2 transition-all disabled:opacity-50"
            >
              <Sparkles className="w-4 h-4" />
              <span>{saving ? 'Generating Recommendation...' : 'Generate AI Outfit Recommendation'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

        </form>
      </main>
    </div>
  );
};

export default OccasionPreferencePage;
