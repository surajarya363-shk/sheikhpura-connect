import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { BloodDonorModal } from './BloodDonorModal';
import { SchoolCollegeDirectory } from './SchoolCollegeDirectory';
import { ReportWrongInfoModal } from './ReportWrongInfoModal';
import { isOpenNow } from '../utils/istDate';
import { 
  BookOpen, 
  Search, 
  PhoneCall, 
  MessageSquare, 
  HeartPulse, 
  Pill, 
  Droplet, 
  Wrench, 
  Store, 
  MapPin, 
  Clock, 
  Star, 
  CheckCircle, 
  Plus, 
  Filter, 
  ShieldCheck, 
  Share2, 
  Sparkles, 
  School,
  Flag
} from 'lucide-react';

export const LocalDirectory = () => {
  const { directory, bloodDonors, language, t, appFeatures } = useApp();
  const [activeCategory, setActiveCategory] = useState('all'); // all, schools, doctors, medical, blood, services, shops
  const [searchFilter, setSearchFilter] = useState('');
  const [selectedBloodGroup, setSelectedBloodGroup] = useState('ALL');
  const [isDonorModalOpen, setIsDonorModalOpen] = useState(false);
  const [reportingEntity, setReportingEntity] = useState(null);

  const categories = [
    { id: 'all', hi: 'सभी सेवाएं (All)', en: 'All Services', icon: BookOpen },
    ...(appFeatures?.schools !== false ? [{ id: 'schools', hi: 'स्कूल & कॉलेज (Schools)', en: 'Schools & Colleges', icon: School }] : []),
    { id: 'doctors', hi: 'डॉक्टर्स (Doctors)', en: 'Doctors & Clinics', icon: HeartPulse },
    { id: 'medical', hi: '24x7 मेडिकल (Medical)', en: '24x7 Medical', icon: Pill },
    { id: 'blood', hi: 'रक्तदाता (Blood)', en: 'Blood Donors', icon: Droplet },
    { id: 'services', hi: 'प्लंबर / बिजली (Services)', en: 'Technicians', icon: Wrench },
    { id: 'shops', hi: 'दुकानें (Shops)', en: 'Local Shops', icon: Store },
  ];

  const handleShareDirectoryItem = (item, e) => {
    if (e) e.stopPropagation();
    const text = `🏥 *${item.name}* (${item.specialty || item.category})
📍 पता: ${item.address || 'शेखपुरा, बिहार'}
📞 संपर्क / कॉल: ${item.phone}
${item.timing ? `⏰ समय: ${item.timing}\n` : ''}${item.fee ? `💰 परामर्श शुल्क: ${item.fee}\n` : ''}
📲 शेखपुरा की सभी सेवाएं, डॉक्टर व इमरजेंसी नंबर एक जगह देखने के लिए ऐप खोलें:
https://sheikhpura.vercel.app/`;

    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleShareDonor = (donor, e) => {
    if (e) e.stopPropagation();
    const text = `🩸 *आपातकालीन रक्तदाता (Blood Donor) - शेखपुरा*
👤 नाम: ${donor.name}
💉 ब्लड ग्रुप: *${donor.bloodGroup}*
📍 इलाका: ${donor.area}
📞 संपर्क नंबर: ${donor.phone}
⚡ स्थिति: ${donor.availability || 'उपलब्ध'}

📲 आपातकाल में रक्तदाता खोजने के लिए शेख़पुरा कनेक्ट ऐप खोलें:
https://sheikhpura.vercel.app/`;

    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
  };

  const bloodGroups = ['ALL', 'A+', 'B+', 'O+', 'AB+', 'A-', 'B-', 'O-', 'AB-'];

  // Priority order when 'all' is selected: Doctors & Medical first, then services and shops
  const categoryPriority = {
    doctors: 1,
    medical: 2,
    services: 3,
    shops: 4
  };

  // Filter Directory Items
  const filteredDirectory = directory.filter(item => {
    const matchesCat = activeCategory === 'all' || item.category === activeCategory;
    const q = searchFilter.trim().toLowerCase();
    const matchesSearch = !q ||
      item.name.toLowerCase().includes(q) ||
      (item.specialty && item.specialty.toLowerCase().includes(q)) ||
      (item.address && item.address.toLowerCase().includes(q));

    return matchesCat && matchesSearch;
  }).sort((a, b) => {
    if (a.featured && !b.featured) return -1;
    if (!a.featured && b.featured) return 1;

    // Secondary priority: Doctors & Medical first when 'all'
    if (activeCategory === 'all') {
      const pA = categoryPriority[a.category] || 99;
      const pB = categoryPriority[b.category] || 99;
      if (pA !== pB) return pA - pB;
    }

    return 0;
  });

  // Filter Blood Donors
  const filteredDonors = bloodDonors.filter(donor => {
    const matchesGroup = selectedBloodGroup === 'ALL' || donor.bloodGroup === selectedBloodGroup;
    const q = searchFilter.trim().toLowerCase();
    const matchesSearch = !q ||
      donor.name.toLowerCase().includes(q) ||
      donor.bloodGroup.toLowerCase().includes(q) ||
      donor.area.toLowerCase().includes(q);

    return matchesGroup && matchesSearch;
  });

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'doctors': return <HeartPulse className="w-5 h-5 text-rose-400" />;
      case 'medical': return <Pill className="w-5 h-5 text-sky-400" />;
      case 'services': return <Wrench className="w-5 h-5 text-amber-400" />;
      default: return <Store className="w-5 h-5 text-emerald-400" />;
    }
  };

  return (
    <div className="space-y-4 pb-24 px-3 sm:px-4 pt-2 max-w-4xl mx-auto">
      {/* Directory Banner */}
      <div className="rounded-3xl bg-gradient-to-br from-emerald-950 via-slate-900 to-sky-950 p-4 border border-emerald-800/40 shadow-xl">
        <div className="flex items-center space-x-2 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-1">
          <BookOpen className="w-4 h-4" />
          <span>Sheikhpura City Directory & Utilities</span>
        </div>
        <h1 className="text-xl font-black text-white">
          {t('directoryTitle')}
        </h1>
        <p className="text-xs text-slate-300 mt-0.5">
          {t('directorySub')}
        </p>

        {/* Search input */}
        <div className="mt-3 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
            placeholder={t('searchPlaceholderDir')}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-700 text-white placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:border-emerald-500 shadow-inner"
          />
        </div>
      </div>

      {/* Categories Quick-Tap Filter Chips */}
      <div className="space-y-1.5">
        <p className="text-xs font-bold text-slate-400 flex items-center space-x-1.5">
          <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
          <span>{language === 'hi' ? 'श्रेणी चुनें (Quick Tap):' : 'Select Category:'}</span>
        </p>
        <div className="flex space-x-2 overflow-x-auto pb-1 scrollbar-none">
          {categories.map((cat) => {
            const Icon = cat.icon;
            const isActive = activeCategory === cat.id;

            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`flex items-center space-x-1.5 px-3.5 py-2.5 rounded-2xl text-xs font-black whitespace-nowrap transition-all border active:scale-95 ${
                  isActive
                    ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white border-emerald-400 shadow-md shadow-emerald-600/30 scale-105'
                    : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-emerald-400'}`} />
                <span>{language === 'hi' ? cat.hi : cat.en}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* SCHOOLS & COLLEGES SECTION (When schools category is selected) */}
      {activeCategory === 'schools' && (
        <div className="pt-1">
          <SchoolCollegeDirectory />
        </div>
      )}

      {/* DIRECTORY LISTINGS (Doctors, Medical, Services, Shops) - SHOWN FIRST IN 'ALL' */}
      {activeCategory !== 'blood' && activeCategory !== 'schools' && (
        <div className="space-y-3 pt-1">
          <div className="flex items-center justify-between">
            <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              {activeCategory === 'doctors'
                ? 'डॉक्टर्स एवं क्लिनिक (Doctors Sheikhpura)'
                : activeCategory === 'medical'
                ? '24x7 मेडिकल एवं दवा दुकानें'
                : `Directory Listings (${filteredDirectory.length} Results)`}
            </h2>
          </div>

          <div className="space-y-3">
            {filteredDirectory.length === 0 ? (
              <div className="text-center py-10 bg-slate-900/60 rounded-2xl border border-slate-800 p-6">
                <Store className="w-10 h-10 text-slate-600 mx-auto mb-2" />
                <h3 className="text-sm font-bold text-white">कोई सेवा नहीं मिली</h3>
                <p className="text-xs text-slate-400 mt-1">कृपया दूसरा कीवर्ड खोजें।</p>
              </div>
            ) : (
              filteredDirectory.map((item) => {
                const openStatus = isOpenNow(item.timing);

                return (
                  <div
                    key={item.id}
                    className={`p-4 rounded-2xl shadow-md transition-all relative ${
                      item.featured 
                        ? 'bg-gradient-to-br from-amber-950/30 via-slate-900 to-slate-900 border-2 border-amber-500/60 shadow-amber-500/10' 
                        : 'bg-slate-900/90 border border-slate-800/90 hover:border-slate-700'
                    }`}
                  >
                    {item.featured && (
                      <div className="absolute -top-2.5 right-4 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-950 text-[10px] font-black uppercase tracking-wider shadow flex items-center space-x-1">
                        <Star className="w-3 h-3 fill-slate-950" />
                        <span>Featured • प्रमुख</span>
                      </div>
                    )}

                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-3">
                        <div className={`p-2.5 rounded-2xl border flex-shrink-0 mt-0.5 ${
                          item.featured ? 'bg-amber-500/20 border-amber-500/40' : 'bg-slate-950 border-slate-800'
                        }`}>
                          {getCategoryIcon(item.category)}
                        </div>
                        <div>
                          <div className="flex items-center space-x-1.5 flex-wrap">
                            <h3 className="text-sm sm:text-base font-bold text-white">{item.name}</h3>
                            {item.verified === true && (
                              <CheckCircle className="w-4 h-4 text-sky-400" title="Verified (प्रमाणित)" />
                            )}
                            {openStatus === true && (
                              <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-bold">
                                🟢 खुला है (Open)
                              </span>
                            )}
                            {openStatus === false && (
                              <span className="px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/40 text-[10px] font-bold">
                                🔴 बंद है (Closed)
                              </span>
                            )}
                          </div>
                          <p className="text-xs font-medium text-slate-300 mt-0.5">{item.specialty}</p>
                          <p className="text-xs text-slate-400 flex items-center space-x-1 mt-1">
                            <MapPin className="w-3 h-3 text-slate-400 flex-shrink-0" />
                            <span>{item.address}</span>
                          </p>
                        </div>
                      </div>

                      {item.rating && (
                        <div className="flex items-center space-x-1 px-2 py-0.5 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-bold shrink-0">
                          <Star className="w-3.5 h-3.5 fill-amber-400" />
                          <span>{item.rating}</span>
                        </div>
                      )}
                    </div>

                    {/* Timing & Highlights */}
                    <div className="mt-3 flex items-center justify-between text-xs text-slate-400 border-t border-slate-800/70 pt-2 flex-wrap gap-1">
                      {item.timing && (
                        <span className="flex items-center space-x-1">
                          <Clock className="w-3 h-3 text-slate-400" />
                          <span>{item.timing}</span>
                        </span>
                      )}
                      {item.fee && (
                        <span className="font-semibold text-emerald-400">परामर्श शुल्क: {item.fee}</span>
                      )}
                      {item.homeDelivery && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-sky-500/20 text-sky-300">
                          Home Delivery
                        </span>
                      )}

                      <button
                        onClick={() => setReportingEntity({
                          entityType: item.category === 'doctors' ? 'Doctor' : 'Directory',
                          entityId: item.id,
                          entityTitle: `${item.name} (${item.specialty || item.category})`
                        })}
                        className="text-[11px] text-slate-500 hover:text-amber-400 flex items-center space-x-1 ml-auto"
                        title="गलत जानकारी सुधारें"
                      >
                        <Flag className="w-3 h-3 text-slate-500" />
                        <span>सुधार सुझाव</span>
                      </button>
                    </div>

                    {/* Compact Actions: Call prominent, WhatsApp & icon-only Share on 1 row */}
                    <div className="mt-3 pt-2.5 border-t border-slate-800/80 space-y-2">
                      <a
                        href={`tel:${item.phone}`}
                        className="w-full flex items-center justify-center space-x-2 py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-black transition-all shadow-md active:scale-95"
                      >
                        <PhoneCall className="w-3.5 h-3.5 shrink-0" />
                        <span>{t('callNow')} • {item.phone}</span>
                      </a>

                      <div className="flex items-center space-x-2">
                        <a
                          href={`https://wa.me/91${item.whatsapp || item.phone}?text=${encodeURIComponent(`नमस्ते ${item.name}, मैंने आपकी जानकारी शेखपुरा कनेक्ट पोर्टल पर देखी। मुझे सहायता चाहिए।`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex-1 flex items-center justify-center space-x-1.5 py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-300 hover:text-white text-xs font-bold border border-slate-700 transition-all active:scale-95"
                          title="Chat on WhatsApp"
                        >
                          <MessageSquare className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                          <span>WhatsApp</span>
                        </a>

                        <button
                          onClick={(e) => handleShareDirectoryItem(item, e)}
                          className="p-2 sm:px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 hover:text-white border border-slate-700 transition-all active:scale-95 shrink-0 flex items-center justify-center"
                          title="Share on WhatsApp"
                          aria-label="Share"
                        >
                          <Share2 className="w-4 h-4 text-amber-400" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* BLOOD DONORS SECTION (Shown below Directory Listings when 'all' is selected, or only section when 'blood' is selected) */}
      {activeCategory !== 'schools' && (activeCategory === 'blood' || (activeCategory === 'all' && !searchFilter)) && (
        <div className="space-y-3 pt-3 border-t border-slate-800/80">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2 text-rose-400">
              <Droplet className="w-5 h-5 fill-rose-500" />
              <h2 className="text-sm font-black text-white">
                आपातकालीन रक्तदाता (Blood Donors Sheikhpura)
              </h2>
            </div>

            <button
              onClick={() => setIsDonorModalOpen(true)}
              className="flex items-center space-x-1 px-2.5 py-1.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold shadow-md shadow-red-600/30 active:scale-95"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>रक्तदाता बनें</span>
            </button>
          </div>

          {/* Blood Group Filter Badges: Wrap cleanly so AB- is never cut off */}
          <div className="flex flex-wrap gap-1.5 pb-1">
            {bloodGroups.map((bg) => (
              <button
                key={bg}
                onClick={() => setSelectedBloodGroup(bg)}
                className={`px-3 py-1 rounded-lg text-xs font-black transition-all border ${
                  selectedBloodGroup === bg
                    ? 'bg-red-600 text-white border-red-500 shadow-md'
                    : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
                }`}
              >
                {bg}
              </button>
            ))}
          </div>

          {/* Donors Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {filteredDonors.map((donor) => (
              <div
                key={donor.id}
                className="p-3.5 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-950 border border-slate-800/90 hover:border-red-500/30 shadow-md transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-black text-white">{donor.name}</span>
                        {donor.verified === true && (
                          <ShieldCheck className="w-4 h-4 text-emerald-400" title="Verified Citizen" />
                        )}
                      </div>
                      <p className="text-xs text-slate-400 flex items-center space-x-1 mt-0.5">
                        <MapPin className="w-3 h-3 text-slate-400" />
                        <span>{donor.area}</span>
                      </p>
                    </div>

                    {/* Blood Group Badge */}
                    <div className="w-10 h-10 rounded-2xl bg-red-600/20 border border-red-500/40 flex items-center justify-center text-red-400 font-black text-sm shadow-sm">
                      {donor.bloodGroup}
                    </div>
                  </div>

                  <div className="mt-2 text-[11px] text-slate-400 space-y-0.5">
                    <p>पिछला रक्तदान: <span className="text-slate-300 font-medium">{donor.lastDonated}</span></p>
                    <p className="text-emerald-400 font-medium">स्थिति: {donor.availability}</p>
                  </div>
                </div>

                {/* Direct Calling, WhatsApp & Share action */}
                <div className="mt-3 pt-2 border-t border-slate-800/80 space-y-2">
                  <a
                    href={`tel:${donor.phone}`}
                    className="w-full flex items-center justify-center space-x-1.5 py-2 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-black transition-all shadow-md active:scale-95"
                  >
                    <PhoneCall className="w-3.5 h-3.5 shrink-0" />
                    <span>{t('callNow')} • {donor.phone}</span>
                  </a>

                  <div className="flex items-center space-x-2">
                    <a
                      href={`https://wa.me/91${donor.phone}?text=${encodeURIComponent(`नमस्ते ${donor.name} जी, मुझे शेखपुरा में ${donor.bloodGroup} ब्लड की आपातकालीन आवश्यकता है। क्या आप रक्तदान कर सकते हैं?`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center space-x-1.5 py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-300 hover:text-white text-xs font-bold border border-slate-700 transition-all active:scale-95"
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                      <span>WhatsApp</span>
                    </a>

                    <button
                      onClick={(e) => handleShareDonor(donor, e)}
                      className="p-2 sm:px-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 hover:text-white border border-slate-700 active:scale-95 transition-all shrink-0 flex items-center justify-center"
                      title="Share donor contact on WhatsApp"
                      aria-label="Share"
                    >
                      <Share2 className="w-4 h-4 text-amber-400" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Blood Donor Registration Modal */}
      <BloodDonorModal
        isOpen={isDonorModalOpen}
        onClose={() => setIsDonorModalOpen(false)}
      />

      {/* Report Wrong Info Modal */}
      {reportingEntity && (
        <ReportWrongInfoModal
          entity={reportingEntity}
          onClose={() => setReportingEntity(null)}
        />
      )}
    </div>
  );
};
