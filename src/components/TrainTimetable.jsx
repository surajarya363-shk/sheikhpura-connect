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
  CheckCircle2
} from 'lucide-react';

export const TrainTimetable = () => {
  const { trains } = useApp();
  const [filterDestination, setFilterDestination] = useState('ALL');
  const [trainType, setTrainType] = useState('ALL'); // 'ALL', 'EXPRESS', 'MEMU'
  const [trainSearch, setTrainSearch] = useState('');

  const destinations = [
    { id: 'ALL', label: 'All Routes (सभी रूट)' },
    { id: 'Patna', label: 'Patna (पटना)' },
    { id: 'Kiul', label: 'Kiul / Lakhisarai (किऊल)' },
    { id: 'Gaya', label: 'Gaya / Ranchi (गया)' },
    { id: 'Nawada', label: 'Nawada (नवादा)' },
    { id: 'Howrah', label: 'Howrah (कोलकाता)' }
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

  const openLiveStatus = (trainNumber, provider = 'railyatri') => {
    const url = provider === 'ntes'
      ? `https://enquiry.indianrail.gov.in/mntes/`
      : `https://www.railyatri.in/live-train-status/${trainNumber}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="space-y-4 pb-24 px-4 pt-2">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-br from-indigo-950 via-slate-900 to-sky-950 p-4 border border-indigo-800/40 shadow-xl">
        <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
          <Train className="w-4 h-4" />
          <span>Indian Railways • शेखपुरा जंक्शन (SHK)</span>
        </div>
        <h1 className="text-xl font-black text-white">
          ट्रेन समय सारिणी & लाइव रनिंग स्टेटस
        </h1>
        <p className="text-xs text-slate-300 mt-0.5">
          किऊल-गया और पटना रूट की सभी नियमित मेल/एक्सप्रेस व मेमू पैसेंजर ट्रेनें।
        </p>

        {/* Search Input */}
        <div className="mt-3 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={trainSearch}
            onChange={(e) => setTrainSearch(e.target.value)}
            placeholder="ट्रेन नंबर (जैसे 13331) या नाम खोजें..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 text-white placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:border-indigo-500 shadow-inner"
          />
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

      {/* Train Cards List */}
      <div className="space-y-3">
        {filteredTrains.length === 0 ? (
          <div className="text-center py-12 bg-slate-900/60 rounded-2xl border border-slate-800 p-6">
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
              className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800/90 hover:border-slate-700 shadow-lg transition-all"
            >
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

                <div className="text-right">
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
                <div className="mt-2.5 flex items-center space-x-1 overflow-x-auto pb-1 text-[10px] text-slate-400">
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

              {/* Action: Check Live Running Status */}
              <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex items-center justify-between flex-wrap gap-2">
                <div className="text-[11px] text-slate-400 flex items-center space-x-1">
                  <Info className="w-3.5 h-3.5 text-sky-400" />
                  <span>लाइव रनिंग स्टेटस (Live Status):</span>
                </div>

                <div className="flex items-center space-x-1.5">
                  <button
                    onClick={() => openLiveStatus(train.trainNumber, 'railyatri')}
                    className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-gradient-to-r from-indigo-600 to-sky-600 hover:from-indigo-500 hover:to-sky-500 text-white text-xs font-bold transition-all shadow-md active:scale-95"
                    title="Check Live Status on RailYatri"
                  >
                    <span>RailYatri</span>
                    <ExternalLink className="w-3 h-3" />
                  </button>

                  <button
                    onClick={() => openLiveStatus(train.trainNumber, 'ntes')}
                    className="flex items-center space-x-1 px-2.5 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 text-xs font-semibold transition-all active:scale-95"
                    title="Check Live Status on Indian Railways NTES"
                  >
                    <span>NTES</span>
                    <ExternalLink className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
