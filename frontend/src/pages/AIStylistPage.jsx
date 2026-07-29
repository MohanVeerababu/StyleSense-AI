import React, { useState } from 'react';
import { Navbar } from '../components/common/Navbar';
import { Sidebar } from '../components/common/Sidebar';
import { AIOutfitGenerator } from '../components/stylist/AIOutfitGenerator';
import { StyleChat } from '../components/stylist/StyleChat';
import { Sparkles, Bot } from 'lucide-react';

export const AIStylistPage = () => {
  const [activeTab, setActiveTab] = useState('generator');

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0B0F17] text-slate-900 dark:text-slate-100">
      <Navbar />

      <div className="flex">
        <Sidebar />

        <main className="flex-1 p-6 sm:p-8 max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white font-sans">AI Fashion Stylist</h1>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Generative styling algorithms, occasion adaptation, and real-time fashion concierge.
              </p>
            </div>

            {/* Sub-navigation Tabs */}
            <div className="flex items-center space-x-2 glass-panel p-1 rounded-2xl border border-slate-200 dark:border-slate-800">
              <button
                onClick={() => setActiveTab('generator')}
                className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition-all ${
                  activeTab === 'generator'
                    ? 'bg-brand-600 text-white shadow-glow'
                    : 'text-slate-600 dark:text-slate-300 hover:text-brand-500'
                }`}
              >
                <Sparkles className="w-4 h-4" />
                <span>Outfit Architect</span>
              </button>

              <button
                onClick={() => setActiveTab('chat')}
                className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center space-x-2 transition-all ${
                  activeTab === 'chat'
                    ? 'bg-brand-600 text-white shadow-glow'
                    : 'text-slate-600 dark:text-slate-300 hover:text-brand-500'
                }`}
              >
                <Bot className="w-4 h-4" />
                <span>Stylist Concierge</span>
              </button>
            </div>
          </div>

          {activeTab === 'generator' ? (
            <AIOutfitGenerator />
          ) : (
            <StyleChat />
          )}
        </main>
      </div>
    </div>
  );
};

export default AIStylistPage;
