import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Shield, PhoneCall, Languages, Sun, Moon } from 'lucide-react';

export const Navbar = () => {
  const { 
    currentTab, 
    setCurrentTab, 
    setShowSOSModal, 
    adminAuth, 
    language, 
    toggleLanguage, 
    appFeatures 
  } = useApp();

  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('shk_theme') || 'light';
  });

  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('shk_theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-slate-800/80 px-3 py-2 transition-all">
      <div className="max-w-4xl mx-auto flex items-center justify-between gap-2">
        
        {/* Brand logo & city title: single clean line */}
        <div 
          onClick={() => setCurrentTab('home')}
          className="flex items-center space-x-2 cursor-pointer group select-none min-w-0"
        >
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-sky-500 via-indigo-600 to-amber-500 p-0.5 shadow-md shadow-sky-500/20 group-hover:scale-105 transition-transform shrink-0">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <span className="text-xs font-black bg-gradient-to-r from-sky-400 to-amber-400 bg-clip-text text-transparent">
                SHK
              </span>
            </div>
          </div>
          <div className="flex items-center space-x-1.5 truncate">
            <span className="font-extrabold text-sm sm:text-base tracking-tight text-white group-hover:text-sky-300 transition-colors truncate">
              SHK • Sheikhpura Connect
            </span>
          </div>
        </div>

        {/* Action icons: Language Toggle, Theme Toggle, Emergency SOS, Admin (compact) */}
        <div className="flex items-center space-x-1.5 shrink-0">
          {/* Hindi / English Language Toggle */}
          <button
            onClick={toggleLanguage}
            className="flex items-center space-x-1 px-2 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-amber-300 hover:text-white text-xs font-black transition-all active:scale-95 shadow-sm"
            title={language === 'hi' ? "Switch to English" : "हिन्दी में बदलें"}
          >
            <Languages className="w-3.5 h-3.5 text-amber-400" />
            <span>{language === 'hi' ? 'EN' : 'हिं'}</span>
          </button>

          {/* Light / Dark Mode Toggle */}
          <button
            onClick={toggleTheme}
            className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 hover:text-white border border-slate-700 transition-all active:scale-95 shadow-sm"
            title={theme === 'dark' ? "लाइट मोड" : "डार्क मोड"}
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? (
              <Sun className="w-3.5 h-3.5 text-amber-400" />
            ) : (
              <Moon className="w-3.5 h-3.5 text-sky-400" />
            )}
          </button>

          {/* Emergency SOS Button */}
          {appFeatures?.emergencySOS !== false && (
            <button
              onClick={() => setShowSOSModal(true)}
              className="flex items-center space-x-1 px-2.5 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-black transition-all shadow-md shadow-rose-600/30 active:scale-95 shrink-0"
              title="Emergency SOS Quick Call"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>SOS</span>
            </button>
          )}

          {/* Admin Dashboard link (Visible ONLY to authenticated Admin) */}
          {adminAuth?.isAuthenticated && (
            <button
              onClick={() => setCurrentTab('admin')}
              className={`p-1.5 sm:px-2 rounded-xl border transition-all active:scale-95 flex items-center space-x-1 ${
                currentTab === 'admin' 
                  ? 'bg-amber-500/20 border-amber-500/50 text-amber-300 shadow-sm shadow-amber-500/20' 
                  : 'bg-slate-800/80 border-slate-700/80 text-amber-400 hover:text-amber-200 hover:bg-slate-700'
              }`}
              title="Admin Dashboard"
            >
              <Shield className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline text-[11px] font-black text-amber-300">Admin</span>
            </button>
          )}
        </div>

      </div>
    </header>
  );
};
