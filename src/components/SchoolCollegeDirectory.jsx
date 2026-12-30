import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  GraduationCap, 
  Search, 
  PhoneCall, 
  MessageSquare, 
  MapPin, 
  ExternalLink, 
  Share2, 
  Filter, 
  CheckCircle2, 
  XCircle, 
  Sparkles, 
  Building2, 
  BookOpen, 
  ChevronRight, 
  School, 
  Award, 
  ArrowLeft,
  Calendar,
  Check,
  ShieldCheck,
  Flag
} from 'lucide-react';
import { ReportWrongInfoModal } from './ReportWrongInfoModal';

export const SchoolCollegeDirectory = () => {
  const { 
    schoolsColleges = [], 
    setCurrentTab, 
    language, 
    adminAuth 
  } = useApp();

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTypeFilter, setSelectedTypeFilter] = useState('all'); // all, college, cbse, bihar_board, open_only
  const [reportingSchool, setReportingSchool] = useState(null);

  const q = searchQuery.trim().toLowerCase();

  const filteredItems = schoolsColleges.filter(item => {
    // Type Filter
    if (selectedTypeFilter === 'college') {
      if (item.category !== 'college' && item.type !== 'College') return false;
    } else if (selectedTypeFilter === 'cbse') {
      if (item.category !== 'cbse' && item.type !== 'CBSE') return false;
    } else if (selectedTypeFilter === 'bihar_board') {
      if (item.category !== 'bihar_board' && item.type !== 'Bihar Board') return false;
    } else if (selectedTypeFilter === 'open_only') {
      if (item.admissionStatus !== 'open') return false;
    }

    // Search query
    if (!q) return true;
    return (
      item.name.toLowerCase().includes(q) ||
      (item.hindiName && item.hindiName.toLowerCase().includes(q)) ||
      (item.courses && item.courses.toLowerCase().includes(q)) ||
      (item.address && item.address.toLowerCase().includes(q)) ||
      (item.affiliation && item.affiliation.toLowerCase().includes(q))
    );
  });

  const openCount = schoolsColleges.filter(s => s.admissionStatus === 'open').length;
  const collegesCount = schoolsColleges.filter(s => s.type === 'College' || s.category === 'college').length;
  const cbseCount = schoolsColleges.filter(s => s.type === 'CBSE' || s.category === 'cbse').length;

  const handleShareSchool = (item, e) => {
    if (e) e.stopPropagation();
    const text = `🏫 *${item.hindiName || item.name}*
📍 स्थान: ${item.address}
📚 उपलब्ध कोर्स: ${item.courses}
🎓 बोर्ड / संबंद्धता: ${item.affiliation || item.type}
⚡ नामांकन स्थिति: ${item.admissionStatus === 'open' ? '🟢 Admissions Open (नामांकन चालू)' : '🔴 Admissions Closed'}
📞 ऑफिस संपर्क: ${item.phone}
${item.admissionNote ? `ℹ️ सूचना: ${item.admissionNote}\n` : ''}
📲 शेखपुरा के सभी स्कूल, डिग्री कॉलेज व कोचिंग की सूची देखें:
👉 https://sheikhpura.vercel.app/`;

    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="space-y-4 pb-28 px-3 sm:px-4 pt-2 max-w-4xl mx-auto">
      {/* Top Breadcrumb & Navigation */}
      <div className="flex items-center justify-between text-xs pt-1">
        <button
          onClick={() => setCurrentTab('home')}
          className="flex items-center space-x-1.5 text-slate-400 hover:text-white transition-colors py-1 px-2 rounded-lg bg-slate-900 border border-slate-800"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-sky-400" />
          <span>होम पर वापस जाएं (Back to Home)</span>
        </button>

        {adminAuth.isAuthenticated && (
          <button
            onClick={() => setCurrentTab('admin')}
            className="flex items-center space-x-1 text-amber-300 font-bold bg-amber-500/10 hover:bg-amber-500/20 px-2.5 py-1 rounded-lg border border-amber-500/30"
          >
            <span>एडमिन में प्रबंधित करें ➔</span>
          </button>
        )}
      </div>

      {/* Hero Header Banner */}
      <div className="rounded-3xl bg-gradient-to-br from-indigo-950 via-slate-900 to-sky-950 p-4 sm:p-5 border border-indigo-700/40 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-40 h-40 rounded-full bg-indigo-500/10 blur-3xl pointer-events-none"></div>

        <div className="flex items-center space-x-2 text-indigo-400 text-xs font-bold uppercase tracking-wider mb-1">
          <GraduationCap className="w-4 h-4" />
          <span>Sheikhpura Education Portal • शिक्षा डायरेक्टरी</span>
        </div>

        <h1 className="text-xl sm:text-2xl font-black text-white leading-tight">
          शेखपुरा स्कूल एवं कॉलेज डायरेक्टरी
        </h1>
        <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
          जिले के प्रमुख डिग्री कॉलेज (आर.डी. कॉलेज), जवाहर नवोदय, केंद्रीय विद्यालय, मॉडल हाई स्कूल एवं सीबीएसई मान्यता प्राप्त विद्यालयों की संपूर्ण जानकारी व सीधा संपर्क।
        </p>

        {/* Quick Metrics Bar */}
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 mt-4 pt-3 border-t border-slate-800/80">
          <div className="p-2.5 rounded-2xl bg-slate-950/80 border border-slate-800 text-center">
            <span className="text-base sm:text-lg font-black text-white block">{schoolsColleges.length}</span>
            <span className="text-[10px] text-slate-400 font-bold">कुल संस्थान</span>
          </div>

          <div className="p-2.5 rounded-2xl bg-slate-950/80 border border-slate-800 text-center">
            <span className="text-base sm:text-lg font-black text-indigo-400 block">{collegesCount}</span>
            <span className="text-[10px] text-slate-400 font-bold">डिग्री कॉलेज</span>
          </div>

          <div className="p-2.5 rounded-2xl bg-slate-950/80 border border-slate-800 text-center">
            <span className="text-base sm:text-lg font-black text-sky-400 block">{cbseCount}</span>
            <span className="text-[10px] text-slate-400 font-bold">CBSE स्कूल</span>
          </div>

          <div className="p-2.5 rounded-2xl bg-slate-950/80 border border-emerald-500/30 text-center col-span-3 sm:col-span-1">
            <span className="text-base sm:text-lg font-black text-emerald-400 block">{openCount}</span>
            <span className="text-[10px] text-emerald-300 font-bold">नामांकन चालू (Open)</span>
          </div>
        </div>
      </div>

      {/* Search & Quick Filter Pills */}
      <div className="space-y-2.5">
        <div className="relative">
          <Search className="w-5 h-5 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="खोजें: R.D. College, नवोदय, 12th साइंस, कलेक्ट्रेट, BA..."
            className="w-full pl-11 pr-10 py-3 rounded-2xl bg-slate-900 border border-slate-800 text-white placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 shadow-md transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-xs bg-slate-800 text-slate-300 hover:text-white px-2 py-1 rounded-md"
            >
              Clear
            </button>
          )}
        </div>

        {/* Filter Pills */}
        <div className="flex space-x-1.5 overflow-x-auto pb-1 scrollbar-none text-xs font-bold">
          {[
            { id: 'all', label: `सभी संस्थान (${schoolsColleges.length})` },
            { id: 'open_only', label: `🟢 नामांकन चालू (${openCount})` },
            { id: 'college', label: `🎓 कॉलेज (${collegesCount})` },
            { id: 'cbse', label: `🏫 CBSE स्कूल (${cbseCount})` },
            { id: 'bihar_board', label: '📖 बिहार बोर्ड (BSEB)' },
          ].map(tab => (
            <button
              key={tab.id}
              onClick={() => setSelectedTypeFilter(tab.id)}
              className={`px-3 py-2 rounded-xl whitespace-nowrap transition-all border min-h-[40px] flex items-center space-x-1 active:scale-95 ${
                selectedTypeFilter === tab.id
                  ? 'bg-indigo-600 text-white border-indigo-500 shadow-md shadow-indigo-600/30 font-black'
                  : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Schools & Colleges Cards List */}
      <div className="space-y-3.5">
        {filteredItems.length === 0 ? (
          <div className="text-center py-12 bg-slate-900/60 rounded-3xl border border-slate-800 p-6 space-y-2">
            <School className="w-10 h-10 text-slate-600 mx-auto" />
            <h3 className="text-sm font-bold text-slate-300">कोई स्कूल या कॉलेज नहीं मिला</h3>
            <p className="text-xs text-slate-500 max-w-xs mx-auto">
              कृपया दूसरा नाम या फ़िल्टर चुनें, अथवा सभी संस्थान देखने के लिए फ़िल्टर रीसेट करें।
            </p>
            <button
              onClick={() => { setSelectedTypeFilter('all'); setSearchQuery(''); }}
              className="mt-2 px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold"
            >
              सभी संस्थान देखें
            </button>
          </div>
        ) : (
          filteredItems.map((item) => {
            const cleanPhone = (item.phone || '').replace(/\D/g, '');
            const cleanWhatsApp = (item.whatsapp || item.phone || '').replace(/\D/g, '');
            const isOpen = item.admissionStatus === 'open';

            return (
              <div
                key={item.id}
                className={`p-4 sm:p-5 rounded-3xl bg-slate-900 border transition-all shadow-xl space-y-3 relative overflow-hidden ${
                  item.featured 
                    ? 'border-indigo-500/50 bg-gradient-to-br from-indigo-950/30 via-slate-900 to-slate-900' 
                    : 'border-slate-800 hover:border-slate-700'
                }`}
              >
                {/* Header: Name, Badges & Admission Status */}
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2">
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2 flex-wrap gap-y-1">
                      <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-[10px] font-black uppercase">
                        {item.type}
                      </span>
                      {item.affiliation && (
                        <span className="px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 text-[10px] font-bold">
                          {item.affiliation}
                        </span>
                      )}
                      {item.established && (
                        <span className="text-[10px] text-slate-400 font-mono">
                          Est. {item.established}
                        </span>
                      )}
                    </div>

                    <h2 className="text-base sm:text-lg font-black text-white leading-tight">
                      {item.hindiName || item.name}
                    </h2>
                    {item.hindiName && (
                      <p className="text-xs text-slate-400 font-medium">{item.name}</p>
                    )}
                  </div>

                  {/* Admission Status Badge */}
                  <div className="self-start sm:self-auto shrink-0">
                    {isOpen ? (
                      <div className="flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-black shadow-sm">
                        <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                        <span>Admissions Open (चालू)</span>
                      </div>
                    ) : (
                      <div className="flex items-center space-x-1.5 px-3 py-1 rounded-full bg-slate-800 text-slate-400 border border-slate-700 text-xs font-bold">
                        <span className="w-2 h-2 rounded-full bg-slate-500"></span>
                        <span>Admissions Closed (बंद)</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* Courses Offered */}
                <div className="p-3 rounded-2xl bg-slate-950/80 border border-slate-800/90 text-xs space-y-1">
                  <div className="flex items-center space-x-1.5 text-indigo-400 font-bold">
                    <GraduationCap className="w-4 h-4 flex-shrink-0" />
                    <span>उपलब्ध कक्षाएं / कोर्स (Courses Offered):</span>
                  </div>
                  <p className="text-slate-200 font-medium pl-5 leading-relaxed">
                    {item.courses}
                  </p>
                </div>

                {/* Address & Admission Note */}
                <div className="space-y-1 text-xs">
                  <div className="flex items-start space-x-2 text-slate-300">
                    <MapPin className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
                    <span>{item.address}</span>
                  </div>

                  {item.admissionNote && (
                    <div className="flex items-center space-x-2 text-[11px] text-amber-300/90 font-medium pt-0.5 pl-6">
                      <Sparkles className="w-3.5 h-3.5 text-amber-400 flex-shrink-0" />
                      <span>{item.admissionNote}</span>
                    </div>
                  )}
                </div>

                {/* Facilities Tags */}
                {Array.isArray(item.facilities) && item.facilities.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {item.facilities.map((fac, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 rounded-lg bg-slate-800/60 text-slate-300 text-[10px] font-medium border border-slate-700/50"
                      >
                        ✓ {fac}
                      </span>
                    ))}
                  </div>
                )}

                {/* Action Buttons: Call, WhatsApp, Location, Share */}
                <div className="pt-2.5 border-t border-slate-800/90 flex items-center justify-between flex-wrap gap-2">
                  <div className="flex items-center space-x-2 flex-wrap gap-y-2">
                    {/* Call Button */}
                    <a
                      href={`tel:${item.phone}`}
                      className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs shadow-md shadow-emerald-600/30 active:scale-95 transition-all min-h-[42px]"
                      title="Call School Office"
                    >
                      <PhoneCall className="w-3.5 h-3.5" />
                      <span>कॉल करें ({item.phone})</span>
                    </a>

                    {/* WhatsApp Button */}
                    <a
                      href={`https://wa.me/91${cleanWhatsApp}?text=${encodeURIComponent(`नमस्ते, मुझे ${item.hindiName || item.name} में नामांकन / कोर्स के संबंध में जानकारी प्राप्त करनी है।`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-emerald-700/50 hover:bg-emerald-700 text-emerald-200 border border-emerald-500/30 font-bold text-xs active:scale-95 transition-all min-h-[42px]"
                      title="Chat on WhatsApp"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>WhatsApp</span>
                    </a>

                    {/* Google Map / Location */}
                    {item.mapUrl && (
                      <a
                        href={item.mapUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-300 border border-slate-700 font-bold text-xs active:scale-95 transition-all min-h-[42px]"
                        title="View Location on Google Maps"
                      >
                        <MapPin className="w-3.5 h-3.5 text-sky-400" />
                        <span>मैप / रास्ता</span>
                      </a>
                    )}
                  </div>

                  {/* Share & Report Buttons */}
                  <div className="flex items-center space-x-2">
                    <button
                      type="button"
                      onClick={() => setReportingSchool(item)}
                      className="text-[11px] text-slate-500 hover:text-amber-400 flex items-center space-x-1 py-1 px-2 rounded-lg bg-slate-900 border border-slate-800"
                      title="गलत जानकारी बताएं"
                    >
                      <Flag className="w-3 h-3 text-slate-500" />
                      <span>सुधार?</span>
                    </button>

                    <button
                      type="button"
                      onClick={(e) => handleShareSchool(item, e)}
                      className="flex items-center space-x-1 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 text-xs font-bold active:scale-95 transition-all min-h-[42px]"
                      title="Share School on WhatsApp"
                    >
                      <Share2 className="w-3.5 h-3.5 text-amber-400" />
                      <span>शेयर करें</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Report Wrong Info Modal */}
      {reportingSchool && (
        <ReportWrongInfoModal
          entity={{
            entityType: 'School/College',
            entityId: reportingSchool.id,
            entityTitle: `${reportingSchool.hindiName || reportingSchool.name} (${reportingSchool.type})`
          }}
          onClose={() => setReportingSchool(null)}
        />
      )}
    </div>
  );
};
