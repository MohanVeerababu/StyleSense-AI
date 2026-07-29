import React, { useState } from 'react';
import { Navbar } from '../components/common/Navbar';
import { Sidebar } from '../components/common/Sidebar';
import { useAuth } from '../context/AuthContext';
import { VIBES, BODY_SHAPES, COLOR_PALETTES } from '../utils/constants';
import { User, Sparkles, Save, Check } from 'lucide-react';

export const ProfilePage = () => {
  const { user, updateProfile } = useAuth();

  const [formData, setFormData] = useState({
    full_name: user?.full_name || '',
    preferred_style: user?.preferred_style || 'Casual Minimalist',
    body_shape: user?.body_shape || 'Hourglass',
    color_palette: user?.color_palette || 'Neutral Warm',
  });

  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(false);

    try {
      await updateProfile(formData);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3000);
    } catch (err) {
      console.error("Failed to update profile", err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0B0F17] text-slate-900 dark:text-slate-100">
      <Navbar />

      <div className="flex">
        <Sidebar />

        <main className="flex-1 p-6 sm:p-8 max-w-4xl mx-auto space-y-8">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 dark:text-white font-sans">Style Profile & AI Preferences</h1>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
              Customize your body ratio, favorite aesthetic vibes, and color palette priorities.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 space-y-6">
            <div className="flex items-center space-x-4 pb-6 border-b border-slate-100 dark:border-slate-800">
              <img
                src={user?.avatar_url || "https://api.dicebear.com/7.x/avataaars/svg?seed=user"}
                alt={user?.full_name || "User"}
                className="w-16 h-16 rounded-full border-2 border-brand-500 object-cover"
              />
              <div>
                <h3 className="font-bold text-lg text-slate-900 dark:text-white">{user?.email}</h3>
                <span className="text-xs text-brand-500 font-semibold">Active AI Subscription</span>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  value={formData.full_name}
                  onChange={(e) => setFormData({ ...formData, full_name: e.target.value })}
                  className="w-full py-3 px-4 rounded-xl bg-slate-50 dark:bg-dark-accent border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                    Primary Aesthetic Vibe
                  </label>
                  <select
                    value={formData.preferred_style}
                    onChange={(e) => setFormData({ ...formData, preferred_style: e.target.value })}
                    className="w-full py-2.5 px-3 rounded-xl bg-slate-50 dark:bg-dark-accent border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-brand-500"
                  >
                    {VIBES.map(v => <option key={v} value={v}>{v}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                    Body Silhouette
                  </label>
                  <select
                    value={formData.body_shape}
                    onChange={(e) => setFormData({ ...formData, body_shape: e.target.value })}
                    className="w-full py-2.5 px-3 rounded-xl bg-slate-50 dark:bg-dark-accent border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-brand-500"
                  >
                    {BODY_SHAPES.map(b => <option key={b} value={b}>{b}</option>)}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
                    Color Palette Priority
                  </label>
                  <select
                    value={formData.color_palette}
                    onChange={(e) => setFormData({ ...formData, color_palette: e.target.value })}
                    className="w-full py-2.5 px-3 rounded-xl bg-slate-50 dark:bg-dark-accent border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-brand-500"
                  >
                    {COLOR_PALETTES.map(p => <option key={p} value={p}>{p}</option>)}
                  </select>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={saving}
              className="w-full py-3.5 px-4 rounded-xl text-white bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-500 hover:to-brand-400 font-semibold text-sm shadow-glow flex items-center justify-center space-x-2 transition-all disabled:opacity-50"
            >
              {success ? <Check className="w-4 h-4 text-emerald-300" /> : <Save className="w-4 h-4" />}
              <span>{success ? 'Preferences Updated!' : 'Save Style Settings'}</span>
            </button>
          </form>
        </main>
      </div>
    </div>
  );
};

export default ProfilePage;
