import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  GraduationCap, 
  BookOpen, 
  Search, 
  PhoneCall, 
  MessageSquare, 
  ExternalLink, 
  MapPin, 
  Clock, 
  Sparkles, 
  Bus, 
  Train, 
  Printer, 
  FileText, 
  Share2, 
  CheckCircle2, 
  Wifi, 
  Award,
  Compass,
  ArrowRight,
  School
} from 'lucide-react';

export const StudentsCorner = () => {
  const { studentsCorner, language, t, setCurrentTab, appFeatures } = useApp();
  const [activeCategory, setActiveCategory] = useState('all'); // all, coaching, library, cyber, examSpecials, links
  const [searchQuery, setSearchQuery] = useState('');

  const { coaching = [], libraries = [], cyberCafes = [], examSpecials = [], officialLinks = [] } = studentsCorner || {};

  const categories = [
    { id: 'all', label: language === 'hi' ? 'सभी सुविधाएं' : 'All', icon: GraduationCap },
    ...(appFeatures?.schools !== false ? [{ id: 'schools', label: language === 'hi' ? '🏫 स्कूल & कॉलेज' : 'Schools & Colleges', icon: School, isTabSwitch: true }] : []),
    { id: 'coaching', label: language === 'hi' ? 'कोचिंग संस्थान' : 'Coaching', count: coaching.length, icon: BookOpen },
    { id: 'library', label: language === 'hi' ? 'स्टडी लाइब्रेरी' : 'Libraries', count: libraries.length, icon: Compass },
    { id: 'cyber', label: language === 'hi' ? 'साइबर कैफ़े (फॉर्म)' : 'Cyber Cafes', count: cyberCafes.length, icon: Printer },
    { id: 'examSpecials', label: language === 'hi' ? 'परीक्षा स्पेशल बस/ट्रेन' : 'Exam Transport', count: examSpecials.length, icon: Bus },
    { id: 'links', label: language === 'hi' ? 'सरकारी भर्ती लिंक' : 'Official Links', count: officialLinks.length, icon: ExternalLink },
  ];

  const q = searchQuery.trim().toLowerCase();

  const filteredCoaching = coaching.filter(c => 
    !q || c.name.toLowerCase().includes(q) || c.specialty.toLowerCase().includes(q) || c.address.toLowerCase().includes(q)
  );

  const filteredLibraries = libraries.filter(l => 
    !q || l.name.toLowerCase().includes(q) || l.address.toLowerCase().includes(q) || (l.amenities || []).some(a => a.toLowerCase().includes(q))
  );

  const filteredCyber = cyberCafes.filter(cb => 
    !q || cb.name.toLowerCase().includes(q) || cb.services.toLowerCase().includes(q) || cb.address.toLowerCase().includes(q)
  );

  const filteredExamTransport = examSpecials.filter(ex => 
    !q || ex.title.toLowerCase().includes(q) || ex.route.toLowerCase().includes(q) || ex.departure.toLowerCase().includes(q)
  );

  const filteredLinks = officialLinks.filter(lk => 
    !q || lk.name.toLowerCase().includes(q) || lk.sub.toLowerCase().includes(q) || lk.category.toLowerCase().includes(q)
  );

  const handleShareTransport = (item) => {
    const text = `🎓 *शेखपुरा परीक्षा स्पेशल परिवहन सेवा*\n\n` +
      `📌 *${item.title}*\n` +
      `📍 रूट: ${item.route}\n` +
      `⏰ रवानगी: ${item.departure} | पहुँच: ${item.arrival}\n` +
      `💵 किराया: ${item.fare} | दिन: ${item.days}\n` +
      `📞 संपर्क/हेल्पलाइन: ${item.contact}\n` +
      `ℹ️ ${item.note}\n\n` +
      `📲 शेखपुरा कनेक्ट छात्र कॉर्नर पर देखें:\n👉 https://sheikhpura.vercel.app/`;
    
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleShareCoaching = (c) => {
    const text = `🎓 *शेखपुरा कोचिंग व मार्गदर्शन*\n\n` +
      `🏫 *${c.name}*\n` +
      `📚 कोर्स/तैयारी: ${c.specialty}\n` +
      `👨‍🏫 निर्देशक: ${c.mentor}\n` +
      `📍 पता: ${c.address}\n` +
      `📞 फोन: ${c.phone}\n\n` +
      `📲 शेखपुरा कनेक्ट ऐप पर देखें:\n👉 https://sheikhpura.vercel.app/`;
    
    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="space-y-4 pb-28 px-4 pt-2 max-w-4xl mx-auto">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-br from-indigo-950 via-slate-900 to-sky-950 p-4 sm:p-5 border border-indigo-800/40 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-6 -mr-6 w-36 h-36 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none"></div>

        <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
          <GraduationCap className="w-4 h-4 text-indigo-400" />
          <span>Student & Exam Portal • छात्र एवं प्रतियोगी परीक्षा मंच</span>
        </div>

        <h1 className="text-xl sm:text-2xl font-black text-white">
          {t('studentsCornerTitle')}
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
          {t('studentsCornerSub')}
        </p>

        {/* Quick Search */}
        <div className="mt-3.5 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={language === 'hi' ? "कोचिंग, लाइब्रेरी, साइबर कैफ़े या परीक्षा खोजें..." : "Search coaching, library, cyber cafe or exam..."}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950/90 border border-slate-700 text-white placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:border-indigo-500 shadow-inner"
          />
        </div>
      </div>

      {/* Category Filter Chips */}
      <div className="flex space-x-2 overflow-x-auto pb-1 scrollbar-none">
        {categories.map((cat) => {
          const Icon = cat.icon;
          return (
            <button
              key={cat.id}
              onClick={() => {
                if (cat.isTabSwitch) {
                  setCurrentTab('schools');
                } else {
                  setActiveCategory(cat.id);
                }
              }}
              className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-indigo-600 to-sky-600 text-white border-indigo-500 shadow-md shadow-indigo-600/30'
                  : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{cat.label}</span>
              {cat.count !== undefined && (
                <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-slate-800 text-slate-300">
                  {cat.count}
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* School & College Directory Quick Link Banner */}
      {appFeatures?.schools !== false && (
        <div className="p-3.5 rounded-2xl bg-gradient-to-r from-blue-950/60 via-slate-900 to-indigo-950/60 border border-blue-500/40 shadow-lg flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center space-x-3">
            <span className="p-2 rounded-xl bg-blue-500/20 text-blue-400 border border-blue-500/30">
              <School className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-xs sm:text-sm font-bold text-white">
                {language === 'hi' ? 'शेखपुरा स्कूल एवं कॉलेज डायरेक्टरी' : 'Sheikhpura Schools & Colleges Directory'}
              </h3>
              <p className="text-[11px] text-blue-300">
                {language === 'hi' ? 'आर.डी. कॉलेज, जेएनवी, केंद्रीय विद्यालय, महिला कॉलेज एवं हाई स्कूल' : 'R.D. College, JNV, KV, Mahila College & local high schools'}
              </p>
            </div>
          </div>
          <button
            onClick={() => setCurrentTab('schools')}
            className="px-3 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-md active:scale-95 transition-all flex items-center space-x-1"
          >
            <span>{language === 'hi' ? 'संस्थान सूची खोलें' : 'Open Directory'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* 1. Exam Day Special Morning Buses & Trains Section */}
      {(activeCategory === 'all' || activeCategory === 'examSpecials') && filteredExamTransport.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-white flex items-center space-x-2">
              <Bus className="w-4 h-4 text-amber-400" />
              <span>{language === 'hi' ? '⚡ परीक्षा स्पेशल बस & सुबह की ट्रेनें' : '⚡ Exam Day Morning Special Transport'}</span>
            </h2>
            <span className="text-[11px] text-amber-400 font-medium">पटना / बिहारशरीफ सेंटर</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredExamTransport.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-2xl bg-gradient-to-br from-slate-900 via-indigo-950/30 to-slate-900 border border-indigo-500/30 shadow-xl flex flex-col justify-between relative overflow-hidden"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px] font-black uppercase flex items-center space-x-1">
                      {item.type === 'train' ? <Train className="w-3 h-3" /> : <Bus className="w-3 h-3" />}
                      <span>{item.type === 'train' ? 'ट्रेन सेवा' : 'एक्सप्रेस बस'}</span>
                    </span>
                    <span className="text-xs font-black text-emerald-400 font-mono">
                      {item.fare}
                    </span>
                  </div>

                  <h3 className="text-sm sm:text-base font-black text-white leading-snug">
                    {item.title}
                  </h3>

                  <div className="mt-2.5 p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80 space-y-1 text-xs">
                    <div className="flex items-center justify-between text-slate-300">
                      <span className="text-slate-400">रूट:</span>
                      <span className="font-semibold text-right">{item.route}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">प्रस्थान:</span>
                      <span className="font-bold text-amber-400">{item.departure}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-slate-400">पहुँच:</span>
                      <span className="font-bold text-emerald-400">{item.arrival}</span>
                    </div>
                    <div className="flex items-center justify-between text-[11px] text-slate-400">
                      <span>संचालन:</span>
                      <span className="text-indigo-300">{item.days}</span>
                    </div>
                  </div>

                  <p className="text-[11px] text-slate-300 mt-2 leading-relaxed bg-indigo-950/40 p-2 rounded-lg border border-indigo-900/40">
                    💡 {item.note}
                  </p>
                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex items-center justify-between gap-2">
                  <a
                    href={`tel:${item.contact.split(' ')[0]}`}
                    className="flex-1 flex items-center justify-center space-x-1.5 py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md shadow-emerald-600/30 active:scale-95 transition-all"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>कॉल ऑपरेटर</span>
                  </a>

                  <button
                    onClick={() => handleShareTransport(item)}
                    className="flex items-center space-x-1.5 py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-300 border border-slate-700 text-xs font-bold active:scale-95 transition-all"
                    title="WhatsApp शेयर"
                  >
                    <Share2 className="w-3.5 h-3.5 text-emerald-400" />
                    <span>WhatsApp</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 2. Official Govt Job Portals & Quick Links Section */}
      {(activeCategory === 'all' || activeCategory === 'links') && filteredLinks.length > 0 && (
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-white flex items-center space-x-2">
              <FileText className="w-4 h-4 text-sky-400" />
              <span>{language === 'hi' ? 'सरकारी भर्ती, एडमिट कार्ड व परिणाम पोर्टल' : 'Govt Jobs, Admit Card & Result Links'}</span>
            </h2>
            <span className="text-[11px] text-sky-400 font-medium">आधिकारिक लिंक</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {filteredLinks.map((link) => (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-sky-500/50 hover:bg-slate-800/80 transition-all flex items-start justify-between group shadow-md"
              >
                <div>
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded bg-sky-500/15 text-sky-300 border border-sky-500/20">
                    {link.category}
                  </span>
                  <h4 className="text-xs sm:text-sm font-black text-white mt-1.5 group-hover:text-sky-300 transition-colors">
                    {link.name}
                  </h4>
                  <p className="text-[11px] text-slate-400 mt-0.5 leading-snug">
                    {link.sub}
                  </p>
                </div>
                <div className="p-1.5 rounded-lg bg-slate-800 text-slate-400 group-hover:bg-sky-600 group-hover:text-white transition-all flex-shrink-0 ml-2">
                  <ExternalLink className="w-3.5 h-3.5" />
                </div>
              </a>
            ))}
          </div>
        </div>
      )}

      {/* 3. Self-Study Libraries Section */}
      {(activeCategory === 'all' || activeCategory === 'library') && filteredLibraries.length > 0 && (
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-white flex items-center space-x-2">
              <Compass className="w-4 h-4 text-emerald-400" />
              <span>{language === 'hi' ? 'सेल्फ-स्टडी लाइब्रेरी (Self-Study Libraries)' : 'Self-Study Libraries'}</span>
            </h2>
            <span className="text-[11px] text-emerald-400 font-medium">24x7 शांत अध्ययन कक्ष</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredLibraries.map((lib) => (
              <div
                key={lib.id}
                className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 shadow-lg flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="text-sm sm:text-base font-black text-white">{lib.name}</h3>
                      <p className="text-xs text-slate-400 flex items-center space-x-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-rose-400 flex-shrink-0" />
                        <span>{lib.address}</span>
                      </p>
                    </div>
                    <span className="text-xs font-black text-emerald-400 px-2 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/30 whitespace-nowrap">
                      {lib.fee}
                    </span>
                  </div>

                  <div className="mt-2 text-xs text-amber-300 flex items-center space-x-1.5">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    <span>{lib.timing}</span>
                  </div>

                  {/* Amenities */}
                  <div className="mt-2.5 flex flex-wrap gap-1.5">
                    {(lib.amenities || []).map((amenity, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-semibold px-2 py-0.5 rounded-lg bg-slate-800 text-slate-300 border border-slate-700/60"
                      >
                        ✓ {amenity}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-3.5 pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
                  <a
                    href={`tel:${lib.phone}`}
                    className="flex-1 flex items-center justify-center space-x-1.5 py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold active:scale-95 transition-all shadow-md shadow-emerald-600/20"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>कॉल करें ({lib.phone})</span>
                  </a>

                  {lib.whatsapp && (
                    <a
                      href={`https://wa.me/91${lib.whatsapp}?text=${encodeURIComponent(`नमस्ते, मुझे ${lib.name} में लाइब्रेरी सीट/स्लॉट की जानकारी चाहिए।`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl bg-emerald-950/60 hover:bg-emerald-900 text-emerald-400 border border-emerald-700/40 active:scale-95 transition-all"
                      title="WhatsApp चैट"
                    >
                      <MessageSquare className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 4. Local Coaching Institutes Section */}
      {(activeCategory === 'all' || activeCategory === 'coaching') && filteredCoaching.length > 0 && (
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-white flex items-center space-x-2">
              <BookOpen className="w-4 h-4 text-indigo-400" />
              <span>{language === 'hi' ? 'स्थानीय कोचिंग संस्थान (Coaching Institutes)' : 'Local Coaching Institutes'}</span>
            </h2>
            <span className="text-[11px] text-indigo-400 font-medium">BSSC / SSC / बोर्ड स्पेशल</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredCoaching.map((c) => (
              <div
                key={c.id}
                className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 shadow-lg flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-sm sm:text-base font-black text-white">{c.name}</h3>
                  <p className="text-xs text-indigo-300 font-medium mt-0.5">{c.specialty}</p>

                  <div className="mt-2 text-xs space-y-1 text-slate-300">
                    <p className="flex items-center space-x-1 text-slate-400">
                      <MapPin className="w-3 h-3 text-rose-400 flex-shrink-0" />
                      <span>{c.address}</span>
                    </p>
                    <p className="flex items-center space-x-1 text-slate-400">
                      <Clock className="w-3 h-3 text-amber-400 flex-shrink-0" />
                      <span>{c.batchTimings}</span>
                    </p>
                    <p className="text-[11px] text-slate-400">
                      मार्गदर्शक: <span className="font-semibold text-slate-200">{c.mentor}</span>
                    </p>
                  </div>

                  {c.features && (
                    <div className="mt-2 flex flex-wrap gap-1">
                      {c.features.map((f, i) => (
                        <span key={i} className="text-[10px] px-2 py-0.5 rounded bg-indigo-950/60 text-indigo-300 border border-indigo-900/40">
                          {f}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-3.5 pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
                  <a
                    href={`tel:${c.phone}`}
                    className="flex-1 flex items-center justify-center space-x-1.5 py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold active:scale-95 transition-all shadow-md shadow-emerald-600/20"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>कॉल करें</span>
                  </a>

                  {c.whatsapp && (
                    <a
                      href={`https://wa.me/91${c.whatsapp}?text=${encodeURIComponent(`नमस्ते, मुझे ${c.name} के नए बैच एवं एडमिशन की जानकारी चाहिए।`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 rounded-xl bg-emerald-950/60 hover:bg-emerald-900 text-emerald-400 border border-emerald-700/40 active:scale-95 transition-all"
                      title="WhatsApp चैट"
                    >
                      <MessageSquare className="w-4 h-4" />
                    </a>
                  )}

                  <button
                    onClick={() => handleShareCoaching(c)}
                    className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 active:scale-95 transition-all"
                    title="WhatsApp शेयर"
                  >
                    <Share2 className="w-4 h-4 text-emerald-400" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 5. Cyber Cafes for Form Filling & Printouts */}
      {(activeCategory === 'all' || activeCategory === 'cyber') && filteredCyber.length > 0 && (
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-white flex items-center space-x-2">
              <Printer className="w-4 h-4 text-amber-400" />
              <span>{language === 'hi' ? 'साइबर कैफ़े (ऑनलाइन फॉर्म एवं प्रिंटआउट)' : 'Cyber Cafes (Form Filling & Print)'}</span>
            </h2>
            <span className="text-[11px] text-amber-400 font-medium">WhatsApp प्रिंट उपलब्ध</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredCyber.map((cb) => (
              <div
                key={cb.id}
                className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 hover:border-slate-700 shadow-lg flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-sm sm:text-base font-black text-white">{cb.name}</h3>
                  <p className="text-xs text-slate-400 flex items-center space-x-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-rose-400 flex-shrink-0" />
                    <span>{cb.address}</span>
                  </p>

                  <div className="mt-2 p-2.5 rounded-xl bg-slate-950/70 border border-slate-800/80 text-xs text-slate-300 space-y-1">
                    <p className="font-semibold text-sky-300">सेवाएं: {cb.services}</p>
                    <p className="text-[11px] text-slate-400">समय: {cb.timing}</p>
                    {cb.note && <p className="text-[11px] text-emerald-400 font-medium">💡 {cb.note}</p>}
                  </div>
                </div>

                <div className="mt-3.5 pt-3 border-t border-slate-800 flex items-center justify-between gap-2">
                  <a
                    href={`tel:${cb.phone}`}
                    className="flex-1 flex items-center justify-center space-x-1.5 py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold active:scale-95 transition-all shadow-md shadow-emerald-600/20"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>कॉल करें</span>
                  </a>

                  {cb.whatsapp && (
                    <a
                      href={`https://wa.me/91${cb.whatsapp}?text=${encodeURIComponent(`नमस्ते, मुझे प्रिंटआउट निकलवाना है / ऑनलाइन फॉर्म भरवाना है।`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1.5 py-2 px-3 rounded-xl bg-emerald-950/60 hover:bg-emerald-900 text-emerald-300 border border-emerald-700/40 text-xs font-bold active:scale-95 transition-all"
                      title="WhatsApp पर PDF भेजें"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>PDF भेजें</span>
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
