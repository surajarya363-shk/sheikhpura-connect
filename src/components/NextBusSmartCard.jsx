import React, { useState, useEffect, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Bus, 
  Clock, 
  MapPin, 
  ArrowRight, 
  PhoneCall, 
  Share2, 
  Sparkles, 
  Users, 
  ChevronRight,
  Flame,
  CheckCircle2,
  Calendar
} from 'lucide-react';

import { getISTMinutes } from '../utils/istDate';

// Converts "06:30 AM" or "02:15 PM" to total minutes from midnight
export const parseTimeToMinutes = (timeStr) => {
  if (!timeStr) return 0;
  const match = timeStr.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)?$/i);
  if (!match) return 0;
  let hours = parseInt(match[1], 10);
  const minutes = parseInt(match[2], 10);
  const period = (match[3] || '').toUpperCase();
  if (period === 'PM' && hours < 12) hours += 12;
  if (period === 'AM' && hours === 12) hours = 0;
  return hours * 60 + minutes;
};

export const NextBusSmartCard = ({ onExploreAll, embeddedInBusTab = false }) => {
  const { buses, setSelectedBusForBooking, language, t } = useApp();
  const [selectedRouteFilter, setSelectedRouteFilter] = useState('ALL');
  const [currentTime, setCurrentTime] = useState(new Date());

  // Update clock every 30 seconds for live departure countdown
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 30000);
    return () => clearInterval(timer);
  }, []);

  const routeChips = [
    { id: 'ALL', hi: 'सभी रूट', en: 'All Routes' },
    { id: 'Patna', hi: 'पटना', en: 'Patna' },
    { id: 'Bihar Sharif', hi: 'बिहार शरीफ', en: 'Bihar Sharif' },
    { id: 'Nawada', hi: 'नवादा', en: 'Nawada' },
    { id: 'Jamui', hi: 'जमुई', en: 'Jamui' }
  ];

  // Calculate the next bus departing soon
  const nextBusInfo = useMemo(() => {
    if (!buses || buses.length === 0) return null;

    const currentMinutes = getISTMinutes(currentTime);

    // Filter by route if selected
    const eligibleBuses = buses.filter(bus => {
      if (selectedRouteFilter === 'ALL') return true;
      return bus.to.toLowerCase().includes(selectedRouteFilter.toLowerCase()) ||
             bus.from.toLowerCase().includes(selectedRouteFilter.toLowerCase());
    });

    if (eligibleBuses.length === 0) return null;

    // Separate into upcoming today and tomorrow
    const upcomingToday = [];
    const upcomingTomorrow = [];

    eligibleBuses.forEach(bus => {
      const busMinutes = parseTimeToMinutes(bus.departureTime);
      const diff = busMinutes - currentMinutes;

      if (diff >= 0) {
        upcomingToday.push({ bus, diff, isToday: true });
      } else {
        // Already departed today, next run is tomorrow
        const tomorrowDiff = (1440 - currentMinutes) + busMinutes;
        upcomingTomorrow.push({ bus, diff: tomorrowDiff, isToday: false });
      }
    });

    // Sort by smallest diff
    upcomingToday.sort((a, b) => a.diff - b.diff);
    upcomingTomorrow.sort((a, b) => a.diff - b.diff);

    if (upcomingToday.length > 0) {
      return upcomingToday[0];
    }
    if (upcomingTomorrow.length > 0) {
      return upcomingTomorrow[0];
    }
    return null;
  }, [buses, selectedRouteFilter, currentTime]);

  if (!nextBusInfo) return null;

  const { bus, diff, isToday } = nextBusInfo;
  const availableSeats = (bus.totalSeats || 36) - (bus.bookedSeats || []).length;
  const isFull = availableSeats <= 0;

  // Format countdown text
  const formatCountdown = () => {
    if (!isToday) {
      return language === 'hi'
        ? `कल सुबह ${bus.departureTime} की पहली बस`
        : `First bus tomorrow at ${bus.departureTime}`;
    }
    if (diff < 2) {
      return language === 'hi' ? 'अभी बस स्टैंड पर मौजूद • तुरंत चढ़ें' : 'At stand now • Board immediately';
    }
    if (diff < 60) {
      return language === 'hi' ? `रवानगी में केवल ${diff} मिनट शेष` : `Departing in ${diff} minutes`;
    }
    const h = Math.floor(diff / 60);
    const m = diff % 60;
    return language === 'hi' 
      ? `रवानगी में ${h} घंटे ${m > 0 ? `${m} मिनट` : ''}` 
      : `Departing in ${h}h ${m > 0 ? `${m}m` : ''}`;
  };

  const handleShareOnWhatsApp = (e) => {
    e.stopPropagation();
    const text = `🚌 *शेख़पुरा अगली बस रवानगी: ${bus.name}*
📍 रूट: ${bus.from} ➔ ${bus.to}
⏰ समय: ${bus.departureTime} (रवानगी: ${formatCountdown()})
💰 किराया: ₹${bus.price} प्रति सीट
💺 उपलब्ध सीटें: ${isFull ? 'फुल (0)' : `${availableSeats}/${bus.totalSeats}`}
📞 ऑपरेटर: ${bus.operatorName || 'बस ऑपरेटर'} (${bus.operatorPhone || '6201558789'})

📲 लाइव बस समय सारिणी, टिकट और शेखपुरा कनेक्ट ऐप के लिए यहाँ क्लिक करें:
https://sheikhpura.vercel.app/`;

    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-amber-950/40 to-slate-900 border-2 border-amber-500/50 p-4 sm:p-5 shadow-2xl shadow-amber-500/10 relative overflow-hidden transition-all">
      {/* Decorative background glow */}
      <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Top Header & Live Indicator */}
      <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
        <div className="flex items-center space-x-2">
          <span className="flex h-3 w-3 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
          </span>
          <span className="text-xs font-black uppercase tracking-wider text-amber-400 flex items-center space-x-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>{language === 'hi' ? 'अगली बस रवानगी • LIVE' : 'NEXT BUS DEPARTING SOON • LIVE'}</span>
          </span>
        </div>

        {/* Live departure countdown badge */}
        <div className={`px-2.5 py-1 rounded-xl text-xs font-black flex items-center space-x-1.5 shadow-sm border ${
          isToday && diff < 60
            ? 'bg-rose-600/30 text-rose-300 border-rose-500/50 animate-pulse'
            : isToday
            ? 'bg-emerald-600/30 text-emerald-300 border-emerald-500/50'
            : 'bg-indigo-600/30 text-indigo-300 border-indigo-500/50'
        }`}>
          <Clock className="w-3.5 h-3.5" />
          <span>{formatCountdown()}</span>
        </div>
      </div>

      {/* Route Quick-Filter Chips */}
      <div className="mb-3.5">
        <p className="text-[11px] font-bold text-slate-400 mb-1.5 flex items-center space-x-1">
          <span>{t('selectRoute')}</span>
        </p>
        <div className="flex space-x-1.5 overflow-x-auto pb-1 scrollbar-none">
          {routeChips.map(chip => (
            <button
              key={chip.id}
              onClick={() => setSelectedRouteFilter(chip.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-black whitespace-nowrap transition-all border active:scale-95 ${
                selectedRouteFilter === chip.id
                  ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 border-amber-400 shadow-md shadow-amber-500/30 scale-105'
                  : 'bg-slate-950/80 text-slate-300 border-slate-800 hover:border-slate-700 hover:text-white'
              }`}
            >
              {language === 'hi' ? chip.hi : chip.en}
            </button>
          ))}
        </div>
      </div>

      {/* Primary Card Body: Bus Name, Route & Timing */}
      <div className="bg-slate-950/90 rounded-2xl p-4 border border-slate-800/90 shadow-inner">
        <div className="flex items-start justify-between flex-wrap gap-2">
          <div>
            <div className="flex items-center space-x-2 flex-wrap gap-1">
              <span className="text-xs font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/30">
                {bus.busType}
              </span>
              <span className="text-xs font-mono text-slate-400">
                {bus.busNumber}
              </span>
            </div>
            <h3 className="text-lg font-black text-white mt-1">
              {bus.name}
            </h3>
            <p className="text-xs text-slate-400">
              {t('operator')}: <span className="text-slate-300 font-semibold">{bus.operatorName}</span>
            </p>
          </div>

          <div className="text-right">
            <span className="text-2xl font-black text-emerald-400">₹{bus.price}</span>
            <p className="text-[10px] text-slate-400">{t('perSeat')}</p>
          </div>
        </div>

        {/* Route Timeline */}
        <div className="mt-3.5 pt-3 border-t border-slate-800/80 flex items-center justify-between">
          <div className="text-left">
            <span className="text-[10px] uppercase font-bold text-slate-400">{t('departure')}</span>
            <p className="text-base font-black text-amber-400">{bus.departureTime}</p>
            <p className="text-xs text-slate-300 font-bold">{bus.from}</p>
          </div>

          <div className="flex flex-col items-center px-3">
            <span className="text-[10px] text-slate-400 font-medium">{bus.duration}</span>
            <div className="w-16 sm:w-24 h-0.5 bg-amber-500/40 my-1 relative">
              <div className="w-2.5 h-2.5 rounded-full bg-amber-400 absolute left-1/2 -top-1 -translate-x-1/2 animate-pulse"></div>
            </div>
            <ArrowRight className="w-4 h-4 text-amber-400" />
          </div>

          <div className="text-right">
            <span className="text-[10px] uppercase font-bold text-slate-400">{t('arrival')}</span>
            <p className="text-base font-black text-emerald-400">{bus.arrivalTime}</p>
            <p className="text-xs text-slate-300 font-bold">{bus.to}</p>
          </div>
        </div>

        {/* Seats status badge */}
        <div className="mt-3 pt-2.5 border-t border-slate-800/60 flex items-center justify-between text-xs">
          <div className="flex items-center space-x-1.5">
            <Users className="w-4 h-4 text-slate-400" />
            <span className={`font-black ${isFull ? 'text-rose-400' : 'text-emerald-400'}`}>
              {isFull ? t('full') : `${availableSeats} ${t('seatsAvailable')} (${availableSeats}/${bus.totalSeats})`}
            </span>
          </div>
          {bus.boardingPoints && (
            <span className="text-[11px] text-slate-400 truncate max-w-[180px] sm:max-w-xs">
              📍 {bus.boardingPoints[0]}
            </span>
          )}
        </div>
      </div>

      {/* Prominent High-Visibility Buttons */}
      <div className="mt-3.5 space-y-2">
        {/* Book Seat Button */}
        <button
          onClick={() => setSelectedBusForBooking(bus)}
          disabled={isFull}
          className="w-full flex items-center justify-center space-x-2 py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 via-amber-400 to-amber-500 hover:from-amber-400 hover:to-amber-300 text-slate-950 font-black text-xs sm:text-sm shadow-md active:scale-95 transition-all disabled:opacity-40"
        >
          <Bus className="w-4 h-4" />
          <span>{isFull ? t('full') : t('bookSeatNow')}</span>
          <ChevronRight className="w-4 h-4" />
        </button>

        {/* Secondary Actions: Call & WhatsApp Share side-by-side */}
        <div className="grid grid-cols-2 gap-2">
          <a
            href={`tel:${bus.operatorPhone || '6201558789'}`}
            className="flex items-center justify-center space-x-1.5 py-2 px-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white text-xs font-bold border border-slate-700 active:scale-95 transition-all truncate"
          >
            <PhoneCall className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span className="truncate">{t('callNow')}</span>
          </a>

          <button
            onClick={handleShareOnWhatsApp}
            className="flex items-center justify-center space-x-1.5 py-2 px-2.5 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 hover:text-white text-xs font-bold border border-emerald-500/40 active:scale-95 transition-all truncate"
            title="Share bus departure details on WhatsApp"
          >
            <Share2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span className="truncate">WhatsApp</span>
          </button>
        </div>
      </div>
    </div>
  );
};
