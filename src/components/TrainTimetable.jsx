import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Train, 
  Search, 
  Clock, 
  Calendar, 
  MapPin, 
  ExternalLink, 
  Info, 
  ArrowRight,
  Filter,
  CheckCircle2,
  Radio,
  Share2,
  X,
  Compass,
  Smartphone,
  Sparkles,
  Zap
} from 'lucide-react';

export const TrainTimetable = () => {
  const { trains } = useApp();
  const [filterDestination, setFilterDestination] = useState('ALL');
  const [trainType, setTrainType] = useState('ALL'); // 'ALL', 'EXPRESS', 'MEMU'
  const [trainSearch, setTrainSearch] = useState('');
  
  // Custom Live Train Tracker Input (for any train number)
  const [customTrainNumber, setCustomTrainNumber] = useState('');
  
  // Modal for all tracker providers
  const [selectedTrainForTracking, setSelectedTrainForTracking] = useState(null);

  const destinations = [
    { id: 'ALL', label: 'All Routes (सभी रूट)' },
    { id: 'Patna', label: 'Patna (पटना)' },
    { id: 'Kiul', label: 'Kiul / Lakhisarai (किऊल)' },
    { id: 'Gaya', label: 'Gaya / Ranchi (गया)' },
    { id: 'Nawada', label: 'Nawada (नवादा)' },
    { id: 'Howrah', label: 'Howrah (कोलकाता)' }
  ];

  const popularQuickTrains = [
    { num: '13331', name: 'पटना इंटरसिटी' },
    { num: '03615', name: 'गया मेमू' },
    { num: '03616', name: 'किऊल मेमू' },
    { num: '18625', name: 'हटिया एक्सप्रेस' },
    { num: '13024', name: 'हावड़ा एक्सप्रेस' }
  ];

  const filteredTrains = trains.filter(t => {
    const matchesDest = filterDestination === 'ALL' || 
      t.toStation.toLowerCase().includes(filterDestination.toLowerCase()) ||
      t.trainName.toLowerCase().includes(filterDestination.toLowerCase());

    const isMemu = t.trainName.toLowerCase().includes('memu') || t.trainName.toLowerCase().includes('passenger') || (t.hindiName && t.hindiName.includes('मेमू'));
    const matchesType = trainType === 'ALL' ||
      (trainType === 'MEMU' && isMemu) ||
      (trainType === 'EXPRESS' && !isMemu);

    const query = trainSearch.trim().toLowerCase();
    const matchesSearch = !query ||
      t.trainNumber.toLowerCase().includes(query) ||
      t.trainName.toLowerCase().includes(query) ||
      t.hindiName.toLowerCase().includes(query) ||
      t.fromStation.toLowerCase().includes(query) ||
      t.toStation.toLowerCase().includes(query);

    return matchesDest && matchesType && matchesSearch;
  });

  const openLiveStatus = (trainNumber, provider = 'wimt') => {
    if (!trainNumber) return;
    const cleanNum = trainNumber.trim();
    let url = '';

    switch (provider) {
      case 'wimt':
        // Google Search for Where is My Train: Automatically opens Where is My Train widget/app on Android
        url = `https://www.google.com/search?q=where+is+my+train+${cleanNum}`;
        break;
      case 'confirmtkt':
        url = `https://www.confirmtkt.com/train-running-status/${cleanNum}`;
        break;
      case 'ntes':
        url = `https://enquiry.indianrail.gov.in/mntes/`;
        break;
      case 'railyatri':
        url = `https://www.railyatri.in/live-train-status/${cleanNum}`;
        break;
      case 'playstore':
        url = `https://play.google.com/store/apps/details?id=com.whereismytrain.android`;
        break;
      default:
        url = `https://www.google.com/search?q=where+is+my+train+${cleanNum}`;
    }

    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const shareTrainOnWhatsApp = (train) => {
    const text = `🚆 *शेखपुरा जंक्शन ट्रेन जानकारी*\n\n` +
      `*ट्रेन संख्या:* ${train.trainNumber}\n` +
      `*ट्रेन का नाम:* ${train.hindiName || train.trainName}\n` +
      `*रवानगी समय:* ${train.depTime} (${train.fromStation})\n` +
      `*गंतव्य:* ${train.toStation} (${train.arrTime})\n` +
      `*दिन:* ${train.daysOfRun}\n` +
      `*प्लेटफॉर्म:* ${train.platform}\n\n` +
      `📍 *Where is My Train लाइव लोकेशन लिंक:*\n` +
      `https://www.google.com/search?q=where+is+my+train+${train.trainNumber}\n\n` +
      `📲 शेखपुरा कनेक्ट ऐप डाउनलोड / इस्तेमाल करें:\n👉 https://sheikhpura.vercel.app/`;

    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="space-y-4 pb-28 px-4 pt-2">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-br from-indigo-950 via-slate-900 to-sky-950 p-4 sm:p-5 border border-indigo-800/40 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-6 -mr-6 w-36 h-36 rounded-full bg-emerald-500/10 blur-3xl pointer-events-none"></div>

        <div className="flex items-center justify-between mb-1 flex-wrap gap-2">
          <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider">
            <Train className="w-4 h-4" />
            <span>Indian Railways • शेखपुरा जंक्शन (SHK)</span>
          </div>
          <span className="flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-[11px] font-bold text-emerald-300">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
            </span>
            <span>Where is My Train Connected</span>
          </span>
        </div>

        <h1 className="text-xl sm:text-2xl font-black text-white">
          ट्रेन समय सारिणी & Where is My Train लाइव स्टेटस
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
          किऊल-गया और पटना रूट की सभी नियमित मेल/एक्सप्रेस व मेमू पैसेंजर ट्रेनें। लाइव रनिंग स्टेटस और कोच पोजीशन सीधे ट्रैक करें।
        </p>

        {/* Search Input for Timetable */}
        <div className="mt-3.5 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={trainSearch}
            onChange={(e) => setTrainSearch(e.target.value)}
            placeholder="समय सारिणी में खोजें: ट्रेन नंबर (जैसे 13331), नाम या गंतव्य..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 text-white placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:border-indigo-500 shadow-inner"
          />
        </div>
      </div>

      {/* Featured "Where is My Train" Universal Live Tracker Widget */}
      <div className="p-4 rounded-3xl bg-gradient-to-r from-emerald-950/80 via-slate-900 to-teal-950/80 border border-emerald-500/40 shadow-xl">
        <div className="flex items-center justify-between mb-2 flex-wrap gap-2">
          <div className="flex items-center space-x-2 text-emerald-400 text-xs font-black uppercase tracking-wider">
            <Radio className="w-4 h-4 animate-pulse text-emerald-400" />
            <span>Where is My Train™ • त्वरित जीपीएस लाइव ट्रैकर</span>
          </div>
          <button
            onClick={() => openLiveStatus('', 'playstore')}
            className="text-[11px] text-emerald-300 hover:text-white flex items-center space-x-1 font-semibold underline decoration-emerald-500/50"
            title="Google Play Store से Where is My Train ऐप डाउनलोड करें"
          >
            <Smartphone className="w-3 h-3" />
            <span>ऐप इंस्टॉल करें</span>
          </button>
        </div>

        <p className="text-xs text-slate-300">
          शेखपुरा या देश की किसी भी ट्रेन का वास्तविक समय लाइव लोकेशन, देरी और प्लेटफार्म देखें:
        </p>

        <form 
          onSubmit={(e) => {
            e.preventDefault();
            if (customTrainNumber.trim()) {
              openLiveStatus(customTrainNumber, 'wimt');
            }
          }}
          className="mt-3 flex items-center space-x-2"
        >
          <div className="relative flex-1">
            <input
              type="text"
              value={customTrainNumber}
              onChange={(e) => setCustomTrainNumber(e.target.value)}
              placeholder="कोई भी ट्रेन नंबर दर्ज करें (उदा. 13331, 03615, 12304)..."
              className="w-full pl-3 pr-3 py-2.5 rounded-xl bg-slate-900 border border-emerald-500/50 text-white placeholder-slate-400 text-xs sm:text-sm font-mono focus:outline-none focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400"
            />
          </div>
          <button
            type="submit"
            disabled={!customTrainNumber.trim()}
            className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 disabled:opacity-50 text-white text-xs sm:text-sm font-black transition-all shadow-md active:scale-95 flex items-center space-x-1.5 whitespace-nowrap"
          >
            <span>लाइव देखें</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </button>
        </form>

        {/* Quick Suggestion Chips for Sheikhpura Trains */}
        <div className="mt-2.5 flex items-center space-x-1.5 overflow-x-auto pb-1 scrollbar-none">
          <span className="text-[10px] text-slate-400 whitespace-nowrap">सुझाव:</span>
          {popularQuickTrains.map(item => (
            <button
              key={item.num}
              onClick={() => {
                setCustomTrainNumber(item.num);
                openLiveStatus(item.num, 'wimt');
              }}
              className="px-2 py-0.5 rounded-lg bg-emerald-950/60 hover:bg-emerald-800/80 border border-emerald-500/30 text-[10px] font-bold text-emerald-300 hover:text-white transition-all whitespace-nowrap flex items-center space-x-1"
            >
              <span className="font-mono">{item.num}</span>
              <span className="text-slate-300 font-normal">({item.name})</span>
            </button>
          ))}
        </div>
      </div>

      {/* Destination Filter Tabs */}
      <div className="flex space-x-2 overflow-x-auto pb-1 scrollbar-none">
        {destinations.map(d => (
          <button
            key={d.id}
            onClick={() => setFilterDestination(d.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border ${
              filterDestination === d.id
                ? 'bg-indigo-600 text-white border-indigo-500 shadow-md shadow-indigo-600/30'
                : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
            }`}
          >
            {d.label}
          </button>
        ))}
      </div>

      {/* Train Type Filter (All, Express, MEMU) */}
      <div className="flex space-x-2 pb-1">
        {[
          { id: 'ALL', label: 'सभी ट्रेनें (All)' },
          { id: 'EXPRESS', label: '⚡ एक्सप्रेस / इंटरसिटी' },
          { id: 'MEMU', label: '🚆 मेमू पैसेंजर (Local)' }
        ].map(type => (
          <button
            key={type.id}
            onClick={() => setTrainType(type.id)}
            className={`px-3 py-1 rounded-xl text-xs font-bold transition-all border ${
              trainType === type.id
                ? 'bg-sky-600 text-white border-sky-400 shadow-md'
                : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:bg-slate-800'
            }`}
          >
            {type.label}
          </button>
        ))}
      </div>

      {/* Train Cards Grid (Responsive: 1 col on mobile, 2 cols on Tablet / Large Screen) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {filteredTrains.length === 0 ? (
          <div className="col-span-full text-center py-12 bg-slate-900/60 rounded-2xl border border-slate-800 p-6">
            <Train className="w-10 h-10 text-slate-600 mx-auto mb-2" />
            <h3 className="text-sm font-bold text-white">कोई ट्रेन नहीं मिली</h3>
            <p className="text-xs text-slate-400 mt-1">
              कृपया दूसरा गंतव्य या ट्रेन संख्या खोजें।
            </p>
          </div>
        ) : (
          filteredTrains.map((train) => (
            <div
              key={train.id}
              className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800/90 hover:border-slate-700 shadow-lg transition-all flex flex-col justify-between"
            >
              <div>
                {/* Top Row: Train Number, Badge & Days */}
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-black tracking-wider px-2 py-0.5 rounded-md bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-mono">
                        #{train.trainNumber}
                      </span>
                      <span className="text-[11px] font-semibold text-emerald-400 flex items-center space-x-1">
                        <Calendar className="w-3 h-3" />
                        <span>{train.daysOfRun}</span>
                      </span>
                    </div>
                    <h3 className="text-sm sm:text-base font-extrabold text-white mt-1">
                      {train.hindiName || train.trainName}
                    </h3>
                    <p className="text-xs text-slate-400 font-medium">
                      {train.trainName}
                    </p>
                  </div>

                  <div className="text-right flex-shrink-0">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                      {train.platform}
                    </span>
                    <p className="text-[10px] text-slate-400 mt-1">
                      {train.classes}
                    </p>
                  </div>
                </div>

                {/* Timing & Route Stops Card */}
                <div className="mt-3 p-3 rounded-xl bg-slate-950/60 border border-slate-800/80 flex items-center justify-between">
                  <div className="text-left">
                    <span className="text-[10px] uppercase font-bold text-slate-400">Departure (रवानगी)</span>
                    <p className="text-base font-black text-amber-400">{train.depTime}</p>
                    <p className="text-[11px] text-slate-300 font-semibold">{train.fromStation}</p>
                  </div>

                  <div className="flex flex-col items-center px-2">
                    <span className="text-[10px] text-slate-400">Route</span>
                    <div className="w-16 h-0.5 bg-slate-700 my-1 relative">
                      <div className="w-2 h-2 rounded-full bg-indigo-400 absolute left-1/2 -top-0.5 -translate-x-1/2"></div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-indigo-400" />
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] uppercase font-bold text-slate-400">Arrival (आगमन)</span>
                    <p className="text-base font-black text-emerald-400">{train.arrTime}</p>
                    <p className="text-[11px] text-slate-300 font-semibold">{train.toStation}</p>
                  </div>
                </div>

                {/* Major Stops Pills */}
                {train.routeStops && train.routeStops.length > 0 && (
                  <div className="mt-2.5 flex items-center space-x-1 overflow-x-auto pb-1 text-[10px] text-slate-400 scrollbar-none">
                    <span className="font-semibold text-slate-400 whitespace-nowrap">Stops:</span>
                    {train.routeStops.map((st, idx) => (
                      <span 
                        key={idx} 
                        className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 whitespace-nowrap"
                      >
                        {st}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Action: Where is My Train Live Running Status & Options */}
              <div className="mt-3.5 pt-3 border-t border-slate-800/80 flex items-center justify-between flex-wrap gap-2">
                {/* Primary Where is My Train Action Button */}
                <button
                  onClick={() => openLiveStatus(train.trainNumber, 'wimt')}
                  className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-black transition-all shadow-md shadow-emerald-900/30 active:scale-95 border border-emerald-400/30 group"
                  title="Where is My Train (Google/App) में लाइव रनिंग स्टेटस देखें"
                >
                  <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-300 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
                  </span>
                  <span>Where is My Train</span>
                  <ExternalLink className="w-3 h-3 text-emerald-100 group-hover:translate-x-0.5 transition-transform" />
                </button>

                {/* Secondary Actions: More Trackers Modal & WhatsApp Share */}
                <div className="flex items-center space-x-1.5">
                  <button
                    onClick={() => openLiveStatus(train.trainNumber, 'ntes')}
                    className="px-2.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 text-xs font-semibold transition-all active:scale-95"
                    title="Indian Railways NTES सरकारी पोर्टल"
                  >
                    <span>NTES</span>
                  </button>

                  <button
                    onClick={() => setSelectedTrainForTracking(train)}
                    className="px-2.5 py-2 rounded-xl bg-indigo-950/60 hover:bg-indigo-900/80 text-indigo-300 hover:text-white border border-indigo-700/50 text-xs font-semibold transition-all active:scale-95 flex items-center space-x-1"
                    title="सभी लाइव ट्रैकर विकल्प देखें"
                  >
                    <Compass className="w-3.5 h-3.5" />
                    <span>विकल्प</span>
                  </button>

                  <button
                    onClick={() => shareTrainOnWhatsApp(train)}
                    className="p-2 rounded-xl bg-emerald-950/60 hover:bg-emerald-900/80 text-emerald-400 border border-emerald-700/40 transition-all active:scale-95"
                    title="WhatsApp पर ट्रेन विवरण और लाइव लिंक साझा करें"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Quick Sheikhpura Jn Station Live Board Information */}
      <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between text-xs flex-wrap gap-2">
        <div className="flex items-center space-x-2">
          <Info className="w-4 h-4 text-sky-400 flex-shrink-0" />
          <span className="text-slate-300">
            शेखपुरा जंक्शन स्टेशन बोर्ड (अगले 4 घंटे की आगमन / रवानगी):
          </span>
        </div>
        <button
          onClick={() => openLiveStatus('', 'ntes')}
          className="px-3 py-1.5 rounded-xl bg-sky-600/30 hover:bg-sky-600 text-sky-300 hover:text-white border border-sky-500/40 text-xs font-bold transition-all flex items-center space-x-1"
        >
          <span>NTES लाइव स्टेशन बोर्ड</span>
          <ExternalLink className="w-3 h-3" />
        </button>
      </div>

      {/* Modal: Full Live Tracking Providers & Details */}
      {selectedTrainForTracking && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-slate-900 border border-slate-700 rounded-3xl w-full max-w-md p-5 shadow-2xl relative space-y-4 max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-slate-800 pb-3">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="px-2 py-0.5 rounded bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-mono font-bold">
                    #{selectedTrainForTracking.trainNumber}
                  </span>
                  <span className="text-xs text-emerald-400 font-bold">लाइव जीपीएस ट्रैकर</span>
                </div>
                <h3 className="text-base font-black text-white mt-1">
                  {selectedTrainForTracking.hindiName || selectedTrainForTracking.trainName}
                </h3>
                <p className="text-xs text-slate-400">
                  {selectedTrainForTracking.fromStation} ➔ {selectedTrainForTracking.toStation} ({selectedTrainForTracking.depTime})
                </p>
              </div>

              <button
                onClick={() => setSelectedTrainForTracking(null)}
                className="p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Provider Options List */}
            <div className="space-y-2.5">
              <p className="text-xs font-bold text-slate-300">
                अपनी पसंद के ट्रैकर पर 1-टैप में लाइव स्टेटस देखें:
              </p>

              {/* 1. Where is My Train (Recommended) */}
              <button
                onClick={() => openLiveStatus(selectedTrainForTracking.trainNumber, 'wimt')}
                className="w-full flex items-center justify-between p-3 rounded-2xl bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 border border-emerald-500/50 hover:border-emerald-400 text-left transition-all group"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 font-black">
                    <Train className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-black text-white group-hover:text-emerald-300">
                        Where is My Train (गूगल)
                      </span>
                      <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                        सर्वश्रेष्ठ
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      रियल-टाइम ट्रेन लोकेशन, प्लेटफॉर्म नंबर व लेट/राइट टाइम
                    </p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-emerald-400 group-hover:translate-x-0.5 transition-transform flex-shrink-0" />
              </button>

              {/* 2. ConfirmTkt GPS Tracker */}
              <button
                onClick={() => openLiveStatus(selectedTrainForTracking.trainNumber, 'confirmtkt')}
                className="w-full flex items-center justify-between p-3 rounded-2xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700 hover:border-sky-500/50 text-left transition-all group"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-sky-500/20 border border-sky-500/40 flex items-center justify-center text-sky-400">
                    <Compass className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-white group-hover:text-sky-300">
                      ConfirmTkt GPS Tracker
                    </span>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      ट्रेन की गति, सटीक मैप लोकेशन और आगामी स्टेशन
                    </p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-white flex-shrink-0" />
              </button>

              {/* 3. Official Indian Railways NTES */}
              <button
                onClick={() => openLiveStatus(selectedTrainForTracking.trainNumber, 'ntes')}
                className="w-full flex items-center justify-between p-3 rounded-2xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700 hover:border-indigo-500/50 text-left transition-all group"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/20 border border-indigo-500/40 flex items-center justify-center text-indigo-400">
                    <Radio className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-white group-hover:text-indigo-300">
                      NTES (भारतीय रेल आधिकारिक)
                    </span>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      रेल मंत्रालय का आधिकारिक पूछताछ पोर्टल
                    </p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-white flex-shrink-0" />
              </button>

              {/* 4. RailYatri */}
              <button
                onClick={() => openLiveStatus(selectedTrainForTracking.trainNumber, 'railyatri')}
                className="w-full flex items-center justify-between p-3 rounded-2xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700 hover:border-amber-500/50 text-left transition-all group"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
                    <Zap className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-white group-hover:text-amber-300">
                      RailYatri Live
                    </span>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      कोच स्थिति, सीट नक्शा और खान-पान सुविधा
                    </p>
                  </div>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-white flex-shrink-0" />
              </button>
            </div>

            {/* Quick Actions at bottom */}
            <div className="pt-2 border-t border-slate-800 flex items-center space-x-2">
              <button
                onClick={() => shareTrainOnWhatsApp(selectedTrainForTracking)}
                className="flex-1 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all flex items-center justify-center space-x-1.5 shadow-md active:scale-95"
              >
                <Share2 className="w-4 h-4" />
                <span>WhatsApp पर शेयर करें</span>
              </button>

              <button
                onClick={() => setSelectedTrainForTracking(null)}
                className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition-all"
              >
                बंद करें
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
