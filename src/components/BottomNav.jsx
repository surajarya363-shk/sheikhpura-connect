import React from 'react';
import { useApp } from '../context/AppContext';
import { Home, Bus, Train, BookOpen, Newspaper } from 'lucide-react';

export const BottomNav = () => {
  const { currentTab, setCurrentTab, language, appFeatures } = useApp();

  const allTabs = [
    {
      id: 'home',
      name: 'Home',
      hindiName: 'होम',
      icon: Home
    },
    {
      id: 'buses',
      feature: 'buses',
      name: 'Buses',
      hindiName: 'बस बुकिंग',
      icon: Bus,
      badge: 'Seats'
    },
    {
      id: 'trains',
      feature: 'trains',
      name: 'Trains',
      hindiName: 'ट्रेन समय',
      icon: Train
    },
    {
      id: 'directory',
      feature: 'directory',
      name: 'Directory',
      hindiName: 'डायरेक्टरी',
      icon: BookOpen
    },
    {
      id: 'news',
      feature: 'news',
      name: 'News',
      hindiName: 'समाचार',
      icon: Newspaper
    }
  ];

  // Dynamically filter tabs according to Admin feature toggles
  const visibleTabs = allTabs.filter(tab => !tab.feature || appFeatures?.[tab.feature] !== false);

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 bg-slate-900/95 backdrop-blur-lg border-t border-slate-800/90 pb-[env(safe-area-inset-bottom,0px)] shadow-2xl">
      <div className="max-w-lg sm:max-w-xl mx-auto flex items-center justify-around px-1 py-1.5">
        {visibleTabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentTab === tab.id;

          return (
            <button
              key={tab.id}
              onClick={() => setCurrentTab(tab.id)}
              className={`relative flex flex-col items-center justify-center py-1 rounded-xl transition-all duration-200 select-none active:scale-95 ${
                isActive
                  ? 'text-sky-400 font-bold'
                  : 'text-slate-400 hover:text-slate-200 font-medium'
              }`}
            >
              {/* Active top highlight bar */}
              {isActive && (
                <span className="absolute -top-1.5 w-8 h-1 bg-gradient-to-r from-sky-500 to-indigo-500 rounded-full shadow-sm shadow-sky-500/50"></span>
              )}

              <div className="relative">
                <Icon className={`w-5 h-5 transition-transform duration-200 ${isActive ? 'scale-110 text-sky-400' : ''}`} />
                {tab.badge && !isActive && (
                  <span className="absolute -top-1 -right-2 w-2 h-2 rounded-full bg-amber-500 animate-ping"></span>
                )}
              </div>

              <span className={`text-[11px] mt-1 tracking-tight leading-none ${isActive ? 'font-black text-sky-300' : ''}`}>
                {language === 'hi' ? tab.hindiName : tab.name}
              </span>
              <span className="text-[9px] text-slate-400 leading-tight">
                {language === 'hi' ? tab.name : tab.hindiName}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
