import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Navbar } from '../components/common/Navbar';
import { useAuth } from '../context/AuthContext';
import { User, Ruler, Weight, Sparkles, ArrowRight, ShieldCheck, AlertCircle, DollarSign, Tag } from 'lucide-react';
import {
  GENDERS,
  SKIN_TONES,
  BODY_SHAPES,
  SHIRT_SIZES,
  PANT_SIZES,
  SHOE_SIZES,
  BUDGET_RANGES
} from '../utils/constants';

export const ProfileSetupPage = () => {
  const { user, updateProfile } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    fullName: user?.full_name || '',
    age: user?.age || '',
    gender: user?.gender || 'Female',
    heightCm: user?.height_cm || '',
    weightKg: user?.weight_kg || '',
    skinTone: user?.skin_tone || 'Warm Ivory',
    bodyShape: user?.body_shape || 'Hourglass',
    shirtSize: user?.shirt_size || 'M',
    pantSize: user?.pant_size || '30',
    shoeSize: user?.shoe_size || 'US 8 / EU 41',
    budget: user?.budget || 'Mid-Range (Contemporary Quality)',
  });

  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');

  // Validate every field
  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName || formData.fullName.trim().length < 2) {
      newErrors.fullName = 'Full Name is required (minimum 2 characters).';
    }

    const ageNum = parseInt(formData.age, 10);
    if (!formData.age || isNaN(ageNum) || ageNum < 13 || ageNum > 120) {
      newErrors.age = 'Age must be a valid number between 13 and 120.';
    }

    if (!formData.gender) {
      newErrors.gender = 'Please select a gender option.';
    }

    const heightNum = parseInt(formData.heightCm, 10);
    if (!formData.heightCm || isNaN(heightNum) || heightNum < 100 || heightNum > 250) {
      newErrors.heightCm = 'Height must be between 100 cm and 250 cm.';
    }

    const weightNum = parseInt(formData.weightKg, 10);
    if (!formData.weightKg || isNaN(weightNum) || weightNum < 30 || weightNum > 300) {
      newErrors.weightKg = 'Weight must be between 30 kg and 300 kg.';
    }

    if (!formData.skinTone) newErrors.skinTone = 'Skin Tone selection is required.';
    if (!formData.bodyShape) newErrors.bodyShape = 'Body Shape selection is required.';
    if (!formData.shirtSize) newErrors.shirtSize = 'Shirt Size selection is required.';
    if (!formData.pantSize) newErrors.pantSize = 'Pant Size selection is required.';
    if (!formData.shoeSize) newErrors.shoeSize = 'Shoe Size selection is required.';
    if (!formData.budget) newErrors.budget = 'Budget range selection is required.';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');

    if (!validateForm()) {
      return;
    }

    setSubmitting(true);
    try {
      await updateProfile({
        full_name: formData.fullName.trim(),
        age: parseInt(formData.age, 10),
        gender: formData.gender,
        height_cm: parseInt(formData.heightCm, 10),
        weight_kg: parseInt(formData.weightKg, 10),
        skin_tone: formData.skinTone,
        body_shape: formData.bodyShape,
        shirt_size: formData.shirtSize,
        pant_size: formData.pantSize,
        shoe_size: formData.shoeSize,
        budget: formData.budget,
      });

      // Redirect user to Style Preference page after saving into PostgreSQL
      navigate('/style-preference');
    } catch (err) {
      setServerError(err.response?.data?.detail || 'Failed to save profile. Please check all fields.');
    } finally {
      setSubmitting(false);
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
            <span>Profile Setup • Step 1 of 2</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight font-sans">
            Personal & Sizing Measurements
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2">
            Configure your physical attributes so our AI can accurately recommend tailored sizes, cuts, and silhouettes.
          </p>
        </div>

        {serverError && (
          <div className="mb-8 p-4 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-200/60 dark:border-rose-900/60 flex items-center space-x-3 text-rose-600 dark:text-rose-400 text-xs font-medium max-w-2xl mx-auto">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{serverError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="bg-white/90 dark:bg-[#131927]/90 backdrop-blur-2xl rounded-3xl p-6 sm:p-10 shadow-2xl border border-slate-100 dark:border-slate-800/80 space-y-8">
          
          {/* Section 1: Basic Identity */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400 flex items-center space-x-2">
              <User className="w-4 h-4" />
              <span>Identity & Demographics</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Name */}
              <div className="sm:col-span-1">
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1 ml-1">
                  Full Name *
                </label>
                <input
                  type="text"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  placeholder="Sophia Loren"
                  className={`w-full px-4 py-3 rounded-2xl bg-slate-50/80 dark:bg-slate-900/80 border text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none transition-all ${
                    errors.fullName ? 'border-rose-500 ring-1 ring-rose-500' : 'border-slate-200 dark:border-slate-800'
                  }`}
                />
                {errors.fullName && <p className="text-[10px] text-rose-500 mt-1 ml-1">{errors.fullName}</p>}
              </div>

              {/* Age */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1 ml-1">
                  Age *
                </label>
                <input
                  type="number"
                  value={formData.age}
                  onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                  placeholder="28"
                  className={`w-full px-4 py-3 rounded-2xl bg-slate-50/80 dark:bg-slate-900/80 border text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none transition-all ${
                    errors.age ? 'border-rose-500 ring-1 ring-rose-500' : 'border-slate-200 dark:border-slate-800'
                  }`}
                />
                {errors.age && <p className="text-[10px] text-rose-500 mt-1 ml-1">{errors.age}</p>}
              </div>

              {/* Gender */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1 ml-1">
                  Gender *
                </label>
                <select
                  value={formData.gender}
                  onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-slate-50/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none"
                >
                  {GENDERS.map(g => <option key={g} value={g}>{g}</option>)}
                </select>
                {errors.gender && <p className="text-[10px] text-rose-500 mt-1 ml-1">{errors.gender}</p>}
              </div>
            </div>
          </div>

          <div className="border-t border-slate-100 dark:border-slate-800" />

          {/* Section 2: Physical Measurements & Tone */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-500 flex items-center space-x-2">
              <Ruler className="w-4 h-4" />
              <span>Body Measurements & Complexion</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {/* Height */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1 ml-1">
                  Height (cm) *
                </label>
                <input
                  type="number"
                  value={formData.heightCm}
                  onChange={(e) => setFormData({ ...formData, heightCm: e.target.value })}
                  placeholder="172"
                  className={`w-full px-4 py-3 rounded-2xl bg-slate-50/80 dark:bg-slate-900/80 border text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none transition-all ${
                    errors.heightCm ? 'border-rose-500 ring-1 ring-rose-500' : 'border-slate-200 dark:border-slate-800'
                  }`}
                />
                {errors.heightCm && <p className="text-[10px] text-rose-500 mt-1 ml-1">{errors.heightCm}</p>}
              </div>

              {/* Weight */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1 ml-1">
                  Weight (kg) *
                </label>
                <input
                  type="number"
                  value={formData.weightKg}
                  onChange={(e) => setFormData({ ...formData, weightKg: e.target.value })}
                  placeholder="65"
                  className={`w-full px-4 py-3 rounded-2xl bg-slate-50/80 dark:bg-slate-900/80 border text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none transition-all ${
                    errors.weightKg ? 'border-rose-500 ring-1 ring-rose-500' : 'border-slate-200 dark:border-slate-800'
                  }`}
                />
                {errors.weightKg && <p className="text-[10px] text-rose-500 mt-1 ml-1">{errors.weightKg}</p>}
              </div>

              {/* Skin Tone */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1 ml-1">
                  Skin Tone *
                </label>
                <select
                  value={formData.skinTone}
                  onChange={(e) => setFormData({ ...formData, skinTone: e.target.value })}
                  className="w-full px-3 py-3 rounded-2xl bg-slate-50/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-brand-500 focus:outline-none"
                >
                  {SKIN_TONES.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
                {errors.skinTone && <p className="text-[10px] text-rose-500 mt-1 ml-1">{errors.skinTone}</p>}
              </div>

              {/* Body Shape */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1 ml-1">
                  Body Shape *
                </label>
                <select
                  value={formData.bodyShape}
                  onChange={(e) => setFormData({ ...formData, bodyShape: e.target.value })}
                  className="w-full px-3 py-3 rounded-2xl bg-slate-50/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-brand-500 focus:outline-none"
                >
                  {BODY_SHAPES.map(b => <option key={b} value={b}>{b}</option>)}
                </select>
                {errors.bodyShape && <p className="text-[10px] text-rose-500 mt-1 ml-1">{errors.bodyShape}</p>}
              </div>
            </div>
          </div>

          <div className="border-t border-slate-100 dark:border-slate-800" />

          {/* Section 3: Garment Sizes & Budget */}
          <div className="space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-rose-500 flex items-center space-x-2">
              <Tag className="w-4 h-4" />
              <span>Garment Sizes & Budget Preference</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
              {/* Shirt Size */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1 ml-1">
                  Shirt Size *
                </label>
                <select
                  value={formData.shirtSize}
                  onChange={(e) => setFormData({ ...formData, shirtSize: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-slate-50/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none"
                >
                  {SHIRT_SIZES.map(sz => <option key={sz} value={sz}>{sz}</option>)}
                </select>
              </div>

              {/* Pant Size */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1 ml-1">
                  Pant Size (Waist) *
                </label>
                <select
                  value={formData.pantSize}
                  onChange={(e) => setFormData({ ...formData, pantSize: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-slate-50/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-sm focus:ring-2 focus:ring-brand-500 focus:outline-none"
                >
                  {PANT_SIZES.map(p => <option key={p} value={p}>{p}</option>)}
                </select>
              </div>

              {/* Shoe Size */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1 ml-1">
                  Shoe Size *
                </label>
                <select
                  value={formData.shoeSize}
                  onChange={(e) => setFormData({ ...formData, shoeSize: e.target.value })}
                  className="w-full px-3 py-3 rounded-2xl bg-slate-50/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-brand-500 focus:outline-none"
                >
                  {SHOE_SIZES.map(sh => <option key={sh} value={sh}>{sh}</option>)}
                </select>
              </div>

              {/* Budget */}
              <div>
                <label className="block text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1 ml-1">
                  Shopping Budget *
                </label>
                <select
                  value={formData.budget}
                  onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                  className="w-full px-3 py-3 rounded-2xl bg-slate-50/80 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 text-slate-900 dark:text-white text-xs focus:ring-2 focus:ring-brand-500 focus:outline-none"
                >
                  {BUDGET_RANGES.map(bg => <option key={bg} value={bg}>{bg}</option>)}
                </select>
              </div>
            </div>
          </div>

          <div className="pt-4 flex justify-end">
            <button
              type="submit"
              disabled={submitting}
              className="w-full sm:w-auto px-10 py-4 rounded-full text-white bg-slate-900 dark:bg-white dark:text-slate-900 hover:bg-slate-800 font-bold text-sm shadow-lg flex items-center justify-center space-x-2 transition-all disabled:opacity-50"
            >
              <span>{submitting ? 'Saving to Database...' : 'Save & Continue to Style Preferences'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      </main>
    </div>
  );
};

export default ProfileSetupPage;
