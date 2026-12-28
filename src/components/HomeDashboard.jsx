import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CityAlertBanner } from './CityAlertBanner';
import { NextBusSmartCard } from './NextBusSmartCard';
import { formatTimeAgo } from '../utils/timeAgo';
import { FacebookIcon } from './common/FacebookIcon';
import { 
  Search, 
  PhoneCall, 
  Bus, 
  Train, 
  HeartPulse, 
  Droplet, 
  Wrench, 
  Zap, 
  Flame, 
  ShieldAlert, 
  ArrowRight, 
  Ticket, 
  MapPin, 
  Clock, 
  Sparkles,
  ExternalLink,
  ChevronRight,
  CheckCircle2,
  AlertCircle,
  Award,
  Globe,
  Heart,
  Share2,
  MessageSquare,
  GraduationCap,
  Wheat,
  HelpCircle,
  Fuel,
  TrendingUp,
  TrendingDown,
  School,
  Car,
  Star
} from 'lucide-react';

export const HomeDashboard = () => {
  const { 
    setCurrentTab, 
    searchQuery, 
    setSearchQuery, 
    buses, 
    trains, 
    directory, 
    bloodDonors, 
    news, 
    studentsCorner,
    mandiBhav,
    goldSilverRates,
    utilities,
    communityHelp,
    schoolsColleges = [],
    vehicles = [],
    showVehicleRatings = true,
    appFeatures,
    setSelectedBusForBooking,
    setActiveTicket,
    setShowSOSModal,
    liveWeather,
    founderInfo,
    setShowAboutModal,
    language,
    t
  } = useApp();

  const [activeSearchFilter, setActiveSearchFilter] = useState('all'); // all, buses, trains, directory, blood

  // Filter search results across all datasets
  const query = (searchQuery || '').trim().toLowerCase();

  const matchedBuses = query ? buses.filter(b => 
    b.name.toLowerCase().includes(query) ||
    b.to.toLowerCase().includes(query) ||
    b.from.toLowerCase().includes(query) ||
    b.busNumber.toLowerCase().includes(query)
  ) : [];

  const matchedTrains = query ? trains.filter(t => 
    t.trainNumber.toLowerCase().includes(query) ||
    t.trainName.toLowerCase().includes(query) ||
    t.hindiName.toLowerCase().includes(query) ||
    t.toStation.toLowerCase().includes(query)
  ) : [];

  const matchedDirectory = query ? directory.filter(d => 
    d.name.toLowerCase().includes(query) ||
    d.specialty.toLowerCase().includes(query) ||
    d.address.toLowerCase().includes(query) ||
    d.category.toLowerCase().includes(query)
  ) : [];

  const matchedDonors = query ? bloodDonors.filter(bd => 
    bd.bloodGroup.toLowerCase().includes(query) ||
    bd.name.toLowerCase().includes(query) ||
    bd.area.toLowerCase().includes(query)
  ) : [];

  const matchedVehicles = query ? vehicles.filter(v =>
    v.driverName.toLowerCase().includes(query) ||
    v.model.toLowerCase().includes(query) ||
    v.type.toLowerCase().includes(query) ||
    (v.route && v.route.toLowerCase().includes(query)) ||
    (v.stand && v.stand.toLowerCase().includes(query))
  ) : [];

  const totalResults = matchedBuses.length + matchedTrains.length + matchedDirectory.length + matchedDonors.length + matchedVehicles.length;

  // Retrieve user's locally saved tickets
  const myTickets = (() => {
    try {
      return JSON.parse(localStorage.getItem('shk_my_tickets') || '[]');
    } catch {
      return [];
    }
  })();

  const popularRoutes = [
    { destination: "Patna (पटना)", duration: "3h 30m", fare: "₹220+", count: "14+ Buses daily", icon: Bus, route: "Patna" },
    { destination: "Bihar Sharif (बिहारशरीफ)", duration: "1h 15m", fare: "₹80", count: "18+ Buses daily", icon: Bus, route: "Bihar Sharif" },
    { destination: "Kiul / Lakhisarai (किऊल)", duration: "45m", fare: "₹45+", count: "MEMU Trains & Buses", icon: Train, route: "Kiul" },
    { destination: "Nawada (नवादा)", duration: "1h 30m", fare: "₹90", count: "10+ Buses daily", icon: Bus, route: "Nawada" }
  ];

  return (
    <div className="space-y-4 pb-24">
      {/* City Pinned Alert Banner */}
      {appFeatures?.cityAlert !== false && <CityAlertBanner />}

      {/* Hero Welcome & Quick Search Bar */}
      <div className="px-4 pt-2">
        <div className="relative rounded-3xl bg-gradient-to-br from-sky-950 via-slate-900 to-indigo-950 p-5 border border-sky-800/40 shadow-xl overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 -mt-8 -mr-8 w-44 h-44 rounded-full bg-sky-500/10 blur-3xl pointer-events-none"></div>

          <div className="flex items-center justify-between mb-1 flex-wrap gap-2">
            <div className="flex items-center space-x-2 text-sky-400 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              <span>Sheikhpura District Hub • स्मार्ट सिटी सेवा</span>
            </div>
            {liveWeather && (
              <div className="flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-slate-900/80 border border-slate-700/80 text-[11px] font-bold text-amber-300">
                <span>☀️ {liveWeather.temp}°C</span>
                <span className="text-[10px] text-slate-300 font-normal">शेखपुरा ({liveWeather.condition.split(' ')[0]})</span>
              </div>
            )}
          </div>

          <h1 className="text-xl sm:text-2xl font-black text-white leading-tight">
            {language === 'hi' ? 'शेख़पुरा नागरिक सुविधा एवं बस टिकट पोर्टल' : 'Sheikhpura Citizen Services & Bus Booking'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-md">
            {language === 'hi'
              ? 'बस सीट बुक करें, शेखपुरा जंक्शन की ट्रेन समय देखें, स्थानीय डॉक्टर्स और ब्लड डोनर्स से सीधे संपर्क करें।'
              : 'Book bus seats, check live train schedules, and contact local doctors & blood donors directly.'}
          </p>

          {/* Quick Search Input */}
          <div className="mt-4 relative">
            <div className="relative flex items-center">
              <Search className="w-5 h-5 text-slate-400 absolute left-3.5 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={language === 'hi' ? "खोजें: बस, ट्रेन, पटना, डॉक्टर, B+ ब्लड..." : "Search: Bus, Train, Patna, Doctor, Blood..."}
                className="w-full pl-11 pr-10 py-3 rounded-2xl bg-slate-900/90 border border-slate-700/80 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 shadow-inner transition-all"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 text-xs bg-slate-800 text-slate-300 hover:text-white px-2 py-1 rounded-md"
                >
                  Clear
                </button>
              )}
            </div>
          </div>

          {/* Quick-tap Filter Chips (Tap to filter without typing) */}
          <div className="mt-3.5 pt-2.5 border-t border-slate-800/80">
            <p className="text-[11px] font-bold text-slate-400 mb-1.5 flex items-center space-x-1">
              <Sparkles className="w-3 h-3 text-amber-400" />
              <span>{t('quickFilters')}</span>
            </p>
            <div className="flex space-x-1.5 overflow-x-auto pb-1 scrollbar-none">
              {[
                { feature: 'localRides', label: language === 'hi' ? '🛺 ई-रिक्शा & कार' : '🛺 Cabs & Auto', action: () => setCurrentTab('vehicles') },
                { feature: 'schools', label: language === 'hi' ? '🏫 स्कूल & कॉलेज' : '🏫 Schools & Colleges', action: () => setCurrentTab('schools') },
                { feature: 'students', label: language === 'hi' ? '🎓 छात्र कॉर्नर' : '🎓 Students', action: () => setCurrentTab('students') },
                { feature: 'mandi', label: language === 'hi' ? '🌾 मंडी भाव' : '🌾 Mandi Rates', action: () => setCurrentTab('mandi') },
                { feature: 'goldSilver', label: language === 'hi' ? '✨ सोना-चांदी' : '✨ Gold/Silver', action: () => setCurrentTab('mandi') },
                { feature: 'help', label: language === 'hi' ? '🚨 खोया-पाया' : '🚨 Lost & Found', action: () => setCurrentTab('help') },
                { feature: 'mandi', label: language === 'hi' ? '🔥 गैस & बिजली' : '🔥 Utilities', action: () => setCurrentTab('mandi') },
                { feature: 'buses', label: language === 'hi' ? '🚌 पटना बस' : '🚌 Patna Bus', action: () => { setCurrentTab('buses'); setSearchQuery('Patna'); } },
                { feature: 'buses', label: language === 'hi' ? '🚌 बिहारशरीफ' : '🚌 Bihar Sharif', action: () => { setCurrentTab('buses'); setSearchQuery('Bihar Sharif'); } },
                { feature: 'buses', label: language === 'hi' ? '🚌 नवादा' : '🚌 Nawada', action: () => { setCurrentTab('buses'); setSearchQuery('Nawada'); } },
                { feature: 'buses', label: language === 'hi' ? '🚌 जमुई' : '🚌 Jamui', action: () => { setCurrentTab('buses'); setSearchQuery('Jamui'); } },
                { feature: 'trains', label: language === 'hi' ? '🚆 ट्रेन समय' : '🚆 Trains', action: () => { setCurrentTab('trains'); } },
                { feature: 'directory', label: language === 'hi' ? '🏥 डॉक्टर्स' : '🏥 Doctors', action: () => { setCurrentTab('directory'); } },
                { feature: 'directory', label: language === 'hi' ? '💊 दवा दुकान' : '💊 Medical', action: () => { setCurrentTab('directory'); } },
                { feature: 'directory', label: language === 'hi' ? '🩸 ब्लड डोनर' : '🩸 Blood', action: () => { setCurrentTab('directory'); } },
              ].filter(chip => !chip.feature || appFeatures?.[chip.feature] !== false).map((chip, idx) => (
                <button
                  key={idx}
                  onClick={chip.action}
                  className="px-3 py-1.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 border border-slate-700/80 text-xs font-bold whitespace-nowrap active:scale-95 transition-all shadow-sm hover:border-sky-500/50 hover:text-sky-300"
                >
                  {chip.label}
                </button>
              ))}
            </div>
          </div>

          {/* Search Result Dropdown/Card if query exists */}
          {query && (
            <div className="mt-3 p-3 bg-slate-900 border border-slate-700 rounded-2xl space-y-3 max-h-80 overflow-y-auto">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-xs font-bold text-sky-400">
                  खोज परिणाम (Search Results: {totalResults})
                </span>
                <span className="text-[11px] text-slate-400">
                  "{searchQuery}"
                </span>
              </div>

              {totalResults === 0 ? (
                <div className="text-center py-4 text-xs text-slate-400">
                  कोई परिणाम नहीं मिला। कृपया दूसरा शब्द खोजें।
                </div>
              ) : (
                <div className="space-y-2">
                  {/* Buses matches */}
                  {matchedBuses.slice(0, 3).map(b => (
                    <div 
                      key={b.id} 
                      onClick={() => {
                        setSelectedBusForBooking(b);
                        setCurrentTab('buses');
                        setSearchQuery('');
                      }}
                      className="flex items-center justify-between p-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 cursor-pointer border border-slate-700/60"
                    >
                      <div className="flex items-center space-x-2.5">
                        <Bus className="w-4 h-4 text-amber-400 flex-shrink-0" />
                        <div>
                          <p className="text-xs font-bold text-white">{b.name}</p>
                          <p className="text-[11px] text-slate-300">{b.from} ➔ {b.to} ({b.departureTime})</p>
                        </div>
                      </div>
                      <span className="text-xs font-bold text-emerald-400">₹{b.price}</span>
                    </div>
                  ))}

                  {/* Trains matches */}
                  {matchedTrains.slice(0, 3).map(t => (
                    <div 
                      key={t.id} 
                      className="flex items-center justify-between p-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 border border-slate-700/60"
                    >
                      <div 
                        onClick={() => {
                          setCurrentTab('trains');
                          setSearchQuery('');
                        }}
                        className="flex items-center space-x-2.5 flex-1 cursor-pointer"
                      >
                        <Train className="w-4 h-4 text-sky-400 flex-shrink-0" />
                        <div>
                          <p className="text-xs font-bold text-white">{t.trainNumber} - {t.hindiName || t.trainName}</p>
                          <p className="text-[11px] text-slate-300">{t.depTime} • {t.toStation}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-1.5">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            window.open(`https://www.google.com/search?q=where+is+my+train+${t.trainNumber}`, '_blank', 'noopener,noreferrer');
                          }}
                          className="px-2 py-1 rounded-lg bg-emerald-600/30 hover:bg-emerald-600 text-emerald-300 hover:text-white border border-emerald-500/40 text-[10px] font-bold flex items-center space-x-1 transition-all"
                          title="Where is My Train में लाइव देखें"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                          <span>Where is My Train</span>
                        </button>
                        <ChevronRight 
                          onClick={() => {
                            setCurrentTab('trains');
                            setSearchQuery('');
                          }} 
                          className="w-4 h-4 text-slate-400 cursor-pointer" 
                        />
                      </div>
                    </div>
                  ))}

                  {/* Directory matches */}
                  {matchedDirectory.slice(0, 3).map(d => (
                    <div 
                      key={d.id} 
                      onClick={() => {
                        setCurrentTab('directory');
                        setSearchQuery('');
                      }}
                      className="flex items-center justify-between p-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 cursor-pointer border border-slate-700/60"
                    >
                      <div className="flex items-center space-x-2.5">
                        <HeartPulse className="w-4 h-4 text-rose-400 flex-shrink-0" />
                        <div>
                          <p className="text-xs font-bold text-white">{d.name}</p>
                          <p className="text-[11px] text-slate-300">{d.specialty} • {d.address}</p>
                        </div>
                      </div>
                      <a 
                        href={`tel:${d.phone}`} 
                        onClick={(e) => e.stopPropagation()} 
                        className="p-1.5 rounded-lg bg-emerald-600 text-white text-[11px] font-bold"
                      >
                        Call
                      </a>
                    </div>
                  ))}

                  {/* Blood donors matches */}
                  {matchedDonors.slice(0, 3).map(bd => (
                    <div 
                      key={bd.id} 
                      onClick={() => {
                        setCurrentTab('directory');
                        setSearchQuery('');
                      }}
                      className="flex items-center justify-between p-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 cursor-pointer border border-slate-700/60"
                    >
                      <div className="flex items-center space-x-2.5">
                        <Droplet className="w-4 h-4 text-red-500 flex-shrink-0" />
                        <div>
                          <p className="text-xs font-bold text-white">{bd.name} ({bd.bloodGroup})</p>
                          <p className="text-[11px] text-slate-300">{bd.area}</p>
                        </div>
                      </div>
                      <a 
                        href={`tel:${bd.phone}`} 
                        onClick={(e) => e.stopPropagation()} 
                        className="p-1.5 rounded-lg bg-emerald-600 text-white text-[11px] font-bold"
                      >
                        Call
                      </a>
                    </div>
                  ))}

                  {/* Vehicles & Cabs matches */}
                  {matchedVehicles.slice(0, 3).map(v => (
                    <div 
                      key={v.id} 
                      onClick={() => {
                        setCurrentTab('vehicles');
                        setSearchQuery('');
                      }}
                      className="flex items-center justify-between p-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 cursor-pointer border border-slate-700/60"
                    >
                      <div className="flex items-center space-x-2.5">
                        <Car className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                        <div>
                          <p className="text-xs font-bold text-white">{v.driverName} ({v.model})</p>
                          <p className="text-[11px] text-slate-300">
                            {v.type === 'erickshaw' ? 'ई-रिक्शा' : v.type === 'auto' ? 'ऑटो' : v.type === 'car7' ? '7-सीटर SUV' : '5-सीटर कार'} • {v.stand}
                          </p>
                        </div>
                      </div>
                      <a 
                        href={`tel:${v.driverPhone}`} 
                        onClick={(e) => e.stopPropagation()} 
                        className="p-1.5 rounded-lg bg-emerald-600 text-white text-[11px] font-bold"
                      >
                        Call
                      </a>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Highlighted Next Bus Departing Soon Smart Card */}
      {appFeatures?.buses !== false && (
        <div className="px-4">
          <NextBusSmartCard onExploreAll={() => setCurrentTab('buses')} />
        </div>
      )}

      {/* Emergency SOS Quick Dial Cards (4 Crucial Helplines) */}
      {appFeatures?.emergencySOS !== false && (
        <div className="px-4">
          <div className="flex items-center justify-between mb-2.5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center space-x-1.5">
              <ShieldAlert className="w-4 h-4 text-rose-500" />
              <span>Emergency Quick Dial (आपातकालीन सेवा)</span>
            </h2>
            <button
              onClick={() => setShowSOSModal(true)}
              className="text-xs text-rose-400 hover:text-rose-300 font-semibold flex items-center space-x-0.5"
            >
              <span>All Helplines</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-4 gap-2">
            {/* Police */}
            <a
              href="tel:112"
              className="flex flex-col items-center justify-center p-3 rounded-2xl bg-gradient-to-b from-indigo-950/60 to-slate-900 border border-indigo-500/30 text-center active:scale-95 transition-all shadow-md group hover:border-indigo-400"
            >
              <div className="w-9 h-9 rounded-xl bg-indigo-500/20 flex items-center justify-center text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-colors">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <span className="text-xs font-black text-white mt-2">112</span>
              <span className="text-[10px] text-indigo-300 font-medium">Police</span>
            </a>

            {/* Ambulance */}
            <a
              href="tel:102"
              className="flex flex-col items-center justify-center p-3 rounded-2xl bg-gradient-to-b from-rose-950/60 to-slate-900 border border-rose-500/30 text-center active:scale-95 transition-all shadow-md group hover:border-rose-400"
            >
              <div className="w-9 h-9 rounded-xl bg-rose-500/20 flex items-center justify-center text-rose-400 group-hover:bg-rose-500 group-hover:text-white transition-colors">
                <HeartPulse className="w-5 h-5" />
              </div>
              <span className="text-xs font-black text-white mt-2">102</span>
              <span className="text-[10px] text-rose-300 font-medium">Ambulance</span>
            </a>

            {/* Fire */}
            <a
              href="tel:101"
              className="flex flex-col items-center justify-center p-3 rounded-2xl bg-gradient-to-b from-amber-950/60 to-slate-900 border border-amber-500/30 text-center active:scale-95 transition-all shadow-md group hover:border-amber-400"
            >
              <div className="w-9 h-9 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-400 group-hover:bg-amber-500 group-hover:text-white transition-colors">
                <Flame className="w-5 h-5" />
              </div>
              <span className="text-xs font-black text-white mt-2">101</span>
              <span className="text-[10px] text-amber-300 font-medium">Fire Dept</span>
            </a>

            {/* Electricity */}
            <a
              href="tel:1912"
              className="flex flex-col items-center justify-center p-3 rounded-2xl bg-gradient-to-b from-yellow-950/60 to-slate-900 border border-yellow-500/30 text-center active:scale-95 transition-all shadow-md group hover:border-yellow-400"
            >
              <div className="w-9 h-9 rounded-xl bg-yellow-500/20 flex items-center justify-center text-yellow-400 group-hover:bg-yellow-500 group-hover:text-white transition-colors">
                <Zap className="w-5 h-5" />
              </div>
              <span className="text-xs font-black text-white mt-2">1912</span>
              <span className="text-[10px] text-yellow-300 font-medium">Electricity</span>
            </a>
          </div>
        </div>
      )}

      {/* 1. STUDENT & EXAM SPECIAL CORNER CARD */}
      {appFeatures?.students !== false && (
        <div className="px-4">
          <div className="rounded-3xl bg-gradient-to-br from-indigo-950/70 via-slate-900 to-sky-950/50 border border-indigo-500/40 p-4 sm:p-5 shadow-xl">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <span className="p-2 rounded-xl bg-indigo-500/20 text-indigo-400 border border-indigo-500/30">
                  <GraduationCap className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="text-sm sm:text-base font-black text-white">
                    {language === 'hi' ? 'छात्र एवं परीक्षा स्पेशल कॉर्नर' : 'Students & Exam Corner'}
                  </h3>
                  <p className="text-[11px] text-indigo-300">
                    {language === 'hi' ? 'परीक्षा बसें, सुबह की ट्रेनें, लाइब्रेरी, कोचिंग व भर्ती लिंक' : 'Exam special buses, trains, libraries & govt jobs'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setCurrentTab('students')}
                className="text-xs text-sky-400 hover:text-sky-300 font-bold flex items-center space-x-1 flex-shrink-0"
              >
                <span>{language === 'hi' ? 'सभी देखें' : 'View All'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Exam Day Special Highlight Pill */}
            <div className="mt-2.5 p-3 rounded-2xl bg-indigo-950/60 border border-indigo-700/40 flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center space-x-2">
                <span className="text-xs font-black px-2 py-0.5 rounded bg-amber-500 text-slate-950">
                  ⚡ सुबह 04:30 AM
                </span>
                <span className="text-xs font-bold text-white">
                  पटना परीक्षा स्पेशल बस (Exam Express)
                </span>
              </div>
              <span className="text-[11px] text-amber-300 font-medium">
                10:00 AM परीक्षा शिफ्ट हेतु समयबद्ध
              </span>
            </div>

            {/* 4 Quick Category Chips */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3">
              {[
                { label: '🚌 परीक्षा बस/ट्रेन', action: () => setCurrentTab('students') },
                { label: '📖 24x7 लाइब्रेरी', action: () => setCurrentTab('students') },
                { label: '🏫 कोचिंग संस्थान', action: () => setCurrentTab('students') },
                { label: '📑 भर्ती & रिजल्ट लिंक', action: () => setCurrentTab('students') },
              ].map((btn, idx) => (
                <button
                  key={idx}
                  onClick={btn.action}
                  className="py-2 px-2.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-200 border border-slate-700/80 text-xs font-bold text-center active:scale-95 transition-all shadow-sm hover:border-indigo-500"
                >
                  {btn.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 1B. SCHOOLS & COLLEGES DIRECTORY CARD */}
      {appFeatures?.schools !== false && (
        <div className="px-4">
          <div className="rounded-3xl bg-gradient-to-br from-blue-950/60 via-slate-900 to-indigo-950/50 border border-blue-500/40 p-4 sm:p-5 shadow-xl">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <span className="p-2 rounded-xl bg-blue-500/20 text-blue-400 border border-blue-500/30">
                  <School className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="text-sm sm:text-base font-black text-white">
                    {language === 'hi' ? 'स्कूल एवं कॉलेज डायरेक्टरी' : 'Schools & Colleges Directory'}
                  </h3>
                  <p className="text-[11px] text-blue-300">
                    {language === 'hi' ? 'आर.डी. कॉलेज, नवोदय, केंद्रीय विद्यालय व प्रमुख संस्थान' : 'R.D. College, JNV, KV & top institutions in Sheikhpura'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setCurrentTab('schools')}
                className="text-xs text-blue-400 hover:text-blue-300 font-bold flex items-center space-x-1 flex-shrink-0"
              >
                <span>{language === 'hi' ? 'सभी संस्थान' : 'View All'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Top 2 Featured / Major Institutions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3">
              {(schoolsColleges || []).slice(0, 2).map((sch) => (
                <div
                  key={sch.id}
                  onClick={() => setCurrentTab('schools')}
                  className="p-3 rounded-2xl bg-slate-950/80 border border-slate-800 hover:border-blue-500/40 cursor-pointer transition-all active:scale-98"
                >
                  <div className="flex items-start justify-between gap-1.5">
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30">
                      {sch.type}
                    </span>
                    <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                      sch.admissionStatus === 'open' 
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' 
                        : 'bg-slate-800 text-slate-400 border border-slate-700'
                    }`}>
                      {sch.admissionStatus === 'open' ? '🟢 एडमिशन चालू' : '🔴 प्रवेश बंद'}
                    </span>
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-white mt-1.5 line-clamp-1">
                    {sch.hindiName || sch.name}
                  </h4>
                  <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">
                    📚 {sch.courses}
                  </p>
                  <p className="text-[10px] text-slate-500 line-clamp-1 mt-0.5">
                    📍 {sch.address}
                  </p>
                </div>
              ))}
            </div>

            {/* Quick Explore / Search Schools Button */}
            <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex items-center justify-between">
              <span className="text-[11px] text-slate-400 font-medium">
                कुल {schoolsColleges?.length || 8} मान्यता प्राप्त शिक्षण संस्थान सूचीबद्ध
              </span>
              <button
                onClick={() => setCurrentTab('schools')}
                className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-md active:scale-95 transition-all"
              >
                डायरेक्टरी खोलें ➔
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 1C. LOCAL RIDES & CAB BOOKING CARD (E-Rickshaw, Auto, 5-Seater, 7-Seater) */}
      {appFeatures?.localRides !== false && (
        <div className="px-4">
          <div className="rounded-3xl bg-gradient-to-br from-emerald-950/40 via-slate-900 to-teal-950/40 border border-emerald-500/30 p-4 sm:p-5 shadow-xl">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <span className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                  <Car className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="text-sm sm:text-base font-black text-white flex items-center space-x-1.5 flex-wrap">
                    <span>{language === 'hi' ? 'लोकल सवारी & प्राइवेट कैब बुकिंग' : 'Local Rides & Cab Booking'}</span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold">1-टैप कॉल</span>
                  </h3>
                  <p className="text-[11px] text-emerald-300">
                    {language === 'hi' ? 'ई-रिक्शा (टोटो), ऑटो, 5-सीटर AC कार & 7-सीटर स्कॉर्पियो / बोलेरो' : 'E-Rickshaw, Auto, 5-Seater & 7-Seater Cabs'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setCurrentTab('vehicles')}
                className="text-xs text-emerald-400 hover:text-emerald-300 font-bold flex items-center space-x-1 flex-shrink-0"
              >
                <span>{language === 'hi' ? 'सभी गाड़ियां' : 'View All'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* 4 Category Slots */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3">
              {[
                { type: 'erickshaw', label: language === 'hi' ? 'ई-रिक्शा (टोटो)' : 'E-Rickshaw', icon: '🛺', sub: '₹10-20 लोकल सवारी', count: vehicles.filter(v => v.type === 'erickshaw').length },
                { type: 'auto', label: language === 'hi' ? 'ऑटो रिक्शा' : 'Auto Rickshaw', icon: '🛺', sub: 'शेयरिंग व रिजर्व', count: vehicles.filter(v => v.type === 'auto').length },
                { type: 'car5', label: language === 'hi' ? '5-सीटर कार' : '5-Seater Car', icon: '🚗', sub: 'Dzire, Tiago AC', count: vehicles.filter(v => v.type === 'car5').length },
                { type: 'car7', label: language === 'hi' ? '7-सीटर SUV' : '7-Seater SUV', icon: '🚙', sub: 'Scorpio, Bolero', count: vehicles.filter(v => v.type === 'car7').length },
              ].map((cat, idx) => (
                <div
                  key={idx}
                  onClick={() => setCurrentTab('vehicles')}
                  className="p-2.5 rounded-2xl bg-slate-950/80 border border-slate-800 hover:border-emerald-500/40 cursor-pointer transition-all active:scale-95 group"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xl">{cat.icon}</span>
                    <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/80 px-1.5 py-0.5 rounded border border-emerald-800/60">
                      {cat.count} उपलब्ध
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-white mt-1 group-hover:text-emerald-300 transition-colors">
                    {cat.label}
                  </h4>
                  <p className="text-[10px] text-slate-400 mt-0.5">{cat.sub}</p>
                </div>
              ))}
            </div>

            {/* Quick 2 Featured Drivers */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2.5">
              {(vehicles || []).slice(0, 2).map(v => (
                <div
                  key={v.id}
                  className="p-2.5 rounded-2xl bg-slate-950/70 border border-slate-800/80 flex items-center justify-between gap-2"
                >
                  <div className="flex items-center space-x-2.5 min-w-0">
                    <div className="w-9 h-9 rounded-xl bg-slate-800 flex items-center justify-center text-lg flex-shrink-0 border border-slate-700">
                      {v.type === 'erickshaw' ? '🛺' : v.type === 'auto' ? '🛺' : v.type === 'car7' ? '🚙' : '🚗'}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center space-x-1">
                        <p className="text-xs font-bold text-white truncate">{v.driverName}</p>
                        {v.verified && <CheckCircle2 className="w-3 h-3 text-sky-400 flex-shrink-0" />}
                      </div>
                      <p className="text-[10px] text-slate-400 truncate">{v.model} • {v.plateNumber}</p>
                      {showVehicleRatings && (
                        <div className="flex items-center space-x-1 text-[10px] text-amber-400 font-bold">
                          <Star className="w-2.5 h-2.5 fill-amber-400 text-amber-400" />
                          <span>{v.rating || 5.0}</span>
                          <span className="text-slate-500 font-normal">({v.ratingCount || 1})</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-1 flex-shrink-0">
                    <a
                      href={`tel:${v.driverPhone}`}
                      className="px-2.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center space-x-1 shadow-md active:scale-95 transition-all"
                    >
                      <PhoneCall className="w-3 h-3" />
                      <span>कॉल</span>
                    </a>
                    <a
                      href={`https://wa.me/91${v.driverPhone}?text=${encodeURIComponent(`नमस्ते ${v.driverName} जी, मुझे आपकी गाड़ी (${v.model}) बुक करनी है। क्या आप उपलब्ध हैं?`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-400 border border-emerald-500/40 text-xs font-bold"
                      title="WhatsApp पर मैसेज करें"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              ))}
            </div>

            {/* Card Footer */}
            <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex items-center justify-between">
              <span className="text-[11px] text-slate-400">
                सीधे ड्राइवर से बात करें • 0% कमीशन
              </span>
              <button
                onClick={() => setCurrentTab('vehicles')}
                className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md active:scale-95 transition-all"
              >
                गाड़ी बुक करें ➔
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. AAJ KA BHAV & DAILY UTILITIES CARD */}
      {appFeatures?.mandi !== false && (
        <div className="px-4">
          <div className="rounded-3xl bg-gradient-to-br from-amber-950/50 via-slate-900 to-emerald-950/40 border border-amber-600/30 p-4 sm:p-5 shadow-xl">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <span className="p-2 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
                  <Wheat className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="text-sm sm:text-base font-black text-white">
                    {language === 'hi' ? 'आज का मंडी भाव & दैनिक सेवाएं' : 'Mandi Rates & Utilities'}
                  </h3>
                  <p className="text-[11px] text-emerald-400 font-bold">
                    ⏱️ {mandiBhav?.lastUpdated || 'आज सुबह 08:30 AM'} • कटरा चौक मंडी
                  </p>
                </div>
              </div>
              <button
                onClick={() => setCurrentTab('mandi')}
                className="text-xs text-amber-400 hover:text-amber-300 font-bold flex items-center space-x-1 flex-shrink-0"
              >
                <span>{language === 'hi' ? 'पूरा भाव' : 'All Rates'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* 4 Sample Live Mandi Items Ticker */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-2.5">
              {[
                { name: 'आलू (नया)', rate: '₹22', unit: 'किलो' },
                { name: 'प्याज (नासिक)', rate: '₹38', unit: 'किलो' },
                { name: 'टमाटर (देसी)', rate: '₹25', unit: 'किलो' },
                { name: 'गेहूं (शरबती)', rate: '₹2450', unit: 'क्विंटल' }
              ].map((m, idx) => (
                <div
                  key={idx}
                  onClick={() => setCurrentTab('mandi')}
                  className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-amber-500/40 cursor-pointer transition-all"
                >
                  <span className="text-[11px] text-slate-300 font-semibold block">{m.name}</span>
                  <span className="text-sm font-black text-amber-400">{m.rate}</span>
                  <span className="text-[10px] text-slate-400 ml-1">/{m.unit}</span>
                </div>
              ))}
            </div>

            {/* One-Tap Utilities Quick Bar */}
            <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-between flex-wrap gap-2">
              <span className="text-[11px] text-slate-400 font-bold">1-टैप उपयोगिताएं:</span>
              <div className="flex items-center space-x-1.5 flex-wrap gap-y-1">
                <a
                  href="tel:7718955555"
                  className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 text-xs font-bold border border-slate-700 flex items-center space-x-1"
                  title="Indane / HP Gas Booking"
                >
                  <Fuel className="w-3 h-3 text-amber-400" />
                  <span>गैस बुकिंग</span>
                </a>

                <a
                  href="tel:06341222100"
                  className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-sky-300 text-xs font-bold border border-slate-700 flex items-center space-x-1"
                  title="Nagar Parishad Water Helpline"
                >
                  <Droplet className="w-3 h-3 text-sky-400" />
                  <span>जल आपूर्ति</span>
                </a>

                <a
                  href="tel:1912"
                  className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-yellow-300 text-xs font-bold border border-slate-700 flex items-center space-x-1"
                  title="Electricity Breakdown"
                >
                  <Zap className="w-3 h-3 text-yellow-400" />
                  <span>बिजली (1912)</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2B. GOLD & SILVER RATES CARD (शेखपुरा सर्राफा भाव - 24K, 22K, 18K & Silver) */}
      {appFeatures?.goldSilver !== false && (
        <div className="px-4">
          <div className="rounded-3xl bg-gradient-to-br from-yellow-950/50 via-slate-900 to-amber-950/40 border border-yellow-600/30 p-4 sm:p-5 shadow-xl">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <span className="p-2 rounded-xl bg-yellow-500/20 text-yellow-400 border border-yellow-500/30">
                  <Sparkles className="w-5 h-5 text-yellow-400" />
                </span>
                <div>
                  <h3 className="text-sm sm:text-base font-black text-white flex items-center space-x-1.5 flex-wrap">
                    <span>{language === 'hi' ? 'सोना एवं चांदी का ताज़ा भाव' : 'Gold & Silver Bullion Rates'}</span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded bg-yellow-500/20 text-yellow-300 border border-yellow-500/30 font-bold">हॉलमार्क 916</span>
                  </h3>
                  <p className="text-[11px] text-yellow-300/80 font-bold">
                    ⏱️ {goldSilverRates?.lastUpdated || 'आज का भाव'} • शेखपुरा सर्राफा बाजार
                  </p>
                </div>
              </div>
              <button
                onClick={() => setCurrentTab('mandi')}
                className="text-xs text-yellow-400 hover:text-yellow-300 font-bold flex items-center space-x-1 flex-shrink-0"
              >
                <span>{language === 'hi' ? 'पूरा भाव' : 'All Rates'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Bullion Rates Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-2.5">
              {(goldSilverRates?.items || []).slice(0, 4).map((g) => (
                <div
                  key={g.id}
                  onClick={() => setCurrentTab('mandi')}
                  className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-yellow-500/40 cursor-pointer transition-all active:scale-95"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] text-slate-300 font-bold">{g.shortName}</span>
                    {g.trend === 'up' && <span className="text-[10px] text-rose-400 font-black">▲ तेजी</span>}
                    {g.trend === 'down' && <span className="text-[10px] text-emerald-400 font-black">▼ गिरावट</span>}
                    {g.trend === 'stable' && <span className="text-[10px] text-slate-400 font-bold">- स्थिर</span>}
                  </div>
                  <div className="mt-1">
                    <span className="text-sm font-black text-yellow-400">₹{Number(g.rate).toLocaleString('en-IN')}</span>
                    <span className="text-[10px] text-slate-400 ml-1">/{g.unit?.includes('10') ? '10g' : '1kg'}</span>
                  </div>
                  <div className="flex items-center justify-between mt-0.5">
                    <span className="text-[10px] text-slate-400 truncate">{g.purity}</span>
                    {g.change && <span className="text-[10px] text-amber-300/80 font-medium">{g.change}</span>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 3. KHOYA-PAYA & COMMUNITY HELP BOARD CARD */}
      {appFeatures?.help !== false && (
        <div className="px-4">
          <div className="rounded-3xl bg-gradient-to-br from-rose-950/40 via-slate-900 to-slate-900 border border-rose-500/30 p-4 sm:p-5 shadow-xl">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center space-x-2">
                <span className="p-2 rounded-xl bg-rose-500/20 text-rose-400 border border-rose-500/30">
                  <HelpCircle className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="text-sm sm:text-base font-black text-white">
                    {language === 'hi' ? 'खोया-पाया & आपातकालीन नागरिक मदद' : 'Community Help & Lost-Found'}
                  </h3>
                  <p className="text-[11px] text-slate-300">
                    {language === 'hi' ? 'खोए-पाए सामान, दस्तावेज, व तत्काल रक्त सहायता' : 'Lost items, found documents & blood help'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setCurrentTab('help')}
                className="text-xs text-rose-400 hover:text-rose-300 font-bold flex items-center space-x-1 flex-shrink-0"
              >
                <span>{language === 'hi' ? 'बोर्ड खोलें' : 'Open Board'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Latest Alert Preview */}
            {(communityHelp || []).filter(h => h.status === 'approved').slice(0, 1).map(alert => (
              <div
                key={alert.id}
                onClick={() => setCurrentTab('help')}
                className="mt-2.5 p-3 rounded-2xl bg-slate-950/70 border border-slate-800/90 hover:border-rose-500/40 cursor-pointer transition-all"
              >
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 text-[10px] font-bold">
                    {alert.category === 'lost' ? 'खोया (Lost)' : alert.category === 'found' ? 'पाया (Found)' : 'आपातकालीन'}
                  </span>
                  <div className="flex items-center space-x-2 text-[10px]">
                    <span className="text-amber-400 font-bold flex items-center space-x-0.5">
                      <Clock className="w-2.5 h-2.5 text-amber-400" />
                      <span>{formatTimeAgo(alert.publishedAt || alert.date, language)}</span>
                    </span>
                    <span className="text-slate-400">📍 {alert.location}</span>
                  </div>
                </div>
                <h4 className="text-xs sm:text-sm font-bold text-white line-clamp-1">
                  {alert.title}
                </h4>
                <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">
                  {alert.description}
                </p>
              </div>
            ))}

            <div className="mt-3 flex items-center justify-between">
              <span className="text-[11px] text-slate-400">
                सामान खोने या मिलने पर तुरंत सूचना दर्ज करें
              </span>
              <button
                onClick={() => setCurrentTab('help')}
                className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-rose-600 to-amber-600 hover:opacity-95 text-white font-bold text-xs shadow-md active:scale-95 transition-all"
              >
                + सूचना पोस्ट करें
              </button>
            </div>
          </div>
        </div>
      )}

      {/* User's Recent Booked Ticket Card (if exists) */}
      {myTickets.length > 0 && (
        <div className="px-4">
          <div className="p-3.5 rounded-2xl bg-gradient-to-r from-emerald-950/70 via-slate-900 to-slate-900 border border-emerald-500/40 shadow-lg">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-emerald-400 text-xs font-bold">
                <Ticket className="w-4 h-4" />
                <span>आपकी सक्रिय बस टिकट (My Active Ticket)</span>
              </div>
              <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                {myTickets[0].status}
              </span>
            </div>

            <div className="mt-2 flex items-center justify-between">
              <div>
                <p className="text-sm font-black text-white">{myTickets[0].busName}</p>
                <p className="text-xs text-slate-300">
                  {myTickets[0].from} ➔ {myTickets[0].to}
                </p>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  सीट संख्या: <span className="font-bold text-amber-300">{myTickets[0].seats.join(', ')}</span> • समय: {myTickets[0].departureTime}
                </p>
              </div>

              <button
                onClick={() => setActiveTicket(myTickets[0])}
                className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold transition-all shadow-md active:scale-95"
              >
                रसीद देखें
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Citizen Trust & Security Badge */}
      <div className="px-4">
        <div className="p-3 rounded-2xl bg-gradient-to-r from-emerald-950/40 via-slate-900 to-sky-950/40 border border-emerald-500/30 flex items-center justify-between text-xs shadow-md">
          <div className="flex items-center space-x-2.5">
            <div className="p-1.5 rounded-xl bg-emerald-500/20 text-emerald-400">
              <ShieldAlert className="w-4 h-4" />
            </div>
            <div>
              <p className="text-slate-200 font-bold">100% सुरक्षित नागरिक एवं बस बुकिंग प्रणाली</p>
              <p className="text-[11px] text-slate-400">प्रशासनिक डेटा केवल अधिकृत एडमिन द्वारा सुरक्षित रूप से प्रबंधित है।</p>
            </div>
          </div>
          <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 hidden sm:inline">
            Verified
          </span>
        </div>
      </div>

      {/* Sheikhpura Visual Landmarks Showcase (शेखपुरा दर्शन) */}
      <div className="px-4">
        <div className="flex items-center justify-between mb-2.5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center space-x-1.5">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Sheikhpura Heritage & Landmarks (शेखपुरा दर्शन)</span>
          </h2>
          <span className="text-[11px] text-slate-400 font-medium">जिला धरोहर</span>
        </div>

        <div className="flex space-x-3 overflow-x-auto pb-2 scrollbar-none">
          {/* Girihinda Pahad */}
          <div className="flex-shrink-0 w-60 rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden shadow-lg group hover:border-slate-700 transition-all">
            <div className="relative h-28 w-full overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80" 
                alt="Girihinda Hill"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
              <span className="absolute bottom-2 left-2 text-[10px] font-bold px-2 py-0.5 rounded bg-slate-950/80 text-amber-300 border border-slate-700">
                गिरिहिंडा पहाड़
              </span>
            </div>
            <div className="p-2.5">
              <h4 className="text-xs font-black text-white">गिरिहिंडा शिव मंदिर एवं पहाड़ी</h4>
              <p className="text-[10px] text-slate-400 mt-0.5 line-clamp-2">
                शेखपुरा शहर के केंद्र में स्थित ऐतिहासिक शिव मंदिर, जहाँ से पूरे शहर का मनोरम विहंगम दृश्य दिखाई देता है।
              </p>
            </div>
          </div>

          {/* Sheikhpura Jn Railway Station */}
          <div className="flex-shrink-0 w-60 rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden shadow-lg group hover:border-slate-700 transition-all">
            <div className="relative h-28 w-full overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=600&q=80" 
                alt="Sheikhpura Jn"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
              <span className="absolute bottom-2 left-2 text-[10px] font-bold px-2 py-0.5 rounded bg-slate-950/80 text-sky-300 border border-slate-700">
                शेखपुरा जंक्शन
              </span>
            </div>
            <div className="p-2.5">
              <h4 className="text-xs font-black text-white">शेखपुरा जंक्शन (SHK)</h4>
              <p className="text-[10px] text-slate-400 mt-0.5 line-clamp-2">
                किऊल-गया और पटना रेलखंड पर स्थित अमृत भारत स्टेशन योजना के अंतर्गत आधुनिक सुविधाओं से सुसज्जित।
              </p>
            </div>
          </div>

          {/* Barbigha NH-333A Bypass */}
          <div className="flex-shrink-0 w-60 rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden shadow-lg group hover:border-slate-700 transition-all">
            <div className="relative h-28 w-full overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=600&q=80" 
                alt="Barbigha Bypass"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
              <span className="absolute bottom-2 left-2 text-[10px] font-bold px-2 py-0.5 rounded bg-slate-950/80 text-emerald-300 border border-slate-700">
                NH-333A फोरलेन
              </span>
            </div>
            <div className="p-2.5">
              <h4 className="text-xs font-black text-white">बरबीघा-शेखपुरा फोरलेन कॉरिडोर</h4>
              <p className="text-[10px] text-slate-400 mt-0.5 line-clamp-2">
                पटना और बिहारशरीफ को जोड़ने वाला नया सुगम 4-लेन राजमार्ग, जिससे यात्रा समय में भारी बचत होती है।
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Crucial Popular Routes Quick Booking */}
      {appFeatures?.buses !== false && (
        <div className="px-4">
          <div className="flex items-center justify-between mb-2.5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center space-x-1.5">
              <Bus className="w-4 h-4 text-amber-400" />
              <span>Popular Routes from Sheikhpura (प्रमुख बस व रेल रूट)</span>
            </h2>
            <button
              onClick={() => setCurrentTab('buses')}
              className="text-xs text-sky-400 hover:text-sky-300 font-semibold flex items-center space-x-0.5"
            >
              <span>All Buses</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {popularRoutes.map((route, i) => (
              <div
                key={i}
                onClick={() => setCurrentTab(route.route === 'Kiul' ? 'trains' : 'buses')}
                className="p-3 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-sky-500/40 cursor-pointer active:scale-98 transition-all shadow-md group"
              >
                <div className="flex items-center justify-between text-slate-400 group-hover:text-sky-400 mb-1">
                  <route.icon className="w-4 h-4" />
                  <span className="text-[10px] font-bold text-amber-400">{route.fare}</span>
                </div>
                <h3 className="text-xs sm:text-sm font-bold text-white group-hover:text-sky-300 transition-colors">
                  {route.destination}
                </h3>
                <p className="text-[11px] text-slate-400 mt-0.5 flex items-center space-x-1">
                  <Clock className="w-3 h-3 text-slate-400" />
                  <span>{route.duration}</span>
                </p>
                <div className="mt-2 pt-1.5 border-t border-slate-800/80 flex items-center justify-between text-[10px] text-slate-400">
                  <span>{route.count}</span>
                  <ArrowRight className="w-3 h-3 text-sky-400 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Sheikhpura Community Quick Grid */}
      {appFeatures?.directory !== false && (
        <div className="px-4">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2.5">
            Citizen Services & Directory (नागरिक सेवाएं)
          </h2>

          <div className="grid grid-cols-3 gap-2.5">
            <div
              onClick={() => setCurrentTab('directory')}
              className="p-3 rounded-2xl bg-slate-900 border border-slate-800/90 hover:border-slate-700 cursor-pointer text-center active:scale-95 transition-all shadow-sm"
            >
              <div className="w-9 h-9 mx-auto rounded-xl bg-rose-500/10 flex items-center justify-center text-rose-400 mb-1.5">
                <HeartPulse className="w-5 h-5" />
              </div>
              <p className="text-xs font-bold text-white">Doctors & Clinics</p>
              <p className="text-[10px] text-slate-400">डॉक्टर व अस्पताल</p>
            </div>

            <div
              onClick={() => setCurrentTab('directory')}
              className="p-3 rounded-2xl bg-slate-900 border border-slate-800/90 hover:border-slate-700 cursor-pointer text-center active:scale-95 transition-all shadow-sm"
            >
              <div className="w-9 h-9 mx-auto rounded-xl bg-red-500/10 flex items-center justify-center text-red-400 mb-1.5">
                <Droplet className="w-5 h-5" />
              </div>
              <p className="text-xs font-bold text-white">Blood Donors</p>
              <p className="text-[10px] text-slate-400">रक्तदाता खोजें</p>
            </div>

            <div
              onClick={() => setCurrentTab('directory')}
              className="p-3 rounded-2xl bg-slate-900 border border-slate-800/90 hover:border-slate-700 cursor-pointer text-center active:scale-95 transition-all shadow-sm"
            >
              <div className="w-9 h-9 mx-auto rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-400 mb-1.5">
                <Wrench className="w-5 h-5" />
              </div>
              <p className="text-xs font-bold text-white">Local Services</p>
              <p className="text-[10px] text-slate-400">प्लंबर, मैकेनिक</p>
            </div>
          </div>
        </div>
      )}

      {/* Latest City News Cards Preview */}
      {appFeatures?.news !== false && (
        <div className="px-4">
          <div className="flex items-center justify-between mb-2.5">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Latest City News (शेख़पुरा ताज़ा खबरें)
            </h2>
            <button
              onClick={() => setCurrentTab('news')}
              className="text-xs text-sky-400 hover:text-sky-300 font-semibold flex items-center space-x-0.5"
            >
              <span>सभी समाचार देखें</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="space-y-3">
            {news.filter(n => n.status === 'approved').slice(0, 2).map((item) => (
              <div
                key={item.id}
                onClick={() => setCurrentTab('news')}
                className="flex space-x-3 p-3 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 cursor-pointer transition-all shadow-md"
              >
                <img
                  src={item.imageUrl}
                  alt={item.headline}
                  className="w-20 h-20 rounded-xl object-cover flex-shrink-0 bg-slate-800"
                />
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center flex-wrap gap-1.5 mb-1">
                      <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-300">
                        {item.category}
                      </span>
                      <span className="text-[10px] text-amber-300 font-bold flex items-center space-x-0.5 bg-amber-950/40 px-1.5 py-0.5 rounded border border-amber-800/40">
                        <Clock className="w-2.5 h-2.5 text-amber-400" />
                        <span>{formatTimeAgo(item.publishedAt || item.date, language)}</span>
                      </span>
                      {item.sourceName && (
                        <span className="text-[10px] text-sky-300 font-medium flex items-center space-x-1 truncate max-w-[160px]">
                          <FacebookIcon className="w-2.5 h-2.5 text-[#1877F2] flex-shrink-0" />
                          <span className="truncate">{item.sourceName.split('(')[0]}</span>
                        </span>
                      )}
                    </div>
                    <h3 className="text-xs sm:text-sm font-bold text-white line-clamp-2 leading-snug">
                      {item.headline}
                    </h3>
                  </div>
                  <p className="text-[11px] text-slate-400 line-clamp-1 mt-1">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Founder & App Creator Attribution Spotlight */}
      <div className="px-4">
        <div className="relative rounded-3xl bg-gradient-to-br from-indigo-950 via-slate-900 to-amber-950/40 p-4 sm:p-5 border border-indigo-500/30 shadow-xl overflow-hidden">
          <div className="absolute top-0 right-0 -mt-6 -mr-6 w-32 h-32 rounded-full bg-amber-500/10 blur-2xl pointer-events-none"></div>

          <div className="flex items-start justify-between flex-wrap gap-2 mb-2">
            <div className="flex items-center space-x-2 text-amber-400 text-xs font-black uppercase tracking-wider">
              <Award className="w-4 h-4" />
              <span>परिकल्पना एवं निर्माण • Creator's Vision</span>
            </div>
            <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
              शेखपुरा का अपना डिजिटल हब
            </span>
          </div>

          <div className="flex items-center space-x-3.5 mt-2">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-400 via-rose-500 to-indigo-600 p-0.5 shadow-md flex-shrink-0">
              <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center font-black text-amber-300 text-base">
                SK
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <h3 className="text-sm sm:text-base font-extrabold text-white">
                  {founderInfo?.name || "सूरज कुमार (Suraj Kumar)"}
                </h3>
                <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" />
              </div>
              <p className="text-[11px] text-amber-300 font-semibold">
                {founderInfo?.role || "Founder & Creator"}
              </p>
              <p className="text-[10px] text-slate-400">
                विचार, रूपरेखा एवं संपूर्ण विकास • 📞 +91 6201558789
              </p>
            </div>
          </div>

          <p className="text-xs text-slate-300 mt-3 leading-relaxed">
            "{founderInfo?.bio?.slice(0, 160)}..."
          </p>

          <div className="mt-3.5 pt-3 border-t border-slate-800/80 flex items-center justify-between flex-wrap gap-2">
            <button
              onClick={() => setShowAboutModal(true)}
              className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-sky-600 hover:from-indigo-500 hover:to-sky-500 text-white text-xs font-bold transition-all shadow-md active:scale-95"
            >
              <span>संस्थापक परिचय व वेबसाइट</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <div className="flex items-center space-x-2">
              <a
                href={founderInfo?.website || "https://sheikhpuraconnect.web.app"}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-1 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-300 hover:text-white border border-slate-700 text-xs font-semibold transition-all active:scale-95"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>वेबसाइट</span>
                <ExternalLink className="w-3 h-3" />
              </a>

              <a
                href={`https://wa.me/${founderInfo?.whatsapp || "916201558789"}?text=${encodeURIComponent('नमस्ते सूरज जी, मैं शेखपुरा कनेक्ट ऐप के संबंध में संपर्क कर रहा हूँ।')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-1 px-3 py-2 rounded-xl bg-emerald-950/80 hover:bg-emerald-900 border border-emerald-700/50 text-emerald-300 text-xs font-semibold transition-all active:scale-95"
              >
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Comprehensive Official Web & App Footer */}
      <footer className="px-4 pt-6 pb-6 mt-6 border-t border-slate-800/80 text-center space-y-3">
        <div className="flex items-center justify-center space-x-2">
          <div className="w-6 h-6 rounded-lg bg-sky-500/20 border border-sky-500/40 flex items-center justify-center text-[10px] font-black text-sky-400">
            SHK
          </div>
          <span className="text-sm font-extrabold text-white">Sheikhpura Connect</span>
          <span className="text-[9px] uppercase px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-500/30 font-bold">
            PWA & Web
          </span>
        </div>

        <p className="text-xs text-slate-400 max-w-sm mx-auto">
          शेख़पुरा जिले का पहला स्वतंत्र नागरिक यूटिलिटी, बस सीट आरक्षण एवं लाइव ट्रेन पोर्टल।
        </p>

        <div className="p-3 rounded-2xl bg-slate-900/60 border border-slate-800/80 max-w-md mx-auto text-xs text-slate-300 space-y-1">
          <p className="font-bold text-white flex items-center justify-center space-x-1">
            <Award className="w-3.5 h-3.5 text-amber-400" />
            <span>परिकल्पना एवं निर्माण: {founderInfo?.name || "सूरज कुमार"}</span>
          </p>
          <p className="text-[11px] text-slate-400">
            कॉपीराइट © {founderInfo?.copyrightYear || '2026'} Sheikhpura Connect • सर्वाधिकार सुरक्षित
          </p>
        </div>

        <div className="flex items-center justify-center space-x-3 text-xs text-slate-400 pt-1">
          <button 
            onClick={() => setShowAboutModal(true)}
            className="hover:text-sky-300 underline underline-offset-4 decoration-slate-700 font-semibold"
          >
            संस्थापक परिचय
          </button>
          <span>•</span>
          <a 
            href={founderInfo?.website || "https://sheikhpuraconnect.web.app"}
            target="_blank" 
            rel="noopener noreferrer" 
            className="hover:text-sky-300 underline underline-offset-4 decoration-slate-700 font-semibold flex items-center space-x-1"
          >
            <span>आधिकारिक वेबसाइट</span>
            <ExternalLink className="w-2.5 h-2.5" />
          </a>
          <span>•</span>
          <button 
            onClick={() => setCurrentTab('admin')}
            className="hover:text-amber-300 underline underline-offset-4 decoration-slate-700 font-semibold"
          >
            एडमिन पैनल
          </button>
        </div>
      </footer>
    </div>
  );
};
