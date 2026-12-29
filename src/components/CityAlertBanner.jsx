import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { AlertTriangle, Info, Bell, X, ChevronRight, ChevronDown, ShieldAlert } from 'lucide-react';

export const CityAlertBanner = () => {
  const { cityAlert, liveWeather } = useApp();
  const [dismissed, setDismissed] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  if (!cityAlert || !cityAlert.active || dismissed) return null;

  // Auto-hide or expire weather/fog alerts older than 6 hours, or when live weather contradicts it
  const isWeatherAlert = cityAlert.isWeatherAlert || 
    cityAlert.title?.includes('मौसम') || 
    cityAlert.title?.includes('कोहरा') || 
    cityAlert.title?.toLowerCase().includes('fog') ||
    cityAlert.message?.includes('कोहरा') ||
    cityAlert.message?.toLowerCase().includes('fog');

  if (isWeatherAlert) {
    // 1. Expiration check (> 6 hours old)
    if (cityAlert.createdAt && (Date.now() - cityAlert.createdAt > 6 * 60 * 60 * 1000)) {
      return null;
    }
    if (cityAlert.issuedAt) {
      const parsedTime = Date.parse(cityAlert.issuedAt);
      if (!isNaN(parsedTime) && (Date.now() - parsedTime > 6 * 60 * 60 * 1000)) {
        return null;
      }
    }

    // 2. Weather contradiction check with live conditions
    if (liveWeather) {
      if (!liveWeather.isAdvisoryNeeded) {
        return null;
      }
      const isFogAlert = cityAlert.title?.includes('कोहरा') || cityAlert.message?.includes('कोहरा') || cityAlert.title?.toLowerCase().includes('fog');
      if (isFogAlert && liveWeather.temp > 18) {
        return null;
      }
    }
  }

  const isHighPriority = cityAlert.priority === 'high';

  return (
    <div className={`mx-4 mt-3 rounded-2xl border transition-all duration-300 shadow-lg ${
      isHighPriority
        ? 'bg-gradient-to-r from-amber-950/80 via-slate-900 to-amber-950/40 border-amber-500/40 text-amber-200'
        : 'bg-gradient-to-r from-sky-950/80 via-slate-900 to-sky-950/40 border-sky-500/40 text-sky-200'
    }`}>
      <div className="p-3.5">
        <div className="flex items-start justify-between">
          <div className="flex items-start space-x-2.5 flex-1 pr-2">
            <div className={`p-1.5 rounded-xl flex-shrink-0 mt-0.5 ${
              isHighPriority ? 'bg-amber-500/20 text-amber-400' : 'bg-sky-500/20 text-sky-400'
            }`}>
              {isHighPriority ? <AlertTriangle className="w-4 h-4 animate-bounce" /> : <Info className="w-4 h-4" />}
            </div>

            <div className="flex-1">
              <div className="flex items-center space-x-2 flex-wrap">
                <span className={`text-[10px] uppercase font-black px-1.5 py-0.5 rounded ${
                  isHighPriority ? 'bg-amber-500/30 text-amber-300' : 'bg-sky-500/30 text-sky-300'
                }`}>
                  {isHighPriority ? 'City Alert • शेख़पुरा' : 'Notice • सूचना'}
                </span>
                <span className="text-[11px] text-slate-400">
                  {cityAlert.issuedAt}
                </span>
              </div>

              <h4 className="text-sm font-bold text-white mt-0.5 leading-snug">
                {cityAlert.title}
              </h4>

              <p className={`text-xs text-slate-300 mt-1 leading-relaxed transition-all ${
                isExpanded ? '' : 'line-clamp-2'
              }`}>
                {cityAlert.message}
              </p>

              {cityAlert.issuedBy && isExpanded && (
                <p className="text-[11px] text-slate-400 mt-2 font-medium italic border-t border-slate-800/80 pt-1.5">
                  जारीकर्ता: {cityAlert.issuedBy}
                </p>
              )}

              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className="text-[11px] font-semibold text-sky-400 hover:text-sky-300 flex items-center space-x-0.5 mt-1.5"
              >
                <span>{isExpanded ? 'कम दिखाएं (Show less)' : 'पूरा विवरण पढ़ें (Read more)'}</span>
                {isExpanded ? <ChevronDown className="w-3.5 h-3.5" /> : <ChevronRight className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          <button
            onClick={() => setDismissed(true)}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            title="Dismiss Alert"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
