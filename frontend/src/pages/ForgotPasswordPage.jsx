import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Navbar } from '../components/common/Navbar';
import { Mail, ArrowRight, AlertCircle, CheckCircle2, Copy, Sparkles, KeyRound } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export const ForgotPasswordPage = () => {
  const { forgotPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successData, setSuccessData] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const res = await forgotPassword(email);
      setSuccessData(res);
    } catch (err) {
      setError(err.response?.data?.detail || 'Failed to process password reset request.');
    } finally {
      setLoading(false);
    }
  };

  const copyResetLink = () => {
    if (successData?.reset_link) {
      const fullUrl = `${window.location.origin}${successData.reset_link}`;
      navigator.clipboard.writeText(fullUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#0B0F17] text-slate-900 dark:text-slate-100 flex flex-col">
      <Navbar />

      <main className="flex-1 flex items-center justify-center p-4 sm:p-6">
        <div className="w-full max-w-md mx-auto bg-white/90 dark:bg-[#131927]/90 backdrop-blur-2xl rounded-3xl p-8 sm:p-10 shadow-2xl border border-slate-100 dark:border-slate-800/80 transition-all">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400 mb-3 shadow-inner">
              <KeyRound className="w-6 h-6" />
            </div>
            <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight font-sans">
              Reset your password
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 font-medium">
              Enter your email address to receive password recovery instructions
            </p>
          </div>

          {error && (
            <div className="mb-6 p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200/60 dark:border-rose-900/60 flex items-center space-x-3 text-rose-600 dark:text-rose-400 text-xs font-medium animate-fade-in">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {successData ? (
            <div className="space-y-6 text-center animate-fade-in">
              <div className="p-4 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/60 dark:border-emerald-900/60 flex flex-col items-center text-emerald-700 dark:text-emerald-300 text-xs font-medium space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-500 mb-1" />
                <span className="font-bold text-sm">Reset Authorization Link Generated!</span>
                <p className="text-slate-600 dark:text-slate-400 font-normal">
                  {successData.message}
                </p>
              </div>

              {successData.reset_link && (
                <div className="bg-slate-50 dark:bg-slate-900/90 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 text-left space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Direct Reset Link (Demo Environment)
                  </span>
                  <div className="flex items-center space-x-2">
                    <input
                      type="text"
                      readOnly
                      value={`${window.location.origin}${successData.reset_link}`}
                      className="flex-1 bg-white dark:bg-slate-800 px-3 py-2 rounded-xl text-xs font-mono text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 overflow-x-auto focus:outline-none"
                    />
                    <button
                      onClick={copyResetLink}
                      className="p-2 rounded-xl bg-brand-600 text-white hover:bg-brand-500 transition-colors"
                      title="Copy Reset Link"
                    >
                      <Copy className="w-4 h-4" />
                    </button>
                  </div>
                  {copied && <p className="text-[10px] text-emerald-500 font-semibold">Link copied to clipboard!</p>}
                </div>
              )}

              <Link
                to={successData.reset_link || "/login"}
                className="w-full py-3.5 px-4 rounded-full text-white bg-slate-900 dark:bg-white dark:text-slate-900 font-semibold text-sm shadow-md flex items-center justify-center space-x-2 transition-all hover:scale-[1.01]"
              >
                <span>Proceed to Set New Password</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5 ml-1">
                  Registered Email Address
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="alex@example.com"
                    className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-slate-50/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white placeholder-slate-400 focus:ring-2 focus:ring-brand-500 focus:bg-white dark:focus:bg-slate-900 focus:outline-none transition-all text-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 px-6 rounded-full text-white bg-slate-900 dark:bg-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100 font-semibold text-sm shadow-md hover:shadow-lg active:scale-[0.99] flex items-center justify-center space-x-2 transition-all disabled:opacity-50 mt-2"
              >
                <span>{loading ? 'Generating Token...' : 'Send Reset Instructions'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}

          <p className="text-center text-xs text-slate-500 dark:text-slate-400 mt-8 font-medium">
            Remember your password?{' '}
            <Link to="/login" className="font-semibold text-brand-600 dark:text-brand-400 hover:underline">
              Back to Sign in
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
};

export default ForgotPasswordPage;
