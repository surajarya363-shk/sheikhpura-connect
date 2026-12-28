import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  Clock, 
  MapPin, 
  Search, 
  PhoneCall, 
  Flame, 
  Droplet, 
  Zap, 
  Share2, 
  ShieldAlert, 
  CheckCircle2, 
  MessageSquare, 
  Sparkles,
  ShoppingBag,
  Wheat,
  Fuel
} from 'lucide-react';

export const MandiUtilities = () => {
  const { mandiBhav, goldSilverRates, utilities, language, t } = useApp();
  const [activeMainTab, setActiveMainTab] = useState('mandi'); // 'mandi', 'gold', 'utilities'
  const [mandiFilter, setMandiFilter] = useState('all'); // 'all', 'sabzi', 'anaj'
  const [searchQuery, setSearchQuery] = useState('');

  const { items = [], lastUpdated = 'आज का ताज़ा भाव', mandiLocation = 'शेखपुरा मंडी' } = mandiBhav || {};
  const { gasAgencies = [], waterSupply = [], electricity = [] } = utilities || {};

  const handleShareGoldSilver = () => {
    const list = (goldSilverRates?.items || []).map(g => `• *${g.shortName}*: ₹${Number(g.rate).toLocaleString('en-IN')} (${g.unit}) ${g.change ? `[${g.change}]` : ''}`).join('\n');
    const text = `🪙 *शेखपुरा सर्राफा बाजार दैनिक भाव (Gold & Silver Rates)*\n\n` +
      `📅 *अपडेट:* ${goldSilverRates?.lastUpdated || 'आज का भाव'}\n` +
      `📍 *स्रोत:* शेखपुरा ज्वेलर्स एसोसिएशन (हॉलमार्क 916)\n\n` +
      `${list}\n\n` +
      `📲 शेखपुरा मंडी, सर्राफा भाव व नागरिक सेवाएं देखें:\n👉 https://sheikhpura.vercel.app/`;

    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
  };

  const q = searchQuery.trim().toLowerCase();

  const filteredMandiItems = items.filter(it => {
    const matchesCat = mandiFilter === 'all' || it.category === mandiFilter;
    const matchesSearch = !q || it.name.toLowerCase().includes(q) || (it.hindiName && it.hindiName.toLowerCase().includes(q));
    return matchesCat && matchesSearch;
  });

  const getTrendIcon = (trend) => {
    if (trend === 'up') return <span className="flex items-center text-rose-400 text-xs font-bold"><TrendingUp className="w-3.5 h-3.5 mr-0.5" />तेजी</span>;
    if (trend === 'down') return <span className="flex items-center text-emerald-400 text-xs font-bold"><TrendingDown className="w-3.5 h-3.5 mr-0.5" />गिरावट</span>;
    return <span className="flex items-center text-slate-400 text-xs font-bold"><Minus className="w-3.5 h-3.5 mr-0.5" />स्थिर</span>;
  };

  const handleShareMandi = () => {
    const topItems = items.slice(0, 8).map(it => `• ${it.hindiName || it.name}: *₹${it.rate}* (${it.unit})`).join('\n');
    const text = `🌾 *शेखपुरा थोक मंडी दैनिक भाव (Aaj Ka Mandi Bhav)*\n\n` +
      `📅 *अपडेट:* ${lastUpdated}\n` +
      `📍 *स्थान:* ${mandiLocation}\n\n` +
      `${topItems}\n\n` +
      `📲 सभी सब्जियों एवं अनाज के लाइव भाव व उपयोगिताएं देखें:\n👉 https://sheikhpura.vercel.app/`;

    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="space-y-4 pb-28 px-4 pt-2 max-w-4xl mx-auto">
      {/* Top Banner */}
      <div className="rounded-3xl bg-gradient-to-br from-amber-950/60 via-slate-900 to-emerald-950/40 p-4 sm:p-5 border border-amber-600/30 shadow-xl relative overflow-hidden">
        <div className="flex items-center space-x-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-1">
          <Wheat className="w-4 h-4" />
          <span>Daily Market & Utilities • मंडी भाव एवं नागरिक सेवाएं</span>
        </div>

        <h1 className="text-xl sm:text-2xl font-black text-white">
          {t('mandiTitle')}
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 mt-1">
          {t('mandiSub')}
        </p>

        {/* Main Tab Toggle: Mandi Bhav vs Gold/Silver vs Daily Utilities */}
        <div className="mt-4 flex p-1 bg-slate-950/80 rounded-2xl border border-slate-800 max-w-lg">
          <button
            onClick={() => setActiveMainTab('mandi')}
            className={`flex-1 flex items-center justify-center space-x-1.5 py-2 rounded-xl text-xs font-black transition-all ${
              activeMainTab === 'mandi'
                ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Wheat className="w-4 h-4" />
            <span>{language === 'hi' ? 'मंडी भाव' : 'Mandi'}</span>
          </button>

          <button
            onClick={() => setActiveMainTab('gold')}
            className={`flex-1 flex items-center justify-center space-x-1.5 py-2 rounded-xl text-xs font-black transition-all ${
              activeMainTab === 'gold'
                ? 'bg-gradient-to-r from-yellow-500 to-amber-500 text-slate-950 shadow-md shadow-yellow-500/20'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>{language === 'hi' ? 'सोना-चांदी' : 'Gold/Silver'}</span>
          </button>

          <button
            onClick={() => setActiveMainTab('utilities')}
            className={`flex-1 flex items-center justify-center space-x-1.5 py-2 rounded-xl text-xs font-black transition-all ${
              activeMainTab === 'utilities'
                ? 'bg-sky-500 text-white shadow-md shadow-sky-500/20'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Zap className="w-4 h-4" />
            <span>{language === 'hi' ? 'दैनिक सेवाएं' : 'Utilities'}</span>
          </button>
        </div>
      </div>

      {/* VIEW 1: MANDI BHAV */}
      {activeMainTab === 'mandi' && (
        <div className="space-y-4 animate-in fade-in">
          {/* Metadata Bar & Share Button */}
          <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md">
            <div className="space-y-1">
              <div className="flex items-center space-x-2 text-xs">
                <span className="flex items-center space-x-1 text-emerald-400 font-bold bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{lastUpdated}</span>
                </span>
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              </div>
              <p className="text-[11px] text-slate-400 flex items-center space-x-1">
                <MapPin className="w-3 h-3 text-amber-400 flex-shrink-0" />
                <span>{mandiLocation}</span>
              </p>
            </div>

            <button
              onClick={handleShareMandi}
              className="flex items-center justify-center space-x-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black shadow-md shadow-emerald-600/30 active:scale-95 transition-all flex-shrink-0"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>पूरा मंडी भाव WhatsApp पर भेजें</span>
            </button>
          </div>

          {/* Search & Category Pills */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
            <div className="flex space-x-1.5 overflow-x-auto pb-1 scrollbar-none">
              {[
                { id: 'all', label: language === 'hi' ? 'सभी भाव' : 'All Rates' },
                { id: 'sabzi', label: language === 'hi' ? 'ताज़ा सब्जियां' : 'Vegetables' },
                { id: 'anaj', label: language === 'hi' ? 'अनाज व दलहन' : 'Grains & Pulses' },
              ].map(pill => (
                <button
                  key={pill.id}
                  onClick={() => setMandiFilter(pill.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
                    mandiFilter === pill.id
                      ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md font-black'
                      : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
                  }`}
                >
                  {pill.label}
                </button>
              ))}
            </div>

            <div className="relative min-w-[200px]">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="आलू, प्याज, गेहूं..."
                className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-amber-500"
              />
            </div>
          </div>

          {/* Mandi Items Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
            {filteredMandiItems.map((item) => (
              <div
                key={item.id}
                className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 shadow-lg flex flex-col justify-between transition-all group"
              >
                <div>
                  <div className="flex items-center justify-between gap-1 mb-1">
                    <span className="text-[10px] font-bold uppercase px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">
                      {item.category === 'sabzi' ? 'सब्जी' : 'अनाज'}
                    </span>
                    {getTrendIcon(item.trend)}
                  </div>

                  <h3 className="text-sm font-black text-white group-hover:text-amber-300 transition-colors">
                    {item.hindiName || item.name}
                  </h3>
                  <p className="text-[11px] text-slate-400">{item.name}</p>

                  <div className="mt-2 p-2 rounded-xl bg-slate-950/70 border border-slate-800/80">
                    <span className="text-[10px] text-slate-400 block">थोक / खुदरा भाव:</span>
                    <div className="flex items-baseline space-x-1">
                      <span className="text-lg font-black text-amber-400">₹{item.rate}</span>
                      <span className="text-[11px] text-slate-300 font-medium">/{item.unit.replace('प्रति ', '')}</span>
                    </div>
                  </div>
                </div>

                {item.note && (
                  <p className="text-[10px] text-emerald-400 mt-2 font-medium">
                    ✓ {item.note}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* VIEW 2: GOLD & SILVER BULLION RATES (सर्राफा भाव) */}
      {activeMainTab === 'gold' && (
        <div className="space-y-4 animate-in fade-in">
          {/* Metadata & Share Bar */}
          <div className="p-3.5 rounded-2xl bg-gradient-to-r from-yellow-950/40 via-slate-900 to-amber-950/30 border border-yellow-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md">
            <div className="space-y-1">
              <div className="flex items-center space-x-2 text-xs">
                <span className="flex items-center space-x-1 text-yellow-300 font-bold bg-yellow-500/10 px-2.5 py-0.5 rounded-full border border-yellow-500/20">
                  <Clock className="w-3.5 h-3.5 text-yellow-400" />
                  <span>{goldSilverRates?.lastUpdated || 'आज का भाव'}</span>
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-yellow-500/20 text-yellow-300 border border-yellow-500/30 font-bold">
                  हॉलमार्क 916
                </span>
              </div>
              <p className="text-[11px] text-slate-400 flex items-center space-x-1">
                <MapPin className="w-3 h-3 text-amber-400 flex-shrink-0" />
                <span>{goldSilverRates?.source || 'शेखपुरा सर्राफा बाजार एसोसिएशन'}</span>
              </p>
            </div>

            <button
              onClick={handleShareGoldSilver}
              className="flex items-center justify-center space-x-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black shadow-md shadow-emerald-600/30 active:scale-95 transition-all self-start sm:self-auto"
            >
              <Share2 className="w-4 h-4 text-emerald-200" />
              <span>{language === 'hi' ? 'सर्राफा बुलेटिन WhatsApp करें' : 'Share on WhatsApp'}</span>
            </button>
          </div>

          {/* Rates Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
            {(goldSilverRates?.items || []).map((bullion) => (
              <div
                key={bullion.id}
                className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-yellow-500/40 shadow-lg transition-all"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full border ${
                      bullion.metal === 'gold' 
                        ? 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30' 
                        : 'bg-slate-700/40 text-slate-200 border-slate-600'
                    }`}>
                      {bullion.metal === 'gold' ? '🪙 स्वर्ण / Gold' : '⚪ रजत / Silver'}
                    </span>
                    <h3 className="text-sm font-black text-white mt-1.5">{bullion.name}</h3>
                    <p className="text-xs text-slate-400 mt-0.5">{bullion.purity}</p>
                  </div>

                  <div className="text-right">
                    {getTrendIcon(bullion.trend)}
                    {bullion.change && (
                      <span className="text-[10px] text-amber-300 font-bold block mt-0.5">{bullion.change}</span>
                    )}
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-baseline justify-between">
                  <div>
                    <span className="text-lg sm:text-xl font-black text-yellow-400">
                      ₹{Number(bullion.rate).toLocaleString('en-IN')}
                    </span>
                    <span className="text-xs text-slate-400 ml-1 font-medium">/{bullion.unit}</span>
                  </div>
                </div>

                {bullion.note && (
                  <p className="text-[11px] text-slate-400 mt-2 italic bg-slate-950/60 p-2 rounded-xl border border-slate-800/60">
                    💡 {bullion.note}
                  </p>
                )}
              </div>
            ))}
          </div>

          {/* Hallmarking & Purity Guide Note */}
          <div className="p-3.5 rounded-2xl bg-slate-900/70 border border-slate-800 text-xs text-slate-300 flex items-start space-x-3">
            <CheckCircle2 className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="font-bold text-white text-xs">हॉलमार्क एवं शुद्धता गाइड (Bureau of Indian Standards)</h4>
              <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
                24K = 99.9% शुद्ध (गोल्ड बार), 22K = 91.6% (पारंपरिक हॉलमार्क 916 आभूषण), 18K = 75.0% (स्टोन ज्वेलरी)। शेखपुरा के मान्यता प्राप्त ज्वेलर्स से ही खरीदारी करें।
              </p>
            </div>
          </div>
        </div>
      )}

      {/* VIEW 3: DAILY UTILITIES & GAS BOOKING */}
      {activeMainTab === 'utilities' && (
        <div className="space-y-5 animate-in fade-in">
          {/* 1. Gas Agencies Section */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-white flex items-center space-x-2">
                <Fuel className="w-4 h-4 text-amber-400" />
                <span>{language === 'hi' ? 'गैस एजेंसी संपर्क & 1-टैप रीफिल बुकिंग' : 'Gas Agencies & Refill Booking'}</span>
              </h2>
              <span className="text-[11px] text-amber-400 font-medium">इंडेन • एचपी • भारत गैस</span>
            </div>

            {/* Emergency Gas Leakage Banner */}
            <div className="p-3 rounded-2xl bg-rose-950/40 border border-rose-500/40 flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <ShieldAlert className="w-5 h-5 text-rose-400 flex-shrink-0" />
                <div>
                  <h4 className="text-xs font-black text-white">गैस रिसाव आपातकालीन टोल-फ्री (Gas Leakage Helpline)</h4>
                  <p className="text-[11px] text-rose-300">सिलेंडर से गैस महकने या रिसाव पर तुरंत 1906 डायल करें।</p>
                </div>
              </div>
              <a
                href="tel:1906"
                className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-black text-xs shadow-md shadow-rose-600/30 flex-shrink-0"
              >
                Dial 1906
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {gasAgencies.map((gas) => (
                <div
                  key={gas.id}
                  className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 shadow-xl flex flex-col justify-between"
                >
                  <div>
                    <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                      {gas.company}
                    </span>
                    <h3 className="text-sm font-black text-white mt-1.5">{gas.agencyName}</h3>
                    <p className="text-xs text-slate-400 flex items-center space-x-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-rose-400 flex-shrink-0" />
                      <span>{gas.address}</span>
                    </p>

                    <div className="mt-2.5 p-2 rounded-xl bg-slate-950/70 border border-slate-800/80 text-xs space-y-1">
                      <p className="text-slate-300">
                        ऑफिस फोन: <span className="font-bold text-white">{gas.contactPhone}</span>
                      </p>
                      <p className="text-slate-400 text-[11px]">समय: {gas.timing}</p>
                    </div>
                  </div>

                  <div className="mt-3.5 pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
                    <a
                      href={`tel:${gas.contactPhone}`}
                      className="flex-1 flex items-center justify-center space-x-1.5 py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold active:scale-95 transition-all shadow-md shadow-emerald-600/20"
                    >
                      <PhoneCall className="w-3.5 h-3.5" />
                      <span>कॉल करें</span>
                    </a>

                    {gas.whatsappBooking && (
                      <a
                        href={`https://wa.me/91${gas.whatsappBooking}?text=REFILL`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-1.5 py-2 px-3 rounded-xl bg-emerald-950/60 hover:bg-emerald-900 text-emerald-300 border border-emerald-700/40 text-xs font-bold active:scale-95 transition-all"
                        title="WhatsApp Refill"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>REFILL</span>
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 2. Municipal Water Supply Section */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-white flex items-center space-x-2">
                <Droplet className="w-4 h-4 text-sky-400" />
                <span>{language === 'hi' ? 'नगर परिषद जल आपूर्ति & आपातकालीन टैंकर' : 'Municipal Water Supply & Tanker'}</span>
              </h2>
              <span className="text-[11px] text-sky-400 font-medium">शेखपुरा एवं बरबीघा</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {waterSupply.map((w) => (
                <div
                  key={w.id}
                  className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 shadow-xl flex flex-col justify-between"
                >
                  <div>
                    <h3 className="text-sm sm:text-base font-black text-white">{w.authority}</h3>
                    <p className="text-xs text-sky-300 font-medium mt-0.5">{w.title}</p>
                    <p className="text-xs text-slate-400 flex items-center space-x-1 mt-1">
                      <MapPin className="w-3 h-3 text-rose-400 flex-shrink-0" />
                      <span>{w.address}</span>
                    </p>

                    <p className="text-[11px] text-slate-300 mt-2 bg-sky-950/40 p-2.5 rounded-xl border border-sky-900/40 leading-relaxed">
                      💧 {w.serviceNote}
                    </p>
                  </div>

                  <div className="mt-3.5 pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
                    <a
                      href={`tel:${w.phone}`}
                      className="flex-1 flex items-center justify-center space-x-1.5 py-2 px-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold active:scale-95 transition-all shadow-md shadow-sky-600/20"
                    >
                      <PhoneCall className="w-3.5 h-3.5" />
                      <span>कंट्रोल रूम कॉल ({w.phone})</span>
                    </a>

                    {w.altPhone && (
                      <a
                        href={`tel:${w.altPhone}`}
                        className="py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold active:scale-95 transition-all"
                        title="वैकल्पिक नंबर"
                      >
                        {w.altPhone}
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 3. Electricity (SBPDCL) Helpline Section */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-bold text-white flex items-center space-x-2">
                <Zap className="w-4 h-4 text-yellow-400" />
                <span>{language === 'hi' ? 'विद्युत विभाग (SBPDCL) फॉल्ट व फ्यूज कॉल' : 'Electricity (SBPDCL) Complaints'}</span>
              </h2>
              <span className="text-[11px] text-yellow-400 font-medium">टोल फ्री 1912</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2.5">
              {electricity.map((elec) => (
                <div
                  key={elec.id}
                  className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-yellow-500/40 shadow-lg flex flex-col justify-between"
                >
                  <div>
                    <h4 className="text-xs font-black text-white">{elec.title}</h4>
                    {elec.office && <p className="text-[11px] text-slate-400 mt-0.5">{elec.office}</p>}
                    <p className="text-[10px] text-slate-300 mt-1">{elec.note}</p>
                  </div>

                  <a
                    href={`tel:${elec.phone}`}
                    className="mt-3 flex items-center justify-center space-x-1.5 py-2 px-3 rounded-xl bg-yellow-500/20 hover:bg-yellow-500 text-yellow-300 hover:text-slate-950 border border-yellow-500/40 text-xs font-black active:scale-95 transition-all"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>कॉल {elec.phone}</span>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
