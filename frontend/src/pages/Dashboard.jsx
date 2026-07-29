import React, { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Navbar } from '../components/common/Navbar';
import { Sidebar } from '../components/common/Sidebar';
import { AIOutfitGenerator } from '../components/stylist/AIOutfitGenerator';
import { SavedOutfitsGrid } from '../components/outfits/SavedOutfitsGrid';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { stylistService } from '../services/stylistService';
import { 
  Sparkles, 
  Bookmark, 
  Clock, 
  User, 
  Settings, 
  Menu, 
  Moon, 
  Sun, 
  Ruler, 
  Shirt, 
  ShieldCheck, 
  DollarSign, 
  Heart,
  ChevronRight,
  Sliders,
  Check,
  TrendingUp,
  Target
} from 'lucide-react';

export const Dashboard = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') || 'todays-outfit';

  const [activeTab, setActiveTab] = useState(initialTab);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user, updateProfile } = useAuth();
  const { isDark, toggleTheme } = useTheme();

  // Recommendation history state
  const [historyItems, setHistoryItems] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(false);

  // Profile Form Edit State
  const [profileData, setProfileData] = useState({
    budget: user?.budget || 'Mid-Range (Contemporary Quality)',
    preferred_style: user?.preferred_style || 'Minimalist Luxury',
    body_shape: user?.body_shape || 'Hourglass'
  });
  const [profileSuccess, setProfileSuccess] = useState('');

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    setSearchParams({ tab: tabId });
  };

  // Fetch recommendation history when entering history tab
  useEffect(() => {
    if (activeTab === 'history') {
      fetchHistory();
    }
  }, [activeTab]);

  const fetchHistory = async () => {
    setLoadingHistory(true);
    try {
      const data = await stylistService.getSavedOutfits();
      setHistoryItems(data || []);
    } catch (err) {
      console.error("Failed to load recommendation history", err);
    } finally {
      setLoadingHistory(false);
    }
  };

  const handleSaveSettings = async (e) => {
    e.preventDefault();
    setProfileSuccess('');
    try {
      await updateProfile(profileData);
      setProfileSuccess('Settings updated successfully!');
    } catch (err) {
      console.error("Failed to update settings", err);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0B0F17] text-slate-900 dark:text-slate-100 flex flex-col">
      {/* Top Navbar */}
      <Navbar />

      <div className="flex-1 flex">
        {/* Modern Sidebar */}
        <Sidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
          activeTab={activeTab}
          setActiveTab={handleTabChange}
        />

        {/* Main Content Area */}
        <main className="flex-1 lg:pl-72 w-full transition-all duration-300">
          
          {/* Top Sub-Header & Mobile Menu Toggle */}
          <div className="sticky top-16 z-20 bg-white/80 dark:bg-[#0B0F17]/80 backdrop-blur-xl border-b border-slate-200/80 dark:border-slate-800/80 px-4 sm:px-8 py-4 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setSidebarOpen(true)}
                className="lg:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                <Menu className="w-5 h-5" />
              </button>
              
              <div>
                <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white capitalize tracking-tight font-sans">
                  {activeTab.replace('-', ' ')}
                </h1>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Welcome back, <span className="text-brand-500 font-bold">{user?.full_name || 'User'}</span>
                </p>
              </div>
            </div>

            {/* Quick Section Switcher Pill Badges */}
            <div className="hidden sm:flex items-center space-x-1.5 bg-slate-100 dark:bg-slate-900 p-1.5 rounded-full border border-slate-200/60 dark:border-slate-800/60 text-xs">
              {[
                { id: 'todays-outfit', label: "Today's Look" },
                { id: 'saved-outfits', label: 'Saved' },
                { id: 'history', label: 'History' },
                { id: 'profile', label: 'Profile' },
                { id: 'settings', label: 'Settings' }
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  className={`px-3.5 py-1.5 rounded-full font-bold text-xs transition-all ${
                    activeTab === tab.id
                      ? 'bg-white dark:bg-slate-800 text-brand-600 dark:text-brand-400 shadow-sm'
                      : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="max-w-6xl mx-auto px-4 sm:px-8 py-8 space-y-8">
            
            {/* SECTION 1: TODAY'S OUTFIT */}
            {activeTab === 'todays-outfit' && (
              <div className="space-y-6">
                <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
                  <div className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800">
                    <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brand-500">Daily Style Brief</p>
                        <h2 className="mt-2 text-2xl font-bold text-slate-900 dark:text-white">Your outfit is ready for today.</h2>
                        <p className="mt-2 max-w-2xl text-sm text-slate-500 dark:text-slate-400">
                          Curated around your style profile, wardrobe pieces, and the latest recommendation flow.
                        </p>
                      </div>
                      <button
                        onClick={() => handleTabChange('saved-outfits')}
                        className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-4 py-2 text-sm font-semibold text-white shadow-glow transition hover:bg-brand-600"
                      >
                        View Saved Looks
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="mt-6 grid gap-3 sm:grid-cols-3">
                      <div className="rounded-2xl border border-slate-200/70 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-900/60">
                        <div className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
                          <Target className="h-4 w-4 text-brand-500" />
                          Style focus
                        </div>
                        <p className="mt-2 text-lg font-bold text-slate-900 dark:text-white">Smart polish</p>
                      </div>
                      <div className="rounded-2xl border border-slate-200/70 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-900/60">
                        <div className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
                          <TrendingUp className="h-4 w-4 text-emerald-500" />
                          Confidence
                        </div>
                        <p className="mt-2 text-lg font-bold text-slate-900 dark:text-white">97% fit</p>
                      </div>
                      <div className="rounded-2xl border border-slate-200/70 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-900/60">
                        <div className="flex items-center gap-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
                          <Heart className="h-4 w-4 text-rose-500" />
                          Wardrobe match
                        </div>
                        <p className="mt-2 text-lg font-bold text-slate-900 dark:text-white">4 ready pieces</p>
                      </div>
                    </div>
                  </div>

                  <div className="glass-card rounded-3xl border border-slate-200 dark:border-slate-800 p-6">
                    <p className="text-xs font-semibold uppercase tracking-[0.28em] text-slate-400">Quick access</p>
                    <div className="mt-4 space-y-3">
                      <button
                        onClick={() => handleTabChange('history')}
                        className="flex w-full items-center justify-between rounded-2xl border border-slate-200/70 bg-slate-50/80 px-4 py-3 text-left text-sm font-semibold text-slate-700 transition hover:border-brand-500/40 hover:bg-brand-500/5 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300"
                      >
                        <span>Review history</span>
                        <ChevronRight className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleTabChange('profile')}
                        className="flex w-full items-center justify-between rounded-2xl border border-slate-200/70 bg-slate-50/80 px-4 py-3 text-left text-sm font-semibold text-slate-700 transition hover:border-brand-500/40 hover:bg-brand-500/5 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300"
                      >
                        <span>Update profile</span>
                        <ChevronRight className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleTabChange('settings')}
                        className="flex w-full items-center justify-between rounded-2xl border border-slate-200/70 bg-slate-50/80 px-4 py-3 text-left text-sm font-semibold text-slate-700 transition hover:border-brand-500/40 hover:bg-brand-500/5 dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-300"
                      >
                        <span>Adjust preferences</span>
                        <ChevronRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>

                <AIOutfitGenerator />
              </div>
            )}

            {/* SECTION 2: SAVED OUTFITS */}
            {activeTab === 'saved-outfits' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">Your Saved Lookbook</h2>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Outfits you've favorited & bookmarked</p>
                  </div>
                </div>
                <SavedOutfitsGrid />
              </div>
            )}

            {/* SECTION 3: RECOMMENDATION HISTORY */}
            {activeTab === 'history' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">Recommendation History</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Previously generated AI outfit suggestions</p>
                </div>

                {loadingHistory ? (
                  <div className="glass-card rounded-3xl p-12 text-center border border-slate-200 dark:border-slate-800 space-y-3 animate-pulse">
                    <Clock className="w-8 h-8 text-brand-500 animate-spin mx-auto" />
                    <p className="text-xs text-slate-400">Loading your recommendation history...</p>
                  </div>
                ) : historyItems.length === 0 ? (
                  <div className="glass-card rounded-3xl p-12 text-center border border-slate-200 dark:border-slate-800 space-y-4">
                    <Clock className="w-12 h-12 text-slate-300 dark:text-slate-700 mx-auto" />
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">No Recommendation History Yet</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto">
                      Generate your first outfit on "Today's Outfit" tab to start building your style history.
                    </p>
                    <button
                      onClick={() => handleTabChange('todays-outfit')}
                      className="px-6 py-2.5 rounded-full bg-brand-500 text-white font-bold text-xs shadow-glow"
                    >
                      Generate Today's Outfit
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {historyItems.map((item, idx) => (
                      <div key={item.id || idx} className="glass-card rounded-3xl p-6 border border-slate-200 dark:border-slate-800 space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="px-3 py-1 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400 text-xs font-bold uppercase">
                            {item.occasion || 'Office'}
                          </span>
                          <span className="text-[11px] font-semibold text-slate-400">
                            Score: <strong className="text-emerald-500">{item.style_score || 95}%</strong>
                          </span>
                        </div>

                        <h3 className="text-base font-bold text-slate-900 dark:text-white">{item.title}</h3>
                        <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2">{item.description}</p>
                        
                        {item.ai_feedback && (
                          <div className="p-3 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-100 dark:border-slate-800 text-[11px] text-slate-600 dark:text-slate-300">
                            <strong>Rationale:</strong> {item.ai_feedback}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* SECTION 4: PROFILE & MEASUREMENTS */}
            {activeTab === 'profile' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">Profile & Physical Attributes</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Your body shape, skin tone & size measurements</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="glass-card rounded-2xl p-5 border border-slate-200 dark:border-slate-800">
                    <span className="text-xs text-slate-400 font-semibold block uppercase">Height</span>
                    <span className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1 block">
                      {user?.height_cm || 172} <span className="text-xs font-normal text-slate-400">cm</span>
                    </span>
                  </div>

                  <div className="glass-card rounded-2xl p-5 border border-slate-200 dark:border-slate-800">
                    <span className="text-xs text-slate-400 font-semibold block uppercase">Weight</span>
                    <span className="text-2xl font-extrabold text-slate-900 dark:text-white mt-1 block">
                      {user?.weight_kg || 68} <span className="text-xs font-normal text-slate-400">kg</span>
                    </span>
                  </div>

                  <div className="glass-card rounded-2xl p-5 border border-slate-200 dark:border-slate-800">
                    <span className="text-xs text-slate-400 font-semibold block uppercase">Skin Tone</span>
                    <span className="text-lg font-bold text-brand-500 mt-1 block">
                      {user?.skin_tone || 'Warm Ivory'}
                    </span>
                  </div>

                  <div className="glass-card rounded-2xl p-5 border border-slate-200 dark:border-slate-800">
                    <span className="text-xs text-slate-400 font-semibold block uppercase">Body Shape</span>
                    <span className="text-lg font-bold text-amber-500 mt-1 block">
                      {user?.body_shape || 'Hourglass'}
                    </span>
                  </div>
                </div>

                {/* Sizing Grid */}
                <div className="glass-card rounded-3xl p-6 border border-slate-200 dark:border-slate-800 space-y-4">
                  <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">Garment Size Summary</h3>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/60">
                      <span className="text-xs text-slate-400 block font-semibold">Shirt / Top Size</span>
                      <span className="text-xl font-bold text-slate-900 dark:text-white mt-1 block">{user?.shirt_size || 'M'}</span>
                    </div>

                    <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/60">
                      <span className="text-xs text-slate-400 block font-semibold">Pant / Bottom Size</span>
                      <span className="text-xl font-bold text-slate-900 dark:text-white mt-1 block">{user?.pant_size || '32'}</span>
                    </div>

                    <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/60">
                      <span className="text-xs text-slate-400 block font-semibold">Shoe Size</span>
                      <span className="text-xl font-bold text-slate-900 dark:text-white mt-1 block">{user?.shoe_size || 'US 9 / EU 42'}</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SECTION 5: SETTINGS & DARK MODE */}
            {activeTab === 'settings' && (
              <div className="space-y-6">
                <div>
                  <h2 className="text-xl font-bold text-slate-900 dark:text-white">Settings & Preferences</h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Configure theme, budget tier, and account settings</p>
                </div>

                {profileSuccess && (
                  <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 text-emerald-600 dark:text-emerald-400 text-xs font-bold flex items-center space-x-2">
                    <Check className="w-4 h-4" />
                    <span>{profileSuccess}</span>
                  </div>
                )}

                <form onSubmit={handleSaveSettings} className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 space-y-6">
                  
                  {/* Theme Switcher Setting */}
                  <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/60">
                    <div>
                      <h4 className="font-bold text-sm text-slate-900 dark:text-white">Appearance Theme</h4>
                      <p className="text-xs text-slate-500 dark:text-slate-400">Switch between dark mode and light mode aesthetics</p>
                    </div>

                    <button
                      type="button"
                      onClick={toggleTheme}
                      className="px-5 py-2.5 rounded-full bg-slate-900 dark:bg-white text-white dark:text-slate-900 font-bold text-xs shadow-md flex items-center space-x-2"
                    >
                      {isDark ? <Moon className="w-4 h-4 text-brand-400" /> : <Sun className="w-4 h-4 text-amber-500" />}
                      <span>{isDark ? 'Dark Mode' : 'Light Mode'}</span>
                    </button>
                  </div>

                  {/* Preferred Style */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">
                      Preferred Style Aesthetic
                    </label>
                    <select
                      value={profileData.preferred_style}
                      onChange={(e) => setProfileData({ ...profileData, preferred_style: e.target.value })}
                      className="w-full py-3 px-4 rounded-xl bg-slate-50 dark:bg-dark-accent border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none"
                    >
                      <option value="Minimalist Luxury">Minimalist Luxury</option>
                      <option value="Contemporary Chic">Contemporary Chic</option>
                      <option value="Streetwear Oversized">Streetwear Oversized</option>
                      <option value="Monochromatic Architecture">Monochromatic Architecture</option>
                      <option value="Old Money Aesthetic">Old Money Aesthetic</option>
                    </select>
                  </div>

                  {/* Budget Preference */}
                  <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-2">
                      Target Shopping Budget Tier
                    </label>
                    <select
                      value={profileData.budget}
                      onChange={(e) => setProfileData({ ...profileData, budget: e.target.value })}
                      className="w-full py-3 px-4 rounded-xl bg-slate-50 dark:bg-dark-accent border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none"
                    >
                      <option value="Budget-Friendly (Essential Essentials)">Budget-Friendly (Essential Essentials)</option>
                      <option value="Mid-Range (Contemporary Quality)">Mid-Range (Contemporary Quality)</option>
                      <option value="High-End / Luxury (Designer Tailored)">High-End / Luxury (Designer Tailored)</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="px-8 py-3 rounded-full text-white bg-brand-500 hover:bg-brand-600 font-bold text-xs shadow-glow transition-all"
                  >
                    Save Preference Settings
                  </button>
                </form>
              </div>
            )}

          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
