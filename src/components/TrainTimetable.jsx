import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Train, 
  Search, 
  Clock, 
  Calendar, 
  MapPin, 
  Info, 
  ArrowRight,
  Filter,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Share2,
  Sparkles,
  Zap,
  Activity
} from 'lucide-react';

export const TrainTimetable = () => {
  const { trains, language } = useApp();
  const [statusFilter, setStatusFilter] = useState('ALL'); // 'ALL', 'RUNNING', 'CANCELLED'
  const [filterDestination, setFilterDestination] = useState('ALL');
  const [trainType, setTrainType] = useState('ALL'); // 'ALL', 'EXPRESS', 'MEMU'
  const [trainSearch, setTrainSearch] = useState('');

  const destinations = [
    { id: 'ALL', label: language === 'hi' ? 'सभी रूट (All)' : 'All Routes' },
    { id: 'Kiul', label: 'Kiul / Lakhisarai (किऊल)' },
    { id: 'Gaya', label: 'Gaya (गया)' },
    { id: 'Nawada', label: 'Nawada (नवादा)' },
    { id: 'Howrah', label: 'Howrah / Kolkata (हावड़ा)' }
  ];

  // Calculate status counts for Sheikhpura Jn trains
  const totalTrains = trains.length;
  const runningTrains = trains.filter(t => (t.status || 'running') === 'running');
  const cancelledTrains = trains.filter(t => t.status === 'cancelled');

  const filteredTrains = trains.filter(t => {
    // Status filter
    const trainStatus = t.status || 'running';
    if (statusFilter === 'RUNNING' && trainStatus !== 'running') return false;
    if (statusFilter === 'CANCELLED' && trainStatus !== 'cancelled') return false;

    // Destination filter
    const matchesDest = filterDestination === 'ALL' || 
      t.toStation.toLowerCase().includes(filterDestination.toLowerCase()) ||
      t.trainName.toLowerCase().includes(filterDestination.toLowerCase()) ||
      (t.routeStops && t.routeStops.some(s => s.toLowerCase().includes(filterDestination.toLowerCase())));

    // Type filter
    const isMemu = t.trainName.toLowerCase().includes('memu') || 
                   t.trainName.toLowerCase().includes('passenger') || 
                   (t.hindiName && t.hindiName.includes('मेमू'));
    const matchesType = trainType === 'ALL' ||
      (trainType === 'MEMU' && isMemu) ||
      (trainType === 'EXPRESS' && !isMemu);

    // Search query
    const query = trainSearch.trim().toLowerCase();
    const matchesSearch = !query ||
      t.trainNumber.toLowerCase().includes(query) ||
      t.trainName.toLowerCase().includes(query) ||
      (t.hindiName && t.hindiName.toLowerCase().includes(query)) ||
      t.fromStation.toLowerCase().includes(query) ||
      t.toStation.toLowerCase().includes(query);

    return matchesDest && matchesType && matchesSearch;
  });

  const shareTrainOnWhatsApp = (train) => {
    const isCancelled = train.status === 'cancelled';
    const statusText = isCancelled 
      ? `🔴 *आज रद्द (CANCELLED TODAY)*\n⚠️ *प्रभावित रेलखंड:* ${train.cancelledRoute || 'किऊल-शेखपुरा-गया रेलखंड'}\n📌 *कारण:* ${train.cancellationReason || 'सुरक्षा एवं तकनीकी कारण'}\n📅 *तारीख:* ${train.cancellationDate || 'आज'}`
      : `🟢 *सामान्य परिचालन (RUNNING TODAY)*`;

    const text = `🚆 *शेखपुरा जंक्शन (SHK) ट्रेन सूचना*\n\n` +
      `*ट्रेन नंबर:* ${train.trainNumber}\n` +
      `*ट्रेन नाम:* ${train.hindiName || train.trainName}\n` +
      `*स्थिति:* ${statusText}\n` +
      `*रवानगी समय (SHK):* ${train.depTime} (${train.fromStation})\n` +
      `*गंतव्य:* ${train.toStation} (${train.arrTime})\n` +
      `*दिन:* ${train.daysOfRun}\n` +
      `*प्लेटफॉर्म:* ${train.platform}\n\n` +
      `📲 शेखपुरा कनेक्ट पर ट्रेनों की लाइव रनिंग व रद्द सूची देखें:\n👉 https://sheikhpura.vercel.app/`;

    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="space-y-4 pb-28 px-4 pt-2">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-br from-indigo-950 via-slate-900 to-slate-950 p-4 sm:p-5 border border-indigo-800/40 shadow-xl relative overflow-hidden">
        <div className="flex items-center justify-between mb-1 flex-wrap gap-2">
          <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider">
            <Train className="w-4 h-4" />
            <span>पूर्व मध्य रेलवे (ECR) • शेखपुरा जंक्शन (SHK)</span>
          </div>
          <span className="flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-indigo-500/20 border border-indigo-500/40 text-[11px] font-bold text-indigo-300">
            <Activity className="w-3 h-3 text-indigo-400" />
            <span>किऊल - गया मुख्य रेलखंड</span>
          </span>
        </div>

        <h1 className="text-xl sm:text-2xl font-black text-white">
          शेखपुरा जंक्शन ट्रेन समय सारिणी
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
          किऊल-शेखपुरा-नवादा-गया रेलखंड से गुजरने वाली सभी एक्सप्रेस एवं मेमू पैसेंजर ट्रेनें। आज की चालू एवं रद्द ट्रेनों की आधिकारिक स्थिति।
        </p>

        {/* Search Input for Timetable */}
        <div className="mt-3.5 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={trainSearch}
            onChange={(e) => setTrainSearch(e.target.value)}
            placeholder="ट्रेन नंबर (उदा. 13024, 03615), नाम या गंतव्य खोजें..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 text-white placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:border-indigo-500 shadow-inner"
          />
        </div>
      </div>

      {/* 3-Card Status Dashboard: Total, Running Today, Cancelled Today */}
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        {/* 1. Total SHK Trains */}
        <button
          type="button"
          onClick={() => setStatusFilter('ALL')}
          className={`p-3 sm:p-4 rounded-2xl border transition-all text-left flex flex-col justify-between active:scale-95 ${
            statusFilter === 'ALL'
              ? 'bg-slate-800 border-indigo-500 shadow-lg shadow-indigo-900/20 ring-2 ring-indigo-500/30'
              : 'bg-slate-900/90 border-slate-800 hover:bg-slate-800/80'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] sm:text-xs font-bold text-slate-400">कुल ट्रेनें</span>
            <Train className="w-4 h-4 text-indigo-400" />
          </div>
          <div className="mt-2">
            <span className="text-lg sm:text-2xl font-black text-white font-mono">{totalTrains}</span>
            <p className="text-[10px] text-slate-400 mt-0.5 truncate">SHK स्टेशन</p>
          </div>
        </button>

        {/* 2. Running Today */}
        <button
          type="button"
          onClick={() => setStatusFilter('RUNNING')}
          className={`p-3 sm:p-4 rounded-2xl border transition-all text-left flex flex-col justify-between active:scale-95 ${
            statusFilter === 'RUNNING'
              ? 'bg-emerald-950/60 border-emerald-500 shadow-lg shadow-emerald-900/30 ring-2 ring-emerald-500/30'
              : 'bg-slate-900/90 border-slate-800 hover:bg-slate-800/80'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] sm:text-xs font-bold text-emerald-400">चल रही हैं</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          </div>
          <div className="mt-2">
            <div className="flex items-baseline space-x-1.5">
              <span className="text-lg sm:text-2xl font-black text-emerald-400 font-mono">{runningTrains.length}</span>
              <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                Running
              </span>
            </div>
            <p className="text-[10px] text-emerald-300/80 mt-0.5 truncate">सामान्य परिचालन</p>
          </div>
        </button>

        {/* 3. Cancelled Today */}
        <button
          type="button"
          onClick={() => setStatusFilter('CANCELLED')}
          className={`p-3 sm:p-4 rounded-2xl border transition-all text-left flex flex-col justify-between active:scale-95 ${
            statusFilter === 'CANCELLED'
              ? 'bg-rose-950/70 border-rose-500 shadow-lg shadow-rose-900/30 ring-2 ring-rose-500/40'
              : 'bg-slate-900/90 border-slate-800 hover:bg-slate-800/80'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="text-[11px] sm:text-xs font-bold text-rose-400">आज रद्द</span>
            <XCircle className={`w-4 h-4 text-rose-400 ${cancelledTrains.length > 0 ? 'animate-pulse' : ''}`} />
          </div>
          <div className="mt-2">
            <div className="flex items-baseline space-x-1.5">
              <span className="text-lg sm:text-2xl font-black text-rose-400 font-mono">{cancelledTrains.length}</span>
              {cancelledTrains.length > 0 && (
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 animate-pulse">
                  Alert
                </span>
              )}
            </div>
            <p className="text-[10px] text-rose-300/80 mt-0.5 truncate">प्रभावित ट्रेनें</p>
          </div>
        </button>
      </div>

      {/* Status & Category Filter Pills */}
      <div className="space-y-2">
        {/* Status Pills */}
        <div className="flex items-center space-x-2 overflow-x-auto pb-1 scrollbar-none">
          <span className="text-xs text-slate-400 font-bold whitespace-nowrap">स्थिति:</span>
          <button
            onClick={() => setStatusFilter('ALL')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border whitespace-nowrap ${
              statusFilter === 'ALL'
                ? 'bg-indigo-600 text-white border-indigo-500 shadow-md'
                : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
            }`}
          >
            सभी ट्रेनें ({totalTrains})
          </button>
          <button
            onClick={() => setStatusFilter('RUNNING')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border whitespace-nowrap flex items-center space-x-1 ${
              statusFilter === 'RUNNING'
                ? 'bg-emerald-600 text-white border-emerald-500 shadow-md'
                : 'bg-slate-900 text-emerald-400 border-slate-800 hover:bg-slate-800'
            }`}
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>🟢 चल रही हैं ({runningTrains.length})</span>
          </button>
          <button
            onClick={() => setStatusFilter('CANCELLED')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border whitespace-nowrap flex items-center space-x-1 ${
              statusFilter === 'CANCELLED'
                ? 'bg-rose-600 text-white border-rose-500 shadow-md'
                : 'bg-slate-900 text-rose-400 border-slate-800 hover:bg-slate-800'
            }`}
          >
            <XCircle className="w-3.5 h-3.5" />
            <span>🔴 आज रद्द ({cancelledTrains.length})</span>
          </button>
        </div>

        {/* Destination Pills */}
        <div className="flex space-x-2 overflow-x-auto pb-1 scrollbar-none">
          {destinations.map(d => (
            <button
              key={d.id}
              onClick={() => setFilterDestination(d.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border ${
                filterDestination === d.id
                  ? 'bg-sky-600 text-white border-sky-500 shadow-md shadow-sky-600/30'
                  : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>

        {/* Train Type (Express / MEMU) */}
        <div className="flex space-x-2 pb-1">
          {[
            { id: 'ALL', label: 'सभी प्रकार' },
            { id: 'EXPRESS', label: '⚡ एक्सप्रेस (Express)' },
            { id: 'MEMU', label: '🚆 मेमू पैसेंजर (MEMU Local)' }
          ].map(type => (
            <button
              key={type.id}
              onClick={() => setTrainType(type.id)}
              className={`px-3 py-1 rounded-xl text-xs font-bold transition-all border ${
                trainType === type.id
                  ? 'bg-slate-800 text-amber-300 border-amber-500/50 shadow-sm'
                  : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:bg-slate-800'
              }`}
            >
              {type.label}
            </button>
          ))}
        </div>
      </div>

      {/* Train Cards List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {filteredTrains.length === 0 ? (
          <div className="col-span-full text-center py-12 bg-slate-900/60 rounded-3xl border border-slate-800 p-6">
            <Train className="w-10 h-10 text-slate-600 mx-auto mb-2" />
            <h3 className="text-sm font-bold text-white">कोई ट्रेन नहीं मिली</h3>
            <p className="text-xs text-slate-400 mt-1">
              चयनित फिल्टर के अनुसार कोई ट्रेन उपलब्ध नहीं है। कृपया दूसरे फिल्टर का चयन करें।
            </p>
          </div>
        ) : (
          filteredTrains.map((train) => {
            const isCancelled = train.status === 'cancelled';

            return (
              <div
                key={train.id}
                className={`p-4 rounded-3xl border transition-all flex flex-col justify-between shadow-xl ${
                  isCancelled
                    ? 'bg-rose-950/20 border-rose-500/50 hover:border-rose-400'
                    : 'bg-slate-900/90 border-slate-800/90 hover:border-slate-700'
                }`}
              >
                <div>
                  {/* Top Status Header Bar */}
                  <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-slate-800/80">
                    <div className="flex items-center space-x-2">
                      <span className="text-xs font-black tracking-wider px-2 py-0.5 rounded-md bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-mono">
                        #{train.trainNumber}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-400 flex items-center space-x-1">
                        <Calendar className="w-3 h-3 text-slate-500" />
                        <span>{train.daysOfRun}</span>
                      </span>
                    </div>

                    {/* Status Badge */}
                    {isCancelled ? (
                      <span className="flex items-center space-x-1 px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/50 text-[11px] font-black animate-pulse">
                        <XCircle className="w-3.5 h-3.5 text-rose-400" />
                        <span>आज रद्द (Cancelled)</span>
                      </span>
                    ) : (
                      <span className="flex items-center space-x-1 px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[11px] font-bold">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                        <span>चल रही है (Running)</span>
                      </span>
                    )}
                  </div>

                  {/* Train Names */}
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-base font-extrabold text-white">
                        {train.hindiName || train.trainName}
                      </h3>
                      <p className="text-xs text-slate-400 font-medium">
                        {train.trainName}
                      </p>
                    </div>

                    <div className="text-right shrink-0">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
                        {train.platform}
                      </span>
                      <p className="text-[10px] text-slate-400 mt-1">
                        {train.classes}
                      </p>
                    </div>
                  </div>

                  {/* CANCELLED TRAIN SPECIFIC HIGHLIGHTED NOTICE */}
                  {isCancelled && (
                    <div className="mt-3 p-3 rounded-2xl bg-rose-950/70 border border-rose-500/60 text-xs space-y-1.5 shadow-md">
                      <div className="flex items-center space-x-1.5 text-rose-300 font-black">
                        <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                        <span>ट्रेन कैंसिलेशन विवरण:</span>
                      </div>
                      <div className="text-slate-200 pl-5 space-y-0.5">
                        <p>
                          <strong className="text-rose-200">प्रभावित सेक्शन:</strong> {train.cancelledRoute || "किऊल - शेखपुरा - गया रेलखंड पर रद्द"}
                        </p>
                        {train.cancellationReason && (
                          <p>
                            <strong className="text-rose-200">कारण:</strong> {train.cancellationReason}
                          </p>
                        )}
                        {train.cancellationDate && (
                          <p className="text-[11px] text-rose-300/80">
                            <strong>प्रभावी तारीख:</strong> {train.cancellationDate}
                          </p>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Timing & Route Stops Card */}
                  <div className="mt-3 p-3 rounded-2xl bg-slate-950/70 border border-slate-800/80 flex items-center justify-between">
                    <div className="text-left">
                      <span className="text-[10px] uppercase font-bold text-slate-400">Departure (रवानगी)</span>
                      <p className={`text-base font-black ${isCancelled ? 'text-slate-400 line-through' : 'text-amber-400'}`}>
                        {train.depTime}
                      </p>
                      <p className="text-[11px] text-slate-300 font-semibold">{train.fromStation}</p>
                    </div>

                    <div className="flex flex-col items-center px-2">
                      <span className="text-[10px] text-slate-400 font-medium">रूट</span>
                      <div className="w-16 h-0.5 bg-slate-700 my-1 relative">
                        <div className={`w-2 h-2 rounded-full absolute left-1/2 -top-0.5 -translate-x-1/2 ${isCancelled ? 'bg-rose-400' : 'bg-indigo-400'}`}></div>
                      </div>
                      <ArrowRight className={`w-3.5 h-3.5 ${isCancelled ? 'text-rose-400' : 'text-indigo-400'}`} />
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] uppercase font-bold text-slate-400">Arrival (आगमन)</span>
                      <p className={`text-base font-black ${isCancelled ? 'text-slate-400 line-through' : 'text-emerald-400'}`}>
                        {train.arrTime}
                      </p>
                      <p className="text-[11px] text-slate-300 font-semibold">{train.toStation}</p>
                    </div>
                  </div>

                  {/* Major Stops Pills */}
                  {train.routeStops && train.routeStops.length > 0 && (
                    <div className="mt-2.5 flex items-center space-x-1 overflow-x-auto pb-1 text-[10px] text-slate-400 scrollbar-none">
                      <span className="font-semibold text-slate-400 whitespace-nowrap">रूट ठहराव:</span>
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

                {/* Bottom Action: WhatsApp Share Button Only */}
                <div className="mt-3.5 pt-3 border-t border-slate-800/80 flex items-center justify-between">
                  <div className="text-[11px] text-slate-400 flex items-center space-x-1">
                    <Info className="w-3.5 h-3.5 text-slate-500" />
                    <span>{isCancelled ? 'यात्रियों को सतर्क करें' : 'समय सारिणी शेयर करें'}</span>
                  </div>

                  <button
                    onClick={() => shareTrainOnWhatsApp(train)}
                    className={`flex items-center space-x-1.5 px-3.5 py-2 rounded-xl text-xs font-bold transition-all active:scale-95 shadow-md ${
                      isCancelled
                        ? 'bg-rose-600 hover:bg-rose-500 text-white shadow-rose-900/30'
                        : 'bg-emerald-600/30 hover:bg-emerald-600 text-emerald-300 hover:text-white border border-emerald-500/40 shadow-emerald-900/20'
                    }`}
                    title="WhatsApp पर ट्रेन स्थिति और समय साझा करें"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                    <span>{isCancelled ? 'रद्द सूचना शेयर करें' : 'WhatsApp शेयर'}</span>
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Sheikhpura Jn Station Advisory Note */}
      <div className="p-4 rounded-3xl bg-slate-900/80 border border-slate-800 text-xs text-slate-300 space-y-1">
        <div className="flex items-center space-x-2 font-bold text-white">
          <Info className="w-4 h-4 text-sky-400 shrink-0" />
          <span>शेखपुरा जंक्शन (स्टेशन कोड: SHK) - महत्वपूर्ण रेल सूचना</span>
        </div>
        <p className="text-slate-400 pl-6 text-[11px] leading-relaxed">
          शेखपुरा जंक्शन पूर्व मध्य रेलवे के दानापुर मंडल के तहत किऊल-गया रेलमार्ग पर स्थित है। सभी एक्सप्रेस एवं मेमू पैसेंजर ट्रेनों का ठहराव प्लेटफार्म 1 व 2 पर होता है। कोहरे या रेलवे मेंटेनेंस के दौरान होने वाले रद्दीकरण की जानकारी ऊपर अपडेट रहती है।
        </p>
      </div>
    </div>
  );
};
