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
  ArrowLeft,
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
  MessageCircle,
  GraduationCap,
  Wheat,
  HelpCircle,
  Fuel,
  TrendingUp,
  TrendingDown,
  School,
  Car,
  Star,
  ShieldCheck,
  ThumbsUp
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

  // Active section for clean, section-by-section view: 'all', 'buses', 'cabs', 'rates', 'emergency', 'directory', 'education', 'news'
  const [activeSection, setActiveSection] = useState('all');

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
    (v.vehicleName && v.vehicleName.toLowerCase().includes(query)) ||
    (v.model && v.model.toLowerCase().includes(query)) ||
    (v.vehicleType && v.vehicleType.toLowerCase().includes(query)) ||
    (v.operationalRoutes && v.operationalRoutes.toLowerCase().includes(query)) ||
    (v.baseLocation && v.baseLocation.toLowerCase().includes(query))
  ) : [];

  const totalResults = matchedBuses.length + matchedTrains.length + matchedDirectory.length + matchedDonors.length + matchedVehicles.length;

  const popularRoutes = [
    { destination: "Patna (पटना)", duration: "3h 30m", fare: "₹220+", count: "14+ Buses daily", icon: Bus, route: "Patna" },
    { destination: "Bihar Sharif (बिहारशरीफ)", duration: "1h 15m", fare: "₹80", count: "18+ Buses daily", icon: Bus, route: "Bihar Sharif" },
    { destination: "Kiul / Lakhisarai (किऊल)", duration: "45m", fare: "₹45+", count: "MEMU Trains & Buses", icon: Train, route: "Kiul" },
    { destination: "Nawada (नवादा)", duration: "1h 30m", fare: "₹90", count: "10+ Buses daily", icon: Bus, route: "Nawada" }
  ];

  // Section Selector Pills
  const homeSections = [
    { id: 'all', label: language === 'hi' ? '🌟 मुख्य सेवाएं' : '🌟 Overview', icon: '🌟', feature: null },
    { id: 'buses', label: language === 'hi' ? '🚌 बस & ट्रेन' : '🚌 Buses & Trains', icon: '🚌', feature: 'buses' },
    { id: 'cabs', label: language === 'hi' ? '🚖 लोकल सवारी (कैब/ऑटो)' : '🚖 Cabs & Auto', icon: '🚖', feature: 'localRides' },
    { id: 'rates', label: language === 'hi' ? '🌾 मंडी & सर्राफा' : '🌾 Mandi & Gold', icon: '🌾', feature: 'mandi' },
    { id: 'emergency', label: language === 'hi' ? '🚨 आपातकाल & मदद' : '🚨 SOS & Help', icon: '🚨', feature: 'emergencySOS' },
    { id: 'directory', label: language === 'hi' ? '🏥 डॉक्टर्स & दवा' : '🏥 Doctors & Medical', icon: '🏥', feature: 'directory' },
    { id: 'education', label: language === 'hi' ? '🏫 स्कूल & छात्र' : '🏫 Schools & Students', icon: '🏫', feature: 'schools' },
    { id: 'news', label: language === 'hi' ? '📰 ताज़ा समाचार' : '📰 News', icon: '📰', feature: 'news' }
  ].filter(sec => !sec.feature || appFeatures?.[sec.feature] !== false);

  // Quick Service Tiles for the Clean Overview
  const serviceTiles = [
    {
      title: language === 'hi' ? 'बस & ट्रेन समय' : 'Bus & Train Timing',
      desc: language === 'hi' ? 'पटना, नवादा, बिहारशरीफ बसें' : 'Live schedules & routes',
      icon: '🚌',
      tag: 'नेक्स्ट बस',
      action: () => setActiveSection('buses'),
      feature: 'buses'
    },
    {
      title: language === 'hi' ? 'लोकल सवारी & कैब' : 'Local Rides & Cabs',
      desc: language === 'hi' ? 'ई-रिक्शा, ऑटो, 5/7 सीटर कार' : 'E-Rickshaw, Auto, 5/7 Seater',
      icon: '🚖',
      tag: 'डायरेक्ट कॉल',
      action: () => setActiveSection('cabs'),
      feature: 'localRides'
    },
    {
      title: language === 'hi' ? 'आज का मंडी भाव' : 'Mandi Rates',
      desc: language === 'hi' ? 'सब्जी, आलू-प्याज, अनाज दरें' : 'Daily vegetables & grain',
      icon: '🌾',
      tag: 'कटरा मंडी',
      action: () => setActiveSection('rates'),
      feature: 'mandi'
    },
    {
      title: language === 'hi' ? 'सोना-चांदी भाव' : 'Gold & Silver Rates',
      desc: language === 'hi' ? '24K, 22K हॉलमार्क ताज़ा भाव' : '24K, 22K bullion rates',
      icon: '✨',
      tag: 'सर्राफा',
      action: () => setActiveSection('rates'),
      feature: 'goldSilver'
    },
    {
      title: language === 'hi' ? 'आपातकालीन हेल्पलाइन' : 'Emergency Helplines',
      desc: language === 'hi' ? '112 पुलिस, 102 एम्बुलेंस, 101' : 'Police, Ambulance, Fire',
      icon: '🚨',
      tag: '24x7 SOS',
      action: () => setActiveSection('emergency'),
      feature: 'emergencySOS'
    },
    {
      title: language === 'hi' ? 'खोया-पाया & मदद' : 'Lost & Found Help',
      desc: language === 'hi' ? 'खोया सामान व आपातकालीन रक्त' : 'Lost items & blood alerts',
      icon: '📢',
      tag: 'मदद बोर्ड',
      action: () => setActiveSection('emergency'),
      feature: 'help'
    },
    {
      title: language === 'hi' ? 'डॉक्टर & मेडिकल' : 'Doctors & Medical',
      desc: language === 'hi' ? 'क्लीनिक, दवा दुकान व ब्लड डोनर' : 'Specialist clinics & stores',
      icon: '🏥',
      tag: 'डायरेक्टरी',
      action: () => setActiveSection('directory'),
      feature: 'directory'
    },
    {
      title: language === 'hi' ? 'स्कूल एवं कॉलेज' : 'Schools & Colleges',
      desc: language === 'hi' ? 'आरडी कॉलेज, नवोदय, एडमिशन' : 'Institutions & admissions',
      icon: '🏫',
      tag: 'शिक्षा',
      action: () => setActiveSection('education'),
      feature: 'schools'
    },
    {
      title: language === 'hi' ? 'छात्र कॉर्नर' : 'Students Corner',
      desc: language === 'hi' ? 'लाइब्रेरी, कोचिंग, परीक्षा स्पेशल' : 'Libraries & exam updates',
      icon: '🎓',
      tag: 'परीक्षा',
      action: () => setActiveSection('education'),
      feature: 'students'
    },
    {
      title: language === 'hi' ? 'शेखपुरा समाचार' : 'Local News',
      desc: language === 'hi' ? 'जिले की ताज़ा खबरें व रिपोर्ट' : 'District news & reports',
      icon: '📰',
      tag: 'ताज़ा',
      action: () => setActiveSection('news'),
      feature: 'news'
    }
  ].filter(tile => !tile.feature || appFeatures?.[tile.feature] !== false);

  const activeSectionInfo = homeSections.find(s => s.id === activeSection) || homeSections[0];

  return (
    <div className="space-y-4 pb-24">
      {/* City Pinned Alert Banner */}
      {appFeatures?.cityAlert !== false && <CityAlertBanner />}

      {/* Hero Welcome & Quick Search Bar */}
      <div className="px-4 pt-2">
        <div className="relative rounded-3xl bg-gradient-to-br from-sky-950 via-slate-900 to-indigo-950 p-4 sm:p-5 border border-sky-800/40 shadow-xl overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 -mt-8 -mr-8 w-44 h-44 rounded-full bg-sky-500/10 blur-3xl pointer-events-none"></div>

          <div className="flex items-center justify-between mb-1.5 flex-wrap gap-2">
            <div className="flex items-center space-x-2 text-sky-400 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              <span>Sheikhpura District Hub • नागरिक सेवा</span>
            </div>
            {liveWeather && (
              <div className="flex items-center space-x-1 px-2.5 py-0.5 rounded-full bg-slate-900/80 border border-slate-700/80 text-[11px] font-bold text-amber-300">
                <span>☀️ {liveWeather.temp}°C</span>
                <span className="text-[10px] text-slate-300 font-normal">शेखपुरा ({liveWeather.condition.split(' ')[0]})</span>
              </div>
            )}
          </div>

          <h1 className="text-xl sm:text-2xl font-black text-white leading-tight">
            {language === 'hi' ? 'शेख़पुरा नागरिक सुविधा एवं सूचना पोर्टल' : 'Sheikhpura Citizen Services & Information Portal'}
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-lg">
            {language === 'hi'
              ? 'बस व ट्रेन समय, सीधे कैब/ऑटो ड्राइवर संपर्क, दैनिक मंडी-सोना भाव एवं डॉक्टर्स डायरेक्टरी।'
              : 'Bus & train timings, direct cab/auto driver contacts, daily market rates & doctors directory.'}
          </p>

          {/* Quick Search Input */}
          <div className="mt-3.5 relative">
            <div className="relative flex items-center">
              <Search className="w-5 h-5 text-slate-400 absolute left-3.5 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={language === 'hi' ? "खोजें: बस, ट्रेन, पटना, डॉक्टर, ई-रिक्शा, दवा..." : "Search: Bus, Train, Patna, Doctor, Cab, Medical..."}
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
                          <span>Live</span>
                        </button>
                      </div>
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
                          <p className="text-xs font-bold text-white">{v.driverName} ({v.vehicleName || v.model})</p>
                          <p className="text-[11px] text-slate-300">
                            {v.vehicleType === 'erickshaw' ? 'ई-रिक्शा' : v.vehicleType === 'auto' ? 'ऑटो' : v.vehicleType === 'car7' ? '7-सीटर SUV' : '5-सीटर कार'} • {v.baseLocation || v.stand}
                          </p>
                        </div>
                      </div>
                      <a 
                        href={`tel:${v.phone || v.driverPhone}`} 
                        onClick={(e) => e.stopPropagation()} 
                        className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-[11px] font-bold flex items-center space-x-1"
                      >
                        <PhoneCall className="w-3 h-3" />
                        <span>कॉल</span>
                      </a>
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
                </div>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Clean Category / Section Navigation Bar (User clicks what they want to see) */}
      <div className="px-4">
        <div className="flex space-x-1.5 overflow-x-auto pb-1 scrollbar-none">
          {homeSections.map((sec) => (
            <button
              key={sec.id}
              onClick={() => setActiveSection(sec.id)}
              className={`px-3.5 py-2 rounded-2xl text-xs font-black whitespace-nowrap transition-all border flex items-center space-x-1.5 shadow-sm active:scale-95 ${
                activeSection === sec.id
                  ? 'bg-sky-500 text-slate-950 border-sky-400 shadow-md shadow-sky-500/30'
                  : 'bg-slate-900/90 text-slate-300 border-slate-800 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <span>{sec.icon}</span>
              <span>{sec.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* ============================================================== */}
      {/* VIEW MODE 1: 'all' (CLEAN MINIMAL OVERVIEW - NO CLUTTER) */}
      {/* ============================================================== */}
      {activeSection === 'all' && (
        <div className="space-y-4 animate-in fade-in duration-200">
          {/* Highlight 1: Next Bus Departing Soon Smart Card */}
          {appFeatures?.buses !== false && (
            <div className="px-4">
              <NextBusSmartCard onExploreAll={() => setActiveSection('buses')} />
            </div>
          )}

          {/* Highlight 2: Clean 8-Tile Service Grid (1-Tap into any section) */}
          <div className="px-4">
            <div className="rounded-3xl bg-slate-900/90 border border-slate-800 p-4 sm:p-5 shadow-xl space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2.5">
                <div className="flex items-center space-x-2">
                  <Sparkles className="w-4 h-4 text-sky-400" />
                  <h2 className="text-sm font-black text-white">
                    {language === 'hi' ? 'शेखपुरा नागरिक सेवाएं (1-टैप में खोलें)' : 'Sheikhpura Services (1-Tap)'}
                  </h2>
                </div>
                <span className="text-[11px] text-slate-400">
                  {language === 'hi' ? 'सेक्शन चुनें ➔' : 'Choose ➔'}
                </span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {serviceTiles.map((tile, idx) => (
                  <div
                    key={idx}
                    onClick={tile.action}
                    className="p-3 rounded-2xl bg-slate-950/80 border border-slate-800 hover:border-sky-500/50 hover:bg-slate-900/80 cursor-pointer transition-all active:scale-95 group text-left shadow-sm"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-xl p-1.5 rounded-xl bg-slate-900 border border-slate-800 group-hover:scale-110 transition-transform">
                        {tile.icon}
                      </span>
                      <span className="text-[10px] font-bold text-sky-400 bg-sky-950/80 px-1.5 py-0.5 rounded border border-sky-800/60">
                        {tile.tag}
                      </span>
                    </div>
                    <h3 className="text-xs font-black text-white group-hover:text-sky-300 transition-colors">
                      {tile.title}
                    </h3>
                    <p className="text-[10px] text-slate-400 line-clamp-1 mt-0.5">
                      {tile.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Highlight 3: Compact Live Mandi & Bullion Ticker */}
          {appFeatures?.mandi !== false && (
            <div className="px-4">
              <div className="rounded-2xl bg-gradient-to-r from-amber-950/40 via-slate-900 to-yellow-950/40 border border-amber-600/30 p-3 shadow-md flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center space-x-2">
                  <span className="p-1.5 rounded-lg bg-amber-500/20 text-amber-400">
                    <Wheat className="w-4 h-4" />
                  </span>
                  <div>
                    <span className="text-xs font-black text-white block">
                      आज का भाव: आलू ₹22/kg • प्याज ₹38/kg • सोना 24K ₹78,500/10g
                    </span>
                    <span className="text-[10px] text-emerald-400">
                      ⏱️ {mandiBhav?.lastUpdated || 'आज सुबह'} • कटरा चौक मंडी व शेखपुरा सर्राफा
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setActiveSection('rates')}
                  className="px-3 py-1 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 text-xs font-bold active:scale-95 transition-all flex items-center space-x-1"
                >
                  <span>पूरा भाव देखें ➔</span>
                </button>
              </div>
            </div>
          )}

          {/* Highlight 4: Emergency SOS Hotline Bar */}
          {appFeatures?.emergencySOS !== false && (
            <div className="px-4">
              <div className="rounded-2xl bg-rose-950/40 border border-rose-500/30 p-3 shadow-md flex items-center justify-between gap-2 flex-wrap">
                <div className="flex items-center space-x-2">
                  <ShieldAlert className="w-4 h-4 text-rose-400 animate-pulse" />
                  <span className="text-xs font-bold text-white">
                    आपातकालीन नंबर:
                  </span>
                  <div className="flex items-center space-x-1.5 text-xs font-black">
                    <a href="tel:112" className="px-2 py-0.5 rounded-lg bg-indigo-900 text-indigo-200 border border-indigo-700">112 पुलिस</a>
                    <a href="tel:102" className="px-2 py-0.5 rounded-lg bg-rose-900 text-rose-200 border border-rose-700">102 एम्बुलेंस</a>
                    <a href="tel:101" className="px-2 py-0.5 rounded-lg bg-red-900 text-red-200 border border-red-700">101 फायर</a>
                  </div>
                </div>

                <button
                  onClick={() => setActiveSection('emergency')}
                  className="text-xs text-rose-300 hover:text-white font-bold flex items-center space-x-1"
                >
                  <span>मदद बोर्ड ➔</span>
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ============================================================== */}
      {/* VIEW MODE 2: 'buses' (ONLY BUSES & TRAINS) */}
      {/* ============================================================== */}
      {activeSection === 'buses' && appFeatures?.buses !== false && (
        <div className="space-y-4 px-4 animate-in fade-in duration-200">
          {/* Section Header with Back Button */}
          <div className="flex items-center justify-between bg-slate-900/90 border border-slate-800 p-3 rounded-2xl shadow-md">
            <div className="flex items-center space-x-2">
              <span className="text-xl">🚌</span>
              <h2 className="text-sm font-black text-white">बस एवं ट्रेन समय सारिणी (Schedules)</h2>
            </div>
            <button
              onClick={() => setActiveSection('all')}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-300 hover:text-white border border-slate-700 text-xs font-bold active:scale-95 transition-all flex items-center space-x-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>सभी सेवाएं</span>
            </button>
          </div>

          <NextBusSmartCard onExploreAll={() => setCurrentTab('buses')} />

          {/* Popular Routes */}
          <div className="rounded-3xl bg-slate-900/90 border border-slate-800 p-4 sm:p-5 shadow-xl space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white flex items-center space-x-1.5">
                <Bus className="w-4 h-4 text-amber-400" />
                <span>शेखपुरा से प्रमुख रूट (Popular Routes)</span>
              </h3>
              <button
                onClick={() => setCurrentTab('buses')}
                className="text-xs text-sky-400 hover:text-sky-300 font-semibold flex items-center space-x-0.5"
              >
                <span>सभी 14+ बसें देखें</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {popularRoutes.map((route, i) => (
                <div
                  key={i}
                  onClick={() => setCurrentTab(route.route === 'Kiul' ? 'trains' : 'buses')}
                  className="p-3 rounded-2xl bg-slate-950/80 border border-slate-800 hover:border-sky-500/40 cursor-pointer active:scale-98 transition-all shadow-md group"
                >
                  <div className="flex items-center justify-between text-slate-400 group-hover:text-sky-400 mb-1">
                    <route.icon className="w-4 h-4" />
                    <span className="text-[10px] font-bold text-amber-400">{route.fare}</span>
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-white group-hover:text-sky-300 transition-colors">
                    {route.destination}
                  </h4>
                  <p className="text-[11px] text-slate-400 mt-0.5 flex items-center space-x-1">
                    <Clock className="w-3 h-3 text-slate-400" />
                    <span>{route.duration} • {route.count}</span>
                  </p>
                </div>
              ))}
            </div>

            <div className="pt-2 flex items-center justify-between border-t border-slate-800/80">
              <button
                onClick={() => setCurrentTab('trains')}
                className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-300 border border-slate-700 text-xs font-bold active:scale-95 transition-all flex items-center space-x-1"
              >
                <Train className="w-3.5 h-3.5" />
                <span>ट्रेन टाइमटेबल खोलें ➔</span>
              </button>

              <button
                onClick={() => setCurrentTab('buses')}
                className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black shadow-md active:scale-95 transition-all"
              >
                बस सीट बुक करें ➔
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* VIEW MODE 3: 'cabs' (ONLY LOCAL RIDES & DIRECT DRIVERS) */}
      {/* ============================================================== */}
      {activeSection === 'cabs' && appFeatures?.localRides !== false && (
        <div className="space-y-4 px-4 animate-in fade-in duration-200">
          {/* Section Header with Back Button */}
          <div className="flex items-center justify-between bg-slate-900/90 border border-slate-800 p-3 rounded-2xl shadow-md">
            <div className="flex items-center space-x-2">
              <span className="text-xl">🚖</span>
              <h2 className="text-sm font-black text-white">लोकल सवारी & प्राइवेट कैब डायरेक्टरी</h2>
            </div>
            <button
              onClick={() => setActiveSection('all')}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-300 hover:text-white border border-slate-700 text-xs font-bold active:scale-95 transition-all flex items-center space-x-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>सभी सेवाएं</span>
            </button>
          </div>

          {/* 100% Direct Driver Booking Notice (0% Middleman / Emergency Ready) */}
          <div className="rounded-2xl bg-gradient-to-r from-amber-950/50 via-slate-900 to-emerald-950/40 border border-amber-500/40 p-4 text-xs text-amber-200/90 flex items-start space-x-3 shadow-lg">
            <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30 flex-shrink-0 mt-0.5">
              <PhoneCall className="w-5 h-5 text-amber-400 animate-pulse" />
            </div>
            <div className="space-y-1">
              <div className="flex items-center space-x-2 flex-wrap">
                <h3 className="font-black text-amber-300 text-sm">
                  📞 100% डायरेक्ट ड्राइवर संपर्क (Direct Citizen-to-Driver)
                </h3>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold">
                  0% कमीशन • कोई बिचौलिया नहीं
                </span>
              </div>
              <p className="text-slate-300 text-[11px] leading-relaxed">
                इमरजेंसी, अस्पताल या सफर में <strong>सीधे ड्राइवर के मोबाइल या WhatsApp पर बात करके</strong> गाड़ी तय करें। भाड़ा व समय सीधे ड्राइवर से तय होता है—इसमें ऐप एडमिन की कोई मध्यस्थता या कमीशन नहीं है।
              </p>
            </div>
          </div>

          {/* 4 Category Slots */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { type: 'erickshaw', label: language === 'hi' ? 'ई-रिक्शा (टोटो)' : 'E-Rickshaw', icon: '🛺', sub: '₹10-20 लोकल सवारी', count: (vehicles || []).filter(v => (v.vehicleType === 'erickshaw' || v.type === 'erickshaw')).length },
              { type: 'auto', label: language === 'hi' ? 'ऑटो रिक्शा' : 'Auto Rickshaw', icon: '🛺', sub: 'शेयरिंग व रिजर्व', count: (vehicles || []).filter(v => (v.vehicleType === 'auto' || v.type === 'auto')).length },
              { type: 'car5', label: language === 'hi' ? '5-सीटर कार' : '5-Seater Car', icon: '🚗', sub: 'Dzire, Tiago AC', count: (vehicles || []).filter(v => (v.vehicleType === 'car5' || v.type === 'car5')).length },
              { type: 'car7', label: language === 'hi' ? '7-सीटर SUV' : '7-Seater SUV', icon: '🚙', sub: 'Scorpio, Bolero', count: (vehicles || []).filter(v => (v.vehicleType === 'car7' || v.type === 'car7')).length },
            ].map((cat, idx) => (
              <div
                key={idx}
                onClick={() => setCurrentTab('vehicles')}
                className="p-3 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-500/40 cursor-pointer transition-all active:scale-95 group shadow-md"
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

          {/* Driver Cards Preview with 1-Tap Calling */}
          <div className="space-y-3">
            {(vehicles || []).slice(0, 4).map(v => (
              <div
                key={v.id}
                className="p-4 rounded-3xl bg-slate-900/90 border border-slate-800 hover:border-emerald-500/30 shadow-lg space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start space-x-3">
                    <div className="w-11 h-11 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center text-xl flex-shrink-0 shadow-inner">
                      {(v.vehicleType === 'erickshaw' || v.type === 'erickshaw') ? '🛺' : (v.vehicleType === 'auto' || v.type === 'auto') ? '🛺' : (v.vehicleType === 'car7' || v.type === 'car7') ? '🚙' : '🚗'}
                    </div>
                    <div>
                      <div className="flex items-center space-x-1.5">
                        <h4 className="text-sm sm:text-base font-black text-white">{v.driverName}</h4>
                        {v.verified && <CheckCircle2 className="w-3.5 h-3.5 text-sky-400 flex-shrink-0" />}
                      </div>
                      <p className="text-xs text-sky-300 font-bold mt-0.5">
                        {v.vehicleName || v.model} • <span className="font-mono text-amber-300">{v.vehicleNumber || v.plateNumber}</span>
                      </p>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        📍 {v.baseLocation || v.stand}
                      </p>
                    </div>
                  </div>

                  {showVehicleRatings && (
                    <div className="flex items-center space-x-1 text-xs text-amber-400 font-bold bg-slate-950 px-2 py-1 rounded-xl border border-slate-800">
                      <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                      <span>{v.rating || 5.0}</span>
                    </div>
                  )}
                </div>

                {/* Direct Action Bar */}
                <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between gap-2 flex-wrap">
                  <span className="text-[11px] font-bold text-emerald-400">
                    💰 {v.fareDetails || v.fare || 'उचित दर'}
                  </span>

                  <div className="flex items-center space-x-2">
                    <a
                      href={`tel:${v.phone || v.driverPhone}`}
                      className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black flex items-center space-x-1.5 shadow-md active:scale-95 transition-all"
                    >
                      <PhoneCall className="w-3.5 h-3.5" />
                      <span>कॉल करें ({v.phone || v.driverPhone})</span>
                    </a>
                    <a
                      href={`https://wa.me/91${(v.whatsapp || v.phone || v.driverPhone || '').replace(/[^0-9]/g, '')}?text=${encodeURIComponent(`नमस्ते ${v.driverName} जी, मुझे आपकी गाड़ी (${v.vehicleName || v.model}) बुक करनी है। क्या आप उपलब्ध हैं?`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-emerald-500/40 text-xs font-bold flex items-center space-x-1 active:scale-95"
                    >
                      <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-2 text-center">
            <button
              onClick={() => setCurrentTab('vehicles')}
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-emerald-600 to-sky-600 hover:from-emerald-500 hover:to-sky-500 text-white font-black text-xs sm:text-sm shadow-xl active:scale-95 transition-all"
            >
              सभी 8+ गाड़ियाँ & रेटिंग्स देखें (Open Full Directory) ➔
            </button>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* VIEW MODE 4: 'rates' (ONLY MANDI & BULLION & UTILITIES) */}
      {/* ============================================================== */}
      {activeSection === 'rates' && (
        <div className="space-y-4 px-4 animate-in fade-in duration-200">
          {/* Section Header with Back Button */}
          <div className="flex items-center justify-between bg-slate-900/90 border border-slate-800 p-3 rounded-2xl shadow-md">
            <div className="flex items-center space-x-2">
              <span className="text-xl">🌾</span>
              <h2 className="text-sm font-black text-white">दैनिक मंडी भाव, सर्राफा & आवश्यक सेवाएं</h2>
            </div>
            <button
              onClick={() => setActiveSection('all')}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-300 hover:text-white border border-slate-700 text-xs font-bold active:scale-95 transition-all flex items-center space-x-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>सभी सेवाएं</span>
            </button>
          </div>

          {/* Mandi Bhav Card */}
          {appFeatures?.mandi !== false && (
            <div className="rounded-3xl bg-gradient-to-br from-amber-950/50 via-slate-900 to-emerald-950/40 border border-amber-600/30 p-4 sm:p-5 shadow-xl space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="p-2 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
                    <Wheat className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="text-sm sm:text-base font-black text-white">
                      आज का मंडी भाव (सब्जी व अनाज)
                    </h3>
                    <p className="text-[11px] text-emerald-400 font-bold">
                      ⏱️ {mandiBhav?.lastUpdated || 'आज का भाव'} • कटरा चौक मंडी
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setCurrentTab('mandi')}
                  className="text-xs text-amber-400 hover:text-amber-300 font-bold flex items-center space-x-1"
                >
                  <span>पूरा भाव</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {(mandiBhav?.items || [
                  { name: 'आलू (नया)', rate: '₹22', unit: 'किलो' },
                  { name: 'प्याज (नासिक)', rate: '₹38', unit: 'किलो' },
                  { name: 'टमाटर (देसी)', rate: '₹25', unit: 'किलो' },
                  { name: 'गेहूं (शरबती)', rate: '₹2450', unit: 'क्विंटल' }
                ]).slice(0, 8).map((m, idx) => (
                  <div
                    key={idx}
                    onClick={() => setCurrentTab('mandi')}
                    className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-amber-500/40 cursor-pointer transition-all"
                  >
                    <span className="text-[11px] text-slate-300 font-semibold block">{m.hindiName || m.name}</span>
                    <span className="text-sm font-black text-amber-400">₹{m.rate}</span>
                    <span className="text-[10px] text-slate-400 ml-1">/{m.unit}</span>
                  </div>
                ))}
              </div>

              {/* One-Tap Utilities */}
              <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between flex-wrap gap-2">
                <span className="text-[11px] text-slate-400 font-bold">हेल्पलाइन:</span>
                <div className="flex items-center space-x-1.5 flex-wrap gap-y-1">
                  <a
                    href="tel:7718955555"
                    className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 text-xs font-bold border border-slate-700 flex items-center space-x-1"
                  >
                    <Fuel className="w-3 h-3 text-amber-400" />
                    <span>गैस बुकिंग (7718955555)</span>
                  </a>
                  <a
                    href="tel:06341222100"
                    className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-sky-300 text-xs font-bold border border-slate-700 flex items-center space-x-1"
                  >
                    <Droplet className="w-3 h-3 text-sky-400" />
                    <span>जल आपूर्ति</span>
                  </a>
                  <a
                    href="tel:1912"
                    className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-yellow-300 text-xs font-bold border border-slate-700 flex items-center space-x-1"
                  >
                    <Zap className="w-3 h-3 text-yellow-400" />
                    <span>बिजली (1912)</span>
                  </a>
                </div>
              </div>
            </div>
          )}

          {/* Gold & Silver Card */}
          {appFeatures?.goldSilver !== false && (
            <div className="rounded-3xl bg-gradient-to-br from-yellow-950/50 via-slate-900 to-amber-950/40 border border-yellow-600/30 p-4 sm:p-5 shadow-xl space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="p-2 rounded-xl bg-yellow-500/20 text-yellow-400 border border-yellow-500/30">
                    <Sparkles className="w-5 h-5 text-yellow-400" />
                  </span>
                  <div>
                    <h3 className="text-sm sm:text-base font-black text-white">
                      सोना एवं चांदी का ताज़ा सर्राफा भाव
                    </h3>
                    <p className="text-[11px] text-yellow-300/80 font-bold">
                      ⏱️ {goldSilverRates?.lastUpdated || 'आज का भाव'} • शेखपुरा सर्राफा बाजार
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setCurrentTab('mandi')}
                  className="text-xs text-yellow-400 hover:text-yellow-300 font-bold flex items-center space-x-1"
                >
                  <span>पूरा भाव</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {(goldSilverRates?.items || []).slice(0, 4).map((g) => (
                  <div
                    key={g.id}
                    onClick={() => setCurrentTab('mandi')}
                    className="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800 hover:border-yellow-500/40 cursor-pointer transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-slate-300 font-bold">{g.shortName}</span>
                      {g.trend === 'up' && <span className="text-[10px] text-rose-400 font-black">▲ तेजी</span>}
                      {g.trend === 'down' && <span className="text-[10px] text-emerald-400 font-black">▼ गिरावट</span>}
                    </div>
                    <div className="mt-1">
                      <span className="text-sm font-black text-yellow-400">₹{Number(g.rate).toLocaleString('en-IN')}</span>
                      <span className="text-[10px] text-slate-400 ml-1">/{g.unit?.includes('10') ? '10g' : '1kg'}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* ============================================================== */}
      {/* VIEW MODE 5: 'emergency' (ONLY SOS, KHOYA-PAYA & HELP) */}
      {/* ============================================================== */}
      {activeSection === 'emergency' && (
        <div className="space-y-4 px-4 animate-in fade-in duration-200">
          {/* Section Header with Back Button */}
          <div className="flex items-center justify-between bg-slate-900/90 border border-slate-800 p-3 rounded-2xl shadow-md">
            <div className="flex items-center space-x-2">
              <span className="text-xl">🚨</span>
              <h2 className="text-sm font-black text-white">आपातकालीन सेवाएं & सामुदायिक मदद</h2>
            </div>
            <button
              onClick={() => setActiveSection('all')}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-300 hover:text-white border border-slate-700 text-xs font-bold active:scale-95 transition-all flex items-center space-x-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>सभी सेवाएं</span>
            </button>
          </div>

          {/* Emergency 4 Helplines Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <a
              href="tel:112"
              className="p-4 rounded-2xl bg-indigo-950/60 border border-indigo-500/40 text-center active:scale-95 transition-all shadow-md group hover:border-indigo-400"
            >
              <div className="w-10 h-10 mx-auto rounded-full bg-indigo-500/20 text-indigo-400 flex items-center justify-center mb-1 group-hover:scale-110 transition-transform">
                <ShieldAlert className="w-5 h-5" />
              </div>
              <span className="text-xs font-black text-white block">112 पुलिस सहायता</span>
              <span className="text-[10px] text-indigo-300">Police Helpline</span>
            </a>

            <a
              href="tel:102"
              className="p-4 rounded-2xl bg-rose-950/60 border border-rose-500/40 text-center active:scale-95 transition-all shadow-md group hover:border-rose-400"
            >
              <div className="w-10 h-10 mx-auto rounded-full bg-rose-500/20 text-rose-400 flex items-center justify-center mb-1 group-hover:scale-110 transition-transform">
                <HeartPulse className="w-5 h-5" />
              </div>
              <span className="text-xs font-black text-white block">102 एम्बुलेंस</span>
              <span className="text-[10px] text-rose-300">Ambulance Service</span>
            </a>

            <a
              href="tel:101"
              className="p-4 rounded-2xl bg-red-950/60 border border-red-500/40 text-center active:scale-95 transition-all shadow-md group hover:border-red-400"
            >
              <div className="w-10 h-10 mx-auto rounded-full bg-red-500/20 text-red-400 flex items-center justify-center mb-1 group-hover:scale-110 transition-transform">
                <Flame className="w-5 h-5" />
              </div>
              <span className="text-xs font-black text-white block">101 अग्निशमन</span>
              <span className="text-[10px] text-red-300">Fire Brigade</span>
            </a>

            <a
              href="tel:1091"
              className="p-4 rounded-2xl bg-purple-950/60 border border-purple-500/40 text-center active:scale-95 transition-all shadow-md group hover:border-purple-400"
            >
              <div className="w-10 h-10 mx-auto rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center mb-1 group-hover:scale-110 transition-transform">
                <Heart className="w-5 h-5" />
              </div>
              <span className="text-xs font-black text-white block">1091 महिला हेल्प</span>
              <span className="text-[10px] text-purple-300">Women Helpline</span>
            </a>
          </div>

          {/* Khoya-Paya Board Card */}
          {appFeatures?.help !== false && (
            <div className="rounded-3xl bg-slate-900 border border-slate-800 p-4 sm:p-5 shadow-xl space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="p-2 rounded-xl bg-rose-500/20 text-rose-400 border border-rose-500/30">
                    <HelpCircle className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="text-sm sm:text-base font-black text-white">
                      खोया-पाया & सामुदायिक मदद बोर्ड
                    </h3>
                    <p className="text-[11px] text-slate-400">
                      खोए दस्तावेज, वस्तुएं एवं तत्काल रक्त आवश्यकता
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setCurrentTab('help')}
                  className="text-xs text-rose-400 hover:text-rose-300 font-bold flex items-center space-x-1"
                >
                  <span>बोर्ड खोलें</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              {(communityHelp || []).filter(h => h.status === 'approved').slice(0, 2).map(alert => (
                <div
                  key={alert.id}
                  onClick={() => setCurrentTab('help')}
                  className="p-3 rounded-2xl bg-slate-950/70 border border-slate-800/90 hover:border-rose-500/40 cursor-pointer transition-all"
                >
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 text-[10px] font-bold">
                      {alert.category === 'lost' ? 'खोया (Lost)' : alert.category === 'found' ? 'पाया (Found)' : 'आपातकालीन'}
                    </span>
                    <span className="text-[10px] text-amber-400 font-bold">
                      {formatTimeAgo(alert.publishedAt || alert.date, language)}
                    </span>
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-white line-clamp-1">
                    {alert.title}
                  </h4>
                  <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">
                    📍 {alert.location} • संपर्क: {alert.contactPhone}
                  </p>
                </div>
              ))}

              <div className="pt-2 flex items-center justify-between">
                <button
                  onClick={() => setShowSOSModal(true)}
                  className="px-3 py-1.5 rounded-xl bg-rose-600 text-white text-xs font-black shadow-md"
                >
                  आपातकालीन SOS खोलें
                </button>
                <button
                  onClick={() => setCurrentTab('help')}
                  className="px-3.5 py-1.5 rounded-xl bg-slate-800 text-sky-300 text-xs font-bold border border-slate-700"
                >
                  नया अलर्ट पोस्ट करें ➔
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ============================================================== */}
      {/* VIEW MODE 6: 'directory' (DOCTORS, MEDICAL & BLOOD) */}
      {/* ============================================================== */}
      {activeSection === 'directory' && appFeatures?.directory !== false && (
        <div className="space-y-4 px-4 animate-in fade-in duration-200">
          {/* Section Header with Back Button */}
          <div className="flex items-center justify-between bg-slate-900/90 border border-slate-800 p-3 rounded-2xl shadow-md">
            <div className="flex items-center space-x-2">
              <span className="text-xl">🏥</span>
              <h2 className="text-sm font-black text-white">डॉक्टर्स, मेडिकल स्टोर & नागरिक सेवाएं</h2>
            </div>
            <button
              onClick={() => setActiveSection('all')}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-300 hover:text-white border border-slate-700 text-xs font-bold active:scale-95 transition-all flex items-center space-x-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>सभी सेवाएं</span>
            </button>
          </div>

          {/* Doctors Preview */}
          <div className="space-y-2.5">
            {directory.slice(0, 4).map(d => (
              <div
                key={d.id}
                className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between gap-3 shadow-md"
              >
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-rose-500/10 text-rose-400 border border-rose-500/30 flex items-center justify-center flex-shrink-0">
                    <HeartPulse className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white">{d.name}</h4>
                    <p className="text-xs text-sky-300">{d.specialty} • {d.address}</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">समय: {d.timing || '10:00 AM - 07:00 PM'}</p>
                  </div>
                </div>

                <a
                  href={`tel:${d.phone}`}
                  className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center space-x-1 shadow-md active:scale-95 flex-shrink-0"
                >
                  <PhoneCall className="w-3 h-3" />
                  <span>कॉल</span>
                </a>
              </div>
            ))}
          </div>

          <button
            onClick={() => setCurrentTab('directory')}
            className="w-full py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-sky-300 font-bold text-xs sm:text-sm border border-slate-700 active:scale-95 transition-all"
          >
            पूरी नागरिक डायरेक्टरी (डॉक्टर्स, दवा दुकानें, सेवाएं) खोलें ➔
          </button>
        </div>
      )}

      {/* ============================================================== */}
      {/* VIEW MODE 7: 'education' (SCHOOLS, COLLEGES & STUDENTS) */}
      {/* ============================================================== */}
      {activeSection === 'education' && (
        <div className="space-y-4 px-4 animate-in fade-in duration-200">
          {/* Section Header with Back Button */}
          <div className="flex items-center justify-between bg-slate-900/90 border border-slate-800 p-3 rounded-2xl shadow-md">
            <div className="flex items-center space-x-2">
              <span className="text-xl">🏫</span>
              <h2 className="text-sm font-black text-white">स्कूल, कॉलेज एवं छात्र कॉर्नर</h2>
            </div>
            <button
              onClick={() => setActiveSection('all')}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-300 hover:text-white border border-slate-700 text-xs font-bold active:scale-95 transition-all flex items-center space-x-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>सभी सेवाएं</span>
            </button>
          </div>

          {/* Schools Card */}
          {appFeatures?.schools !== false && (
            <div className="rounded-3xl bg-slate-900 border border-slate-800 p-4 sm:p-5 shadow-xl space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm sm:text-base font-black text-white">
                    शेखपुरा के प्रमुख स्कूल एवं कॉलेज
                  </h3>
                  <p className="text-xs text-slate-400">
                    आर.डी. कॉलेज, नवोदय, केंद्रीय विद्यालय व निजी संस्थान
                  </p>
                </div>
                <button
                  onClick={() => setCurrentTab('schools')}
                  className="text-xs text-sky-400 hover:text-sky-300 font-bold flex items-center space-x-0.5"
                >
                  <span>सभी देखें</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {(schoolsColleges || []).slice(0, 4).map((sch) => (
                  <div
                    key={sch.id}
                    onClick={() => setCurrentTab('schools')}
                    className="p-3 rounded-2xl bg-slate-950/80 border border-slate-800 hover:border-sky-500/40 cursor-pointer transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-500/30">
                        {sch.type}
                      </span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        sch.admissionStatus === 'open' 
                          ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' 
                          : 'bg-slate-800 text-slate-400'
                      }`}>
                        {sch.admissionStatus === 'open' ? '🟢 एडमिशन चालू' : '🔴 बंद'}
                      </span>
                    </div>
                    <h4 className="text-xs sm:text-sm font-bold text-white mt-1.5 line-clamp-1">
                      {sch.hindiName || sch.name}
                    </h4>
                    <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">
                      📚 {sch.courses}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Students Corner */}
          {appFeatures?.students !== false && (
            <div className="rounded-3xl bg-slate-900 border border-slate-800 p-4 sm:p-5 shadow-xl space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-sm sm:text-base font-black text-white flex items-center space-x-1.5">
                    <GraduationCap className="w-4 h-4 text-sky-400" />
                    <span>छात्र कॉर्नर: लाइब्रेरी व परीक्षा स्पेशल</span>
                  </h3>
                  <p className="text-xs text-slate-400">
                    स्टडी लाइब्रेरी, कोचिंग संस्थान व सरकारी भर्ती लिंक
                  </p>
                </div>
                <button
                  onClick={() => setCurrentTab('students')}
                  className="text-xs text-sky-400 hover:text-sky-300 font-bold flex items-center space-x-0.5"
                >
                  <span>विस्तार से</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => setCurrentTab('students')}
                  className="p-3 rounded-2xl bg-slate-950/80 border border-slate-800 text-left hover:border-sky-500/40"
                >
                  <span className="text-lg">📖</span>
                  <h4 className="text-xs font-bold text-white mt-1">स्टडी लाइब्रेरी</h4>
                  <p className="text-[10px] text-slate-400">24x7 सेल्फ स्टडी रूम्स</p>
                </button>

                <button
                  onClick={() => setCurrentTab('students')}
                  className="p-3 rounded-2xl bg-slate-950/80 border border-slate-800 text-left hover:border-sky-500/40"
                >
                  <span className="text-lg">🎯</span>
                  <h4 className="text-xs font-bold text-white mt-1">कोचिंग संस्थान</h4>
                  <p className="text-[10px] text-slate-400">SSC, BPSC, रेलवे तैयारी</p>
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ============================================================== */}
      {/* VIEW MODE 8: 'news' (ONLY DISTRICT NEWS) */}
      {/* ============================================================== */}
      {activeSection === 'news' && appFeatures?.news !== false && (
        <div className="space-y-4 px-4 animate-in fade-in duration-200">
          {/* Section Header with Back Button */}
          <div className="flex items-center justify-between bg-slate-900/90 border border-slate-800 p-3 rounded-2xl shadow-md">
            <div className="flex items-center space-x-2">
              <span className="text-xl">📰</span>
              <h2 className="text-sm font-black text-white">शेखपुरा जिला समाचार (District News)</h2>
            </div>
            <button
              onClick={() => setActiveSection('all')}
              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-300 hover:text-white border border-slate-700 text-xs font-bold active:scale-95 transition-all flex items-center space-x-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>सभी सेवाएं</span>
            </button>
          </div>

          <div className="space-y-3">
            {news.filter(n => n.status === 'approved').slice(0, 4).map((item) => (
              <div
                key={item.id}
                onClick={() => setCurrentTab('news')}
                className="flex space-x-3 p-3.5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-slate-700 cursor-pointer transition-all shadow-md"
              >
                {item.imageUrl && (
                  <img
                    src={item.imageUrl}
                    alt={item.headline}
                    className="w-20 h-20 rounded-xl object-cover flex-shrink-0 bg-slate-800"
                  />
                )}
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center space-x-2 text-[10px] text-slate-400 mb-1">
                      <span className="px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 font-bold">
                        {item.category || 'स्थानीय समाचार'}
                      </span>
                      <span className="text-amber-400 font-medium">
                        {formatTimeAgo(item.publishedAt || item.date, language)}
                      </span>
                    </div>
                    <h4 className="text-xs sm:text-sm font-bold text-white line-clamp-2 leading-snug">
                      {item.headline}
                    </h4>
                  </div>

                  {item.source && (
                    <div className="flex items-center space-x-1 text-[10px] text-slate-400 mt-1">
                      <span>स्रोत:</span>
                      <span className="text-slate-300 font-medium">{item.source}</span>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={() => setCurrentTab('news')}
            className="w-full py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-sky-300 font-bold text-xs sm:text-sm border border-slate-700 active:scale-95 transition-all"
          >
            सभी समाचार पढ़ें व अपनी खबर पोस्ट करें ➔
          </button>
        </div>
      )}

      {/* Footer Branding & Discreet Admin Link */}
      <footer className="mt-8 pt-4 pb-8 border-t border-slate-800/80 text-center text-xs text-slate-400 space-y-2">
        <p className="font-medium text-slate-400">
          शेख़पुरा कनेक्ट • गैर-सरकारी एवं निःशुल्क नागरिक सुविधा सेवा
        </p>
        <p className="text-[11px] text-slate-500">
          शेखपुरा जिला (बिहार) के नागरिकों, छात्रों एवं यात्रियों के लिए समर्पित।
        </p>
        <div className="flex items-center justify-center space-x-3 text-[11px] text-slate-400 pt-1">
          <button 
            onClick={() => setShowAboutModal(true)}
            className="hover:text-amber-300 underline underline-offset-4 decoration-slate-700 font-semibold"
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
            className="text-slate-600 hover:text-slate-400 text-[10px]"
            title="अधिकृत प्रशासनिक स्टाफ"
          >
            प्रशासनिक लॉगिन
          </button>
        </div>
      </footer>
    </div>
  );
};
