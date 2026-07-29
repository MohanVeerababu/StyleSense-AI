import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { 
  Sparkles, 
  Shirt, 
  Bookmark, 
  Clock, 
  User, 
  Settings, 
  Moon, 
  Sun, 
  LogOut, 
  X,
  Compass,
  Layers
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

export const Sidebar = ({ isOpen, onClose, activeTab, setActiveTab }) => {
  const { user, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const location = useLocation();

  const navItems = [
    { id: 'todays-outfit', label: "Today's Outfit", icon: Sparkles, badge: 'AI Live' },
    { id: 'saved-outfits', label: 'Saved Outfits', icon: Bookmark },
    { id: 'history', label: 'Recommendation History', icon: Clock },
    { id: 'profile', label: 'Profile & Measurements', icon: User },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const handleTabClick = (id) => {
    if (setActiveTab) {
      setActiveTab(id);
    }
    if (onClose) {
      onClose();
    }
  };

  return (
    <>
      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div 
          onClick={onClose}
          className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-40 lg:hidden transition-opacity"
        />
      )}

      {/* Modern Sidebar Container */}
      <aside className={`fixed top-0 left-0 bottom-0 w-72 bg-white/90 dark:bg-[#0E131F]/90 backdrop-blur-2xl border-r border-slate-200/80 dark:border-slate-800/80 z-50 flex flex-col justify-between transition-transform duration-300 ease-in-out ${
        isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}>
        {/* Top Header */}
        <div className="p-6">
          <div className="flex items-center justify-between mb-8">
            <NavLink to="/dashboard" className="flex items-center space-x-3 group">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-600 via-brand-500 to-amber-400 flex items-center justify-center text-white shadow-glow group-hover:scale-105 transition-transform">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <span className="font-extrabold text-lg text-slate-900 dark:text-white tracking-tight font-sans block leading-none">
                  StyleSense <span className="text-brand-500 font-normal">AI</span>
                </span>
                <span className="text-[10px] text-slate-400 font-semibold tracking-wider uppercase mt-1 block">Personal AI Stylist</span>
              </div>
            </NavLink>

            <button 
              onClick={onClose}
              className="lg:hidden p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation Links */}
          <nav className="space-y-1.5">
            <div className="px-3 pb-2 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
              Dashboard Hub
            </div>
            
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id || (location.pathname === `/dashboard` && activeTab === item.id);
              
              return (
                <button
                  key={item.id}
                  onClick={() => handleTabClick(item.id)}
                  className={`w-full flex items-center justify-between px-4 py-3 rounded-2xl font-semibold text-xs transition-all duration-200 ${
                    isActive
                      ? 'bg-brand-500/10 text-brand-600 dark:text-brand-400 font-bold border border-brand-500/20 shadow-sm'
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon className={`w-4 h-4 ${isActive ? 'text-brand-500' : 'text-slate-400'}`} />
                    <span>{item.label}</span>
                  </div>
                  {item.badge && (
                    <span className="px-2 py-0.5 rounded-full text-[9px] font-extrabold bg-brand-500 text-white uppercase tracking-wider shadow-glow">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}

            <div className="pt-4 px-3 pb-2 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
              Studio Navigation
            </div>

            <NavLink
              to="/wardrobe"
              className={({ isActive }) =>
                `w-full flex items-center space-x-3 px-4 py-3 rounded-2xl font-semibold text-xs transition-all ${
                  isActive
                    ? 'bg-brand-500/10 text-brand-600 dark:text-brand-400 font-bold'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60'
                }`
              }
            >
              <Shirt className="w-4 h-4 text-slate-400" />
              <span>Digital Wardrobe</span>
            </NavLink>

            <NavLink
              to="/studio"
              className={({ isActive }) =>
                `w-full flex items-center space-x-3 px-4 py-3 rounded-2xl font-semibold text-xs transition-all ${
                  isActive
                    ? 'bg-brand-500/10 text-brand-600 dark:text-brand-400 font-bold'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800/60'
                }`
              }
            >
              <Layers className="w-4 h-4 text-slate-400" />
              <span>Outfit Lookbook</span>
            </NavLink>
          </nav>
        </div>

        {/* Bottom User & Dark Mode Controls */}
        <div className="p-4 border-t border-slate-200/80 dark:border-slate-800/80 space-y-3">
          {/* Dark Mode Switcher */}
          <button
            onClick={toggleTheme}
            className="w-full flex items-center justify-between px-4 py-2.5 rounded-2xl bg-slate-100 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 font-semibold text-xs hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
          >
            <div className="flex items-center space-x-2.5">
              {isDark ? <Moon className="w-4 h-4 text-brand-400" /> : <Sun className="w-4 h-4 text-amber-500" />}
              <span>{isDark ? 'Dark Mode' : 'Light Mode'}</span>
            </div>
            <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-md bg-white dark:bg-slate-900 text-slate-500 dark:text-slate-400">
              {isDark ? 'ON' : 'OFF'}
            </span>
          </button>

          {/* User Profile Summary */}
          <div className="flex items-center justify-between p-2.5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/60">
            <div className="flex items-center space-x-3 overflow-hidden">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-brand-600 to-amber-500 flex items-center justify-center text-white font-bold text-xs uppercase flex-shrink-0">
                {user?.full_name?.charAt(0) || user?.email?.charAt(0) || 'U'}
              </div>
              <div className="truncate">
                <span className="font-bold text-xs text-slate-900 dark:text-white block truncate">
                  {user?.full_name || 'User'}
                </span>
                <span className="text-[10px] text-slate-400 block truncate">{user?.email}</span>
              </div>
            </div>

            <button
              onClick={logout}
              title="Sign Out"
              className="p-2 rounded-xl text-slate-400 hover:text-rose-500 hover:bg-rose-500/10 transition-colors flex-shrink-0"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
