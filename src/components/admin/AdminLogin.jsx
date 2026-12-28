import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { Shield, Lock, Mail, AlertCircle, Sparkles, Key, CheckCircle } from 'lucide-react';

export const AdminLogin = () => {
  const { loginAdmin, firebaseStatus } = useApp();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      await loginAdmin(email, password);
    } catch (err) {
      setError(err.message || "लॉगिन विफल हुआ। कृपया क्रेडेंशियल्स जांचें।");
    } finally {
      setLoading(false);
    }
  };

  const handleUseDemo = () => {
    setEmail('admin@sheikhpura.in');
    setPassword('sheikhpura123');
  };

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-8">
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        {/* Glow accent */}
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-40 h-40 bg-amber-500/10 rounded-full blur-2xl pointer-events-none"></div>

        {/* Shield Icon & Title */}
        <div className="text-center mb-6">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30 flex items-center justify-center mb-3 shadow-lg shadow-amber-500/10">
            <Shield className="w-7 h-7" />
          </div>
          <h1 className="text-xl sm:text-2xl font-black text-white">
            Sheikhpura Connect Admin
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            शेखपुरा बस, ट्रेन, डायरेक्टरी एवं सिटी अलर्ट प्रबंधन पैनल
          </p>
        </div>

        {/* Firebase Status Badge */}
        <div className="mb-5 p-3 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
          <div className="flex items-center space-x-2">
            <span className={`w-2.5 h-2.5 rounded-full ${firebaseStatus.configured ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'}`}></span>
            <span className="text-slate-300 font-medium">
              {firebaseStatus.configured ? 'Firebase Live Connected' : 'Smart Offline / Demo Mode'}
            </span>
          </div>
          <span className="text-[10px] text-slate-400 uppercase font-mono">
            v1.0 PWA
          </span>
        </div>

        {/* Error notification */}
        {error && (
          <div className="mb-4 p-3 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs flex items-start space-x-2">
            <AlertCircle className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5">
              Admin Email / Username
            </label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@sheikhpura.in"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs sm:text-sm focus:border-amber-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5">
              Password (पासवर्ड)
            </label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••••••"
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs sm:text-sm focus:border-amber-500 focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-sm transition-all shadow-lg shadow-amber-500/20 active:scale-98 disabled:opacity-50"
          >
            {loading ? 'सत्यापन हो रहा है...' : 'Admin Login (लॉगिन करें)'}
          </button>
        </form>

        {/* Instant 1-Click Demo Fill */}
        <div className="mt-6 pt-5 border-t border-slate-800 text-center space-y-3">
          <div>
            <p className="text-xs text-slate-400 mb-2">
              तुरंत परीक्षण के लिए मास्टर एडमिन पासकी भरें:
            </p>
            <button
              type="button"
              onClick={handleUseDemo}
              className="w-full flex items-center justify-center space-x-1.5 py-2.5 rounded-xl bg-slate-800/90 hover:bg-slate-800 text-amber-300 border border-amber-500/30 text-xs font-bold transition-all active:scale-95"
            >
              <Key className="w-3.5 h-3.5 text-amber-400" />
              <span>Fill Admin Master Passkey (admin@sheikhpura.in)</span>
            </button>
          </div>

          <div className="p-3 rounded-xl bg-slate-950/80 border border-slate-800 text-left text-[11px] text-slate-400 space-y-1">
            <span className="text-amber-400 font-bold block">🔒 रोल-बेस्ड सुरक्षा (RBAC Protection):</span>
            <p>• आम नागरिक केवल बस टिकट बुक कर सकते हैं या जनसमस्या रिपोर्ट कर सकते हैं।</p>
            <p>• बस, ट्रेन, डायरेक्टरी में बदलाव या समाचार स्वीकृत करने की अनुमति केवल अधिकृत एडमिन के पास है।</p>
          </div>
        </div>
      </div>
    </div>
  );
};
