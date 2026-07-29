import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { Sparkles, User, LogOut, Shirt, Wand2, Layers, LayoutDashboard } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { ThemeToggle } from './ThemeToggle';

export const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const isCurrent = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-slate-200/80 dark:border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link to={isAuthenticated ? "/dashboard" : "/"} className="flex items-center space-x-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-brand-600 via-brand-500 to-amber-400 flex items-center justify-center text-white shadow-glow group-hover:scale-105 transition-transform duration-300">
            <Sparkles className="w-5 h-5 text-amber-200 animate-spin-slow" />
          </div>
          <div>
            <span className="text-xl font-extrabold tracking-tight bg-gradient-to-r from-slate-900 via-brand-700 to-brand-500 dark:from-white dark:via-brand-300 dark:to-amber-300 bg-clip-text text-transparent">
              StyleSense <span className="text-brand-500">AI</span>
            </span>
          </div>
        </Link>

        {/* Navigation Links for Logged In User */}
        {isAuthenticated && (
          <nav className="hidden md:flex items-center space-x-1">
            <Link
              to="/dashboard"
              className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-all flex items-center space-x-2 ${
                isCurrent('/dashboard')
                  ? 'bg-brand-500/10 text-brand-600 dark:text-brand-400 font-semibold'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Dashboard</span>
            </Link>

            <Link
              to="/wardrobe"
              className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-all flex items-center space-x-2 ${
                isCurrent('/wardrobe')
                  ? 'bg-brand-500/10 text-brand-600 dark:text-brand-400 font-semibold'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Shirt className="w-4 h-4" />
              <span>Wardrobe</span>
            </Link>

            <Link
              to="/stylist"
              className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-all flex items-center space-x-2 ${
                isCurrent('/stylist')
                  ? 'bg-brand-500/10 text-brand-600 dark:text-brand-400 font-semibold'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Wand2 className="w-4 h-4 text-brand-500" />
              <span>AI Stylist</span>
            </Link>

            <Link
              to="/studio"
              className={`px-3.5 py-2 rounded-xl text-sm font-medium transition-all flex items-center space-x-2 ${
                isCurrent('/studio')
                  ? 'bg-brand-500/10 text-brand-600 dark:text-brand-400 font-semibold'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <Layers className="w-4 h-4" />
              <span>Outfit Studio</span>
            </Link>
          </nav>
        )}

        {/* Right Action Menu */}
        <div className="flex items-center space-x-3">
          <ThemeToggle />

          {isAuthenticated ? (
            <div className="flex items-center space-x-3">
              <Link
                to="/profile"
                className="flex items-center space-x-2 p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                <img
                  src={user?.avatar_url || "https://api.dicebear.com/7.x/avataaars/svg?seed=user"}
                  alt={user?.full_name || "User"}
                  className="w-8 h-8 rounded-full border border-brand-500 object-cover"
                />
                <span className="hidden sm:inline text-sm font-semibold text-slate-700 dark:text-slate-200">
                  {user?.full_name?.split(' ')[0] || "Stylist"}
                </span>
              </Link>

              <button
                onClick={handleLogout}
                title="Log out"
                className="p-2.5 rounded-xl text-slate-400 hover:text-rose-500 dark:hover:text-rose-400 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition-colors"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <Link
                to="/login"
                className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-brand-500 transition-colors"
              >
                Log In
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 rounded-xl text-sm font-semibold text-white bg-gradient-to-r from-brand-600 to-brand-500 hover:from-brand-500 hover:to-brand-400 shadow-md hover:shadow-glow transition-all"
              >
                Get Started
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default Navbar;
