import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Shirt, Wand2, Shield, ArrowRight, Zap, Palette, Heart } from 'lucide-react';
import { Navbar } from '../components/common/Navbar';

export const Home = () => {
  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0B0F17] text-slate-900 dark:text-slate-100 flex flex-col">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-20 pb-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden text-center">
        {/* Glow backdrop */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-brand-500/20 dark:bg-brand-600/30 blur-[120px] rounded-full pointer-events-none" />

        <div className="inline-flex items-center space-x-2 px-4 py-2 rounded-full glass-panel border border-brand-500/30 text-brand-600 dark:text-brand-300 text-xs font-bold uppercase tracking-wider mb-8 animate-fade-in">
          <Sparkles className="w-4 h-4 text-amber-400" />
          <span>Next-Generation AI Personal Fashion Assistant</span>
        </div>

        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight font-sans max-w-4xl mx-auto leading-[1.1]">
          Elevate Your Style with{' '}
          <span className="bg-gradient-to-r from-brand-600 via-brand-400 to-amber-400 bg-clip-text text-transparent">
            AI Wardrobe Intelligence
          </span>
        </h1>

        <p className="mt-6 text-lg sm:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto font-normal">
          Digitize your closet, generate aesthetic color-coordinated outfits for any occasion, and receive live fashion recommendations tailored to your silhouette.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/register"
            className="w-full sm:w-auto px-8 py-4 rounded-2xl text-white bg-gradient-to-r from-brand-600 via-brand-500 to-amber-500 hover:from-brand-500 hover:to-amber-400 font-bold text-base shadow-glow flex items-center justify-center space-x-2 transition-all hover:scale-105"
          >
            <span>Start Styling Free</span>
            <ArrowRight className="w-5 h-5" />
          </Link>
          <Link
            to="/login"
            className="w-full sm:w-auto px-8 py-4 rounded-2xl glass-panel text-slate-700 dark:text-slate-200 font-semibold text-base hover:bg-slate-100 dark:hover:bg-slate-800 transition-all"
          >
            Sign In to Closet
          </Link>
        </div>

        {/* Hero Preview Showcase Card */}
        <div className="mt-16 glass-card rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-slate-800 shadow-2xl max-w-5xl mx-auto text-left relative overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-2 space-y-4">
              <div className="flex items-center space-x-2 text-xs font-bold text-brand-500 uppercase tracking-wider">
                <Wand2 className="w-4 h-4" />
                <span>Live AI Curator Demo</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 dark:text-white">Structured Wool Blazer & Cashmere Pairing</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400">
                AI Harmony Score 96% • Balanced for Smart Casual Work & Evening Dinners
              </p>

              <div className="flex items-center space-x-3 pt-2">
                <span className="w-8 h-8 rounded-full bg-[#111827] border border-white/20 inline-block" title="Obsidian Black" />
                <span className="w-8 h-8 rounded-full bg-[#E5E0D8] border border-white/20 inline-block" title="Oatmeal Cream" />
                <span className="w-8 h-8 rounded-full bg-[#374151] border border-white/20 inline-block" title="Charcoal Grey" />
                <span className="w-8 h-8 rounded-full bg-[#D4AF37] border border-white/20 inline-block" title="Warm Gold" />
              </div>
            </div>

            <div className="glass-panel p-4 rounded-2xl border border-brand-500/20 flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-slate-400 uppercase">Style Rationale</span>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-2">
                  "Monochromatic architecture with high structural contrast. Gold accents bring warmth."
                </p>
              </div>
              <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between text-xs font-bold text-brand-500">
                <span>Color Theory Matched</span>
                <Sparkles className="w-4 h-4" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Highlights Grid */}
      <section className="py-20 bg-slate-100/50 dark:bg-dark-accent/40 border-y border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white">Built for Effortless Elegance</h2>
            <p className="text-slate-500 dark:text-slate-400 mt-2">Everything you need to master your aesthetic</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="glass-card p-8 rounded-3xl border border-slate-200 dark:border-slate-800">
              <div className="w-12 h-12 rounded-2xl bg-brand-500/10 text-brand-500 flex items-center justify-center mb-5">
                <Shirt className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Digital Wardrobe Manager</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                Catalog your clothes with categories, hex colors, formality scales, tags, and season filters.
              </p>
            </div>

            <div className="glass-card p-8 rounded-3xl border border-slate-200 dark:border-slate-800">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center mb-5">
                <Wand2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">AI Outfit Architect</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                Generate tailored looks matching weather forecast, occasion requirements, and your body shape.
              </p>
            </div>

            <div className="glass-card p-8 rounded-3xl border border-slate-200 dark:border-slate-800">
              <div className="w-12 h-12 rounded-2xl bg-rose-500/10 text-rose-500 flex items-center justify-center mb-5">
                <Palette className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">Color Harmony & Studio</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                Analyze color ratios, score aesthetic balance, and save your custom mix & match outfits.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto py-8 text-center text-xs text-slate-500 dark:text-slate-400 border-t border-slate-200 dark:border-slate-800">
        <p>© 2026 StyleSense AI. Engineered for production-ready fashion intelligence.</p>
      </footer>
    </div>
  );
};

export default Home;
