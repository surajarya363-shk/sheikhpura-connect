import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Shield, PhoneCall, Download, BellRing, Sparkles, Navigation } from 'lucide-react';

export const Navbar = () => {
  const { currentTab, setCurrentTab, setShowSOSModal, adminAuth, cityAlert } = useApp();
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isInstallable, setIsInstallable] = useState(false);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setIsInstallable(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setIsInstallable(false);
      }
      setDeferredPrompt(null);
    } else {
      alert("PWA इन्स्टॉल करने के लिए अपने ब्राउज़र मेनू (3 डॉट्स) पर क्लिक करें और 'Add to Home screen' या 'Install App' चुनें।");
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-slate-900/90 backdrop-blur-md border-b border-slate-800/80 px-4 py-2.5 transition-all">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        
        {/* Brand logo & city title */}
        <div 
          onClick={() => setCurrentTab('home')}
          className="flex items-center space-x-2.5 cursor-pointer group select-none"
        >
          <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 via-indigo-600 to-amber-500 p-0.5 shadow-md shadow-sky-500/20 group-hover:scale-105 transition-transform">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <span className="text-sm font-black bg-gradient-to-r from-sky-400 to-amber-400 bg-clip-text text-transparent">
                SHK
              </span>
            </div>
          </div>
          <div>
            <div className="flex items-center space-x-1.5">
              <span className="font-extrabold text-base tracking-tight text-white group-hover:text-sky-300 transition-colors">
                Sheikhpura Connect
              </span>
              <span className="text-[10px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-500/30">
                PWA
              </span>
            </div>
            <p className="text-[11px] text-slate-400 font-medium -mt-0.5 flex items-center space-x-1">
              <span>शेख़पुरा सिटी & बस बुकिंग</span>
              <span className="w-1 h-1 rounded-full bg-emerald-400"></span>
              <span className="text-emerald-400 text-[10px]">बिहार</span>
            </p>
          </div>
        </div>

        {/* Action icons: Install, SOS, Admin */}
        <div className="flex items-center space-x-2">
          {/* Install PWA Button */}
          <button
            onClick={handleInstallClick}
            title="Install App on Phone"
            className="flex items-center space-x-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-sky-400 hover:text-sky-300 border border-slate-700 text-xs font-semibold transition-all active:scale-95 shadow-sm"
          >
            <Download className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Install App</span>
          </button>

          {/* Emergency SOS Button */}
          <button
            onClick={() => setShowSOSModal(true)}
            className="flex items-center space-x-1 px-2.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition-all shadow-md shadow-rose-600/30 active:scale-95 animate-pulse"
            title="Emergency SOS Quick Call"
          >
            <PhoneCall className="w-3.5 h-3.5" />
            <span>SOS</span>
          </button>

          {/* Admin Dashboard link */}
          <button
            onClick={() => setCurrentTab('admin')}
            className={`p-2 rounded-lg border transition-all active:scale-95 ${
              currentTab === 'admin' 
                ? 'bg-amber-500/20 border-amber-500/50 text-amber-300' 
                : 'bg-slate-800/80 border-slate-700/80 text-slate-400 hover:text-slate-200 hover:bg-slate-700'
            }`}
            title="Admin Dashboard (एडमिन पैनल)"
          >
            <Shield className="w-4 h-4" />
          </button>
        </div>

      </div>
    </header>
  );
};
