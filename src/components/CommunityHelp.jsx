import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PostHelpAlertModal } from './PostHelpAlertModal';
import { formatTimeAgo } from '../utils/timeAgo';
import { 
  AlertTriangle, 
  Search, 
  Plus, 
  PhoneCall, 
  Share2, 
  MapPin, 
  Calendar, 
  User, 
  Tag, 
  Sparkles, 
  ShieldAlert, 
  CheckCircle2, 
  HelpCircle,
  Clock,
  HeartPulse
} from 'lucide-react';

export const CommunityHelp = () => {
  const { communityHelp, language, t } = useApp();
  const [activeCategory, setActiveCategory] = useState('all'); // all, lost, found, urgent_blood, help
  const [searchQuery, setSearchQuery] = useState('');
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);

  // Only show approved items on the public community board
  const approvedAlerts = (communityHelp || []).filter(item => item.status === 'approved');

  const categories = [
    { id: 'all', label: language === 'hi' ? 'सभी अलर्ट' : 'All Alerts' },
    { id: 'lost', label: language === 'hi' ? '🔴 खोया (Lost)' : 'Lost Items' },
    { id: 'found', label: language === 'hi' ? '🟢 पाया (Found)' : 'Found Items' },
    { id: 'urgent_blood', label: language === 'hi' ? '🩸 रक्त आवश्यकता' : 'Urgent Blood' },
    { id: 'help', label: language === 'hi' ? '🤝 नागरिक मदद' : 'Community Help' },
  ];

  const q = searchQuery.trim().toLowerCase();

  const filteredAlerts = approvedAlerts.filter(item => {
    const matchesCat = activeCategory === 'all' || item.category === activeCategory;
    const matchesSearch = !q ||
      item.title.toLowerCase().includes(q) ||
      item.description.toLowerCase().includes(q) ||
      item.location.toLowerCase().includes(q) ||
      item.contactName.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  const getCategoryBadge = (cat) => {
    switch (cat) {
      case 'lost':
        return <span className="px-2.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 text-[10px] font-black uppercase">खोया (Lost)</span>;
      case 'found':
        return <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-black uppercase">पाया (Found)</span>;
      case 'urgent_blood':
        return <span className="px-2.5 py-0.5 rounded-full bg-red-600/30 text-red-300 border border-red-500/40 text-[10px] font-black uppercase flex items-center space-x-1 animate-pulse">
          <HeartPulse className="w-3 h-3 text-red-400" />
          <span>आपातकालीन रक्त</span>
        </span>;
      default:
        return <span className="px-2.5 py-0.5 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/30 text-[10px] font-black uppercase">नागरिक मदद (Help)</span>;
    }
  };

  const handleShare = (item) => {
    const timeStr = formatTimeAgo(item.publishedAt || item.date, 'hi');
    const text = `📢 *शेखपुरा कम्युनिटी अलर्ट (Khoya-Paya & Help)* (⏱️ ${timeStr})\n\n` +
      `🚨 *${item.title}*\n` +
      `📍 स्थान: ${item.location}\n` +
      `📅 तारीख: ${item.date} (${timeStr})\n` +
      `📞 संपर्क: ${item.contactName} (${item.contactPhone})\n\n` +
      `📝 विवरण:\n${item.description}\n\n` +
      (item.reward ? `🎁 इनाम/पुरस्कार: *${item.reward}*\n\n` : '') +
      `📲 शेखपुरा कनेक्ट खोया-पाया बोर्ड पर देखें या सूचना दें:\n👉 https://sheikhpura.vercel.app/`;

    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
  };

  return (
    <div className="space-y-4 pb-28 px-4 pt-2 max-w-4xl mx-auto">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-br from-rose-950/50 via-slate-900 to-amber-950/40 p-4 sm:p-5 border border-rose-500/30 shadow-xl relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center space-x-2 text-rose-400 text-xs font-bold uppercase tracking-wider mb-1">
              <AlertTriangle className="w-4 h-4 text-rose-400" />
              <span>Community Help & Notice Board • खोया-पाया मंच</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-white">
              {t('communityHelpTitle')}
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
              {t('communityHelpSub')}
            </p>
          </div>

          <button
            onClick={() => setIsPostModalOpen(true)}
            className="flex items-center space-x-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-rose-600 via-amber-600 to-emerald-600 hover:opacity-95 text-white text-xs font-black shadow-lg shadow-rose-900/30 active:scale-95 transition-all flex-shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>{t('postAlertBtn')}</span>
          </button>
        </div>

        {/* Quick Search */}
        <div className="mt-4 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={language === 'hi' ? "खोजें: आधार कार्ड, पर्स, चाबी, B+ रक्त, अरियरी..." : "Search: Aadhaar, purse, keys, blood..."}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950/90 border border-slate-700 text-white placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:border-rose-500 shadow-inner"
          />
        </div>
      </div>

      {/* Filter Chips */}
      <div className="flex space-x-2 overflow-x-auto pb-1 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
              activeCategory === cat.id
                ? 'bg-rose-600 text-white border-rose-500 shadow-md shadow-rose-600/30'
                : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Alerts Feed */}
      <div className="space-y-3.5">
        {filteredAlerts.length === 0 ? (
          <div className="text-center py-12 bg-slate-900/60 rounded-3xl border border-slate-800 p-6">
            <HelpCircle className="w-10 h-10 text-slate-600 mx-auto mb-2" />
            <h3 className="text-sm font-bold text-white">कोई सूचना नहीं मिली</h3>
            <p className="text-xs text-slate-400 mt-1">
              यदि आपका कोई सामान खोया या पाया है, तो ऊपर "सूचना पोस्ट करें" बटन से साझा करें।
            </p>
          </div>
        ) : (
          filteredAlerts.map((item) => (
            <article
              key={item.id}
              className={`rounded-2xl bg-slate-900/90 border p-4 shadow-xl transition-all flex flex-col justify-between ${
                item.category === 'urgent_blood'
                  ? 'border-red-500/50 bg-gradient-to-br from-red-950/20 via-slate-900 to-slate-900 ring-1 ring-red-500/30'
                  : item.category === 'lost'
                  ? 'border-rose-500/30 hover:border-rose-500/60'
                  : 'border-slate-800 hover:border-slate-700'
              }`}
            >
              <div>
                {/* Top Badge & Date with Relative Time ("Kitne der pehle ka hai") */}
                <div className="flex items-center justify-between flex-wrap gap-2 mb-2">
                  <div className="flex items-center space-x-2">
                    {getCategoryBadge(item.category)}
                    {item.reward && (
                      <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                        🎁 {item.reward}
                      </span>
                    )}
                  </div>
                  <div className="flex items-center space-x-2 text-[11px]">
                    <span className="flex items-center space-x-1 px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-300 border border-amber-500/20 font-bold">
                      <Clock className="w-3 h-3 text-amber-400" />
                      <span>{formatTimeAgo(item.publishedAt || item.date, language)}</span>
                    </span>
                    <span className="text-slate-400 flex items-center space-x-1">
                      <Calendar className="w-3 h-3 text-slate-500" />
                      <span>{item.date}</span>
                    </span>
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-base font-black text-white leading-snug">
                  {item.title}
                </h3>

                {/* Location */}
                <p className="text-xs text-rose-300/90 font-medium flex items-center space-x-1 mt-1">
                  <MapPin className="w-3.5 h-3.5 text-rose-400 flex-shrink-0" />
                  <span>{item.location}</span>
                </p>

                {/* Description */}
                <p className="text-xs sm:text-sm text-slate-300 mt-2 leading-relaxed bg-slate-950/50 p-3 rounded-xl border border-slate-800/80">
                  {item.description}
                </p>

                {/* Optional Image */}
                {item.imageUrl && (
                  <div className="mt-3 relative w-full h-44 rounded-xl overflow-hidden bg-slate-950 border border-slate-800">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  </div>
                )}

                {/* Contact Person Details */}
                <div className="mt-3 flex items-center space-x-2 text-xs text-slate-400">
                  <User className="w-3.5 h-3.5 text-slate-400" />
                  <span>संपर्क: <strong className="text-white">{item.contactName}</strong></span>
                </div>
              </div>

              {/* Action Buttons: Call Now & WhatsApp Share */}
              <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between gap-2.5">
                <a
                  href={`tel:${item.contactPhone}`}
                  className="flex-1 flex items-center justify-center space-x-2 py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black shadow-md shadow-emerald-600/30 active:scale-95 transition-all"
                >
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>कॉल करें ({item.contactPhone})</span>
                </a>

                <button
                  onClick={() => handleShare(item)}
                  className="flex items-center space-x-1.5 py-2.5 px-3.5 rounded-xl bg-emerald-600/20 hover:bg-emerald-600 text-emerald-300 hover:text-white border border-emerald-500/40 text-xs font-bold active:scale-95 transition-all"
                  title="WhatsApp पर शेयर करें"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </button>
              </div>
            </article>
          ))
        )}
      </div>

      {/* Post Alert Modal */}
      <PostHelpAlertModal
        isOpen={isPostModalOpen}
        onClose={() => setIsPostModalOpen(false)}
      />
    </div>
  );
};
