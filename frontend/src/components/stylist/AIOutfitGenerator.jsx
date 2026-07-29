import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Sparkles, CloudSun, Calendar, MessageSquare, Zap, Bookmark, Watch, Shirt, Tag, CheckCircle2, ShieldCheck, RefreshCw, ExternalLink, ShoppingBag, CloudRain, Droplets, MapPin, Thermometer } from 'lucide-react';
import { OCCASIONS, VIBES } from '../../utils/constants';
import { stylistService } from '../../services/stylistService';
import { weatherService } from '../../services/weatherService';
import { StyleScoreWidget } from './StyleScoreWidget';
import { ColorPalettePicker } from './ColorPalettePicker';
import { useAuth } from '../../context/AuthContext';

export const AIOutfitGenerator = () => {
  const [searchParams] = useSearchParams();
  const { user } = useAuth();

  const initialOccasion = searchParams.get('occasion') || user?.selected_occasion || 'Office';

  const [occasion, setOccasion] = useState(initialOccasion);
  const [weather, setWeather] = useState('Pleasant');
  const [vibe, setVibe] = useState(user?.preferred_style || 'Minimalist Luxury');
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [recommendation, setRecommendation] = useState(null);
  const [savedSuccess, setSavedSuccess] = useState(false);

  // Live Weather State
  const [liveWeather, setLiveWeather] = useState({
    temperature_c: 24,
    humidity_pct: 65,
    rain_mm: 0,
    location_name: "Detecting Location...",
    loading: true
  });

  // Fetch live weather from Open-Meteo & Browser Geolocation
  const fetchLiveWeather = async () => {
    setLiveWeather(prev => ({ ...prev, loading: true }));
    const data = await weatherService.getLiveWeather();
    setLiveWeather({
      ...data,
      loading: false
    });
    return data;
  };

  // Main outfit generation routine using live weather parameters
  const handleGenerate = async (e, customWeatherData = null) => {
    e?.preventDefault();
    
    // Clear previous outfit immediately
    setRecommendation(null);
    setLoading(true);
    setSavedSuccess(false);

    const weatherData = customWeatherData || liveWeather;

    try {
      const result = await stylistService.generateOutfit({
        occasion: occasion || initialOccasion,
        weather,
        vibe,
        prompt: prompt || null,
        gender: user?.gender,
        skin_tone: user?.skin_tone,
        height_cm: user?.height_cm,
        body_shape: user?.body_shape,
        budget: user?.budget,
        favorite_colors: user?.favorite_colors,
        preferred_style: user?.preferred_style,
        temperature_c: weatherData.temperature_c,
        rain_mm: weatherData.rain_mm,
        humidity_pct: weatherData.humidity_pct,
        location_name: weatherData.location_name
      });

      setRecommendation(result);
    } catch (err) {
      console.error("Failed to generate single AI outfit recommendation", err);
    } finally {
      setLoading(false);
    }
  };

  // On mount: Detect geolocation, fetch weather, and generate initial weather-adapted outfit
  useEffect(() => {
    const init = async () => {
      const weatherData = await fetchLiveWeather();
      handleGenerate(null, weatherData);
    };
    init();
  }, []);

  const handleSaveOutfit = async () => {
    if (!recommendation) return;

    const top = recommendation.top_wear?.title || recommendation.top_wear?.name || '';
    const bottom = recommendation.bottom_wear?.title || recommendation.bottom_wear?.name || '';
    const shoes = recommendation.shoes?.title || recommendation.shoes?.name || '';
    const accessories = recommendation.accessories?.title || recommendation.accessories?.name || '';

    const itemIds = Array.isArray(recommendation.items)
      ? recommendation.items.map(item => item.id).filter(Boolean)
      : [];

    try {
      await stylistService.saveOutfit({
        title: recommendation.title,
        description: recommendation.description,
        occasion: recommendation.occasion,
        style_score: recommendation.style_score,
        top,
        bottom,
        shoes,
        accessories,
        item_ids: itemIds.length > 0 ? itemIds.join(',') : '',
        ai_feedback: recommendation.reason_for_recommendation
      });
      setSavedSuccess(true);
    } catch (err) {
      console.error("Failed to save outfit", err);
    }
  };

  const openShoppingLink = (url, brand, title) => {
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      const searchUrl = `https://www.google.com/search?q=${encodeURIComponent(brand + ' ' + title)}`;
      window.open(searchUrl, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="space-y-8">
      
      {/* LIVE WEATHER STATUS WIDGET (Apple + Airbnb Design) */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 bg-gradient-to-r from-brand-900/20 via-brand-600/10 to-amber-500/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl">
        <div className="flex items-center space-x-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-400 via-brand-500 to-brand-700 flex items-center justify-center text-white shadow-glow">
            {liveWeather.rain_mm > 0 ? (
              <CloudRain className="w-7 h-7 text-blue-200 animate-bounce" />
            ) : (
              <SunIconOrCloud temp={liveWeather.temperature_c} />
            )}
          </div>

          <div>
            <div className="flex items-center space-x-2 text-xs font-extrabold uppercase tracking-wider text-brand-600 dark:text-brand-400 mb-1">
              <MapPin className="w-3.5 h-3.5 text-rose-500" />
              <span>{liveWeather.location_name}</span>
            </div>
            
            <div className="flex items-baseline space-x-3">
              <span className="text-3xl font-extrabold text-slate-900 dark:text-white font-sans">
                {liveWeather.temperature_c}°C
              </span>
              <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                {liveWeather.temperature_c > 26 ? 'Warm Climate' : liveWeather.temperature_c < 16 ? 'Cold Climate' : 'Pleasant Mild'}
              </span>
            </div>

            <div className="flex items-center space-x-4 mt-2 text-xs text-slate-600 dark:text-slate-300 font-medium">
              <span className="flex items-center space-x-1">
                <Droplets className="w-3.5 h-3.5 text-blue-500" />
                <span>Humidity: {liveWeather.humidity_pct}%</span>
              </span>

              <span className="flex items-center space-x-1">
                <CloudRain className="w-3.5 h-3.5 text-indigo-500" />
                <span>Rain: {liveWeather.rain_mm.toFixed(1)} mm</span>
              </span>
            </div>
          </div>
        </div>

        <button
          onClick={async () => {
            const data = await fetchLiveWeather();
            handleGenerate(null, data);
          }}
          disabled={liveWeather.loading || loading}
          className="px-5 py-3 rounded-full text-xs font-bold text-white bg-slate-900 dark:bg-white dark:text-slate-900 hover:bg-slate-800 shadow-md flex items-center space-x-2 transition-all"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${liveWeather.loading ? 'animate-spin' : ''}`} />
          <span>Re-Detect Location & Weather</span>
        </button>
      </div>

      {/* Generator Prompt Panel */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-brand-600 to-amber-400 flex items-center justify-center text-white shadow-glow">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">AI Outfit Recommendation Engine</h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Weather-aware single outfit curator for <span className="text-brand-500 font-bold">{occasion}</span>
              </p>
            </div>
          </div>

          {/* REFRESH OUTFIT BUTTON */}
          <button
            type="button"
            onClick={handleGenerate}
            disabled={loading}
            className="px-5 py-3 rounded-full text-white bg-slate-900 dark:bg-white dark:text-slate-900 hover:bg-slate-800 font-semibold text-xs shadow-md flex items-center justify-center space-x-2 transition-all hover:scale-105 active:scale-95 disabled:opacity-50"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh Outfit ✨</span>
          </button>
        </div>

        <form onSubmit={handleGenerate} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5 flex items-center space-x-1.5">
                <Calendar className="w-3.5 h-3.5 text-brand-500" />
                <span>Occasion</span>
              </label>
              <select
                value={occasion}
                onChange={(e) => setOccasion(e.target.value)}
                className="w-full py-2.5 px-3.5 rounded-xl bg-slate-50 dark:bg-dark-accent border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none"
              >
                {OCCASIONS.filter(o => o !== 'All').map(o => <option key={o} value={o}>{o}</option>)}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5 flex items-center space-x-1.5">
                <CloudSun className="w-3.5 h-3.5 text-amber-500" />
                <span>Weather Mode</span>
              </label>
              <select
                value={weather}
                onChange={(e) => setWeather(e.target.value)}
                className="w-full py-2.5 px-3.5 rounded-xl bg-slate-50 dark:bg-dark-accent border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none"
              >
                <option value="Pleasant">Auto Live Climate ({liveWeather.temperature_c}°C)</option>
                <option value="Warm">Sunny / Hot (28°C)</option>
                <option value="Cold">Cold / Chilly (10°C)</option>
                <option value="Rainy">Rainy / Overcast</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5 flex items-center space-x-1.5">
                <Zap className="w-3.5 h-3.5 text-rose-500" />
                <span>Aesthetic Vibe</span>
              </label>
              <select
                value={vibe}
                onChange={(e) => setVibe(e.target.value)}
                className="w-full py-2.5 px-3.5 rounded-xl bg-slate-50 dark:bg-dark-accent border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none"
              >
                {VIBES.map(v => <option key={v} value={v}>{v}</option>)}
              </select>
            </div>
          </div>
        </form>
      </div>

      {/* LOADING SKELETON */}
      {loading && (
        <div className="glass-card rounded-3xl p-12 text-center border border-slate-200 dark:border-slate-800 space-y-4 animate-pulse">
          <div className="w-12 h-12 rounded-full bg-brand-500/20 text-brand-500 flex items-center justify-center mx-auto">
            <RefreshCw className="w-6 h-6 animate-spin" />
          </div>
          <h4 className="font-bold text-slate-900 dark:text-white text-lg">Adapting to Live Climate ({liveWeather.temperature_c}°C)...</h4>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            Generating single outfit tailored to local temperature, humidity, and rain status.
          </p>
        </div>
      )}

      {/* STRICTLY ONE SINGLE OUTFIT DISPLAY */}
      {!loading && recommendation && (
        <div className="space-y-6 animate-fade-in">
          
          {/* Header Banner */}
          <div className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center space-x-2 px-3.5 py-1 rounded-full bg-brand-500/10 text-brand-600 dark:text-brand-400 text-xs font-bold uppercase tracking-wider mb-2">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Weather-Adapted Outfit • {recommendation.occasion}</span>
              </div>
              <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white">{recommendation.title}</h3>
              <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">{recommendation.description}</p>
            </div>

            <div className="flex items-center space-x-3">
              <button
                onClick={handleGenerate}
                disabled={loading}
                className="px-4 py-2.5 rounded-full text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-100 flex items-center space-x-1.5 transition-all"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Refresh Outfit ✨</span>
              </button>

              <button
                onClick={handleSaveOutfit}
                disabled={savedSuccess}
                className={`px-5 py-2.5 rounded-full font-semibold text-xs flex items-center space-x-1.5 transition-all ${
                  savedSuccess
                    ? 'bg-emerald-500 text-white'
                    : 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 shadow-md'
                }`}
              >
                <Bookmark className="w-3.5 h-3.5" />
                <span>{savedSuccess ? 'Saved to Lookbook!' : 'Save Outfit'}</span>
              </button>
            </div>
          </div>

          {/* User & Live Weather Parameters */}
          <div className="glass-card rounded-2xl p-4 border border-slate-200 dark:border-slate-800 flex flex-wrap items-center gap-2 text-xs">
            <span className="font-bold text-slate-400 mr-2">Weather & Profile Parameters:</span>
            <span className="px-2.5 py-1 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 font-bold">
              Temp: {liveWeather.temperature_c}°C
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 font-bold">
              Humidity: {liveWeather.humidity_pct}%
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-rose-500/10 text-rose-600 dark:text-rose-400 font-bold">
              Rain: {liveWeather.rain_mm.toFixed(1)} mm
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 font-semibold text-slate-700 dark:text-slate-300">
              Gender: {user?.gender || 'Female'}
            </span>
            <span className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 font-semibold text-slate-700 dark:text-slate-300">
              Skin Tone: {user?.skin_tone || 'Warm Ivory'}
            </span>
          </div>

          {/* Style Score & Color Palette */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <StyleScoreWidget score={recommendation.style_score} />
            <ColorPalettePicker colors={recommendation.color_palette} />
          </div>

          {/* 5 RECOMMENDED PIECES */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-4 flex items-center space-x-2">
              <ShoppingBag className="w-4 h-4 text-brand-500" />
              <span>Recommended Items & Direct Store Redirects</span>
            </h4>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
              {[
                { label: '1. Top Wear', data: recommendation.top_wear, badgeColor: 'bg-brand-500/10 text-brand-600 dark:text-brand-400' },
                { label: '2. Bottom Wear', data: recommendation.bottom_wear, badgeColor: 'bg-amber-500/10 text-amber-600 dark:text-amber-400' },
                { label: '3. Shoes', data: recommendation.shoes, badgeColor: 'bg-rose-500/10 text-rose-600 dark:text-rose-400' },
                { label: '4. Watch', data: recommendation.watch, badgeColor: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400' },
                { label: '5. Accessories', data: recommendation.accessories, badgeColor: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400' },
              ].map((pieceObj, idx) => {
                const item = pieceObj.data;
                if (!item) return null;
                return (
                  <div key={idx} className="glass-card rounded-2xl p-4 border border-slate-200 dark:border-slate-800 flex flex-col justify-between space-y-3">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase ${pieceObj.badgeColor}`}>
                          {pieceObj.label}
                        </span>
                        <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-md bg-slate-900 dark:bg-white text-white dark:text-slate-900">
                          {item.brand || 'Designer'}
                        </span>
                      </div>

                      <div className="h-40 w-full overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-800 my-2 relative group">
                        <img src={item.image_url} alt={item.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                        <div className="absolute bottom-2 right-2 px-2 py-0.5 rounded-md bg-black/75 backdrop-blur-md text-white text-[11px] font-extrabold font-mono">
                          {item.price || '₹2,499'}
                        </div>
                      </div>

                      <h5 className="font-bold text-xs text-slate-900 dark:text-white line-clamp-1">{item.title}</h5>
                      <p className="text-[10px] text-slate-500 dark:text-slate-400 mt-0.5 line-clamp-2">{item.detail}</p>
                    </div>

                    {/* E-Commerce Buy Actions */}
                    <div className="space-y-1.5 pt-2 border-t border-slate-100 dark:border-slate-800">
                      <button
                        onClick={() => openShoppingLink(item.myntra_url, item.brand, item.title)}
                        className="w-full py-1.5 px-2.5 rounded-xl bg-[#E42529] hover:bg-[#c91d21] text-white text-[11px] font-bold flex items-center justify-center space-x-1.5 shadow-sm transition-all"
                      >
                        <span>Buy on Myntra</span>
                        <ExternalLink className="w-3 h-3" />
                      </button>

                      <button
                        onClick={() => openShoppingLink(item.ajio_url, item.brand, item.title)}
                        className="w-full py-1.5 px-2.5 rounded-xl bg-[#1E293B] dark:bg-slate-700 hover:bg-slate-900 text-white text-[11px] font-bold flex items-center justify-center space-x-1.5 shadow-sm transition-all"
                      >
                        <span>Buy on AJIO</span>
                        <ExternalLink className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* REASON FOR RECOMMENDATION CARD */}
          <div className="glass-card rounded-3xl p-6 sm:p-8 border border-slate-200 dark:border-slate-800 space-y-3 bg-gradient-to-r from-brand-900/10 via-brand-600/5 to-amber-500/10">
            <h4 className="text-base font-bold text-slate-900 dark:text-white flex items-center space-x-2">
              <ShieldCheck className="w-5 h-5 text-brand-500" />
              <span>Reason for Recommendation (Weather-Adapted)</span>
            </h4>
            <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-normal">
              {recommendation.reason_for_recommendation}
            </p>
          </div>

        </div>
      )}
    </div>
  );
};

const SunIconOrCloud = ({ temp }) => {
  if (temp > 26) {
    return <CloudSun className="w-7 h-7 text-amber-300 animate-pulse" />;
  }
  return <Thermometer className="w-7 h-7 text-amber-200" />;
};

export default AIOutfitGenerator;
