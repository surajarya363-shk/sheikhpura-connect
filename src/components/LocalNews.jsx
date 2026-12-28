import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SubmitNewsModal } from './SubmitNewsModal';
import { NewsReaderModal } from './NewsReaderModal';
import { formatTimeAgo } from '../utils/timeAgo';
import { FacebookIcon } from './common/FacebookIcon';
import { 
  Newspaper, 
  Plus, 
  Calendar, 
  User, 
  Share2, 
  Heart, 
  Search, 
  Tag, 
  Sparkles,
  MessageCircle,
  Clock,
  RefreshCw,
  Zap,
  CheckCircle2,
  Eye,
  Maximize2,
  ExternalLink,
  ShieldCheck
} from 'lucide-react';

export const LocalNews = () => {
  const { news, autoFetchNewsNow, isAutoSyncingNews, lastNewsSyncTime, language } = useApp();
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [newsSearch, setNewsSearch] = useState('');
  const [isSubmitModalOpen, setIsSubmitModalOpen] = useState(false);
  const [likedArticles, setLikedArticles] = useState({});
  const [selectedArticleForReading, setSelectedArticleForReading] = useState(null);

  const approvedNews = news.filter(n => n.status === 'approved');

  const categories = [
    'ALL',
    'विकास / Infrastructure',
    'यातायात / Roads',
    'स्वास्थ्य / Health',
    'कृषि / Agriculture',
    'जनसमस्या / Civic Issue',
    'शहर का कार्यक्रम / City Event'
  ];

  const filteredNews = approvedNews.filter(item => {
    const matchesCat = selectedCategory === 'ALL' || item.category === selectedCategory;
    const q = newsSearch.trim().toLowerCase();
    const matchesSearch = !q ||
      item.headline.toLowerCase().includes(q) ||
      (item.englishTitle && item.englishTitle.toLowerCase().includes(q)) ||
      item.description.toLowerCase().includes(q) ||
      item.category.toLowerCase().includes(q) ||
      (item.sourceName && item.sourceName.toLowerCase().includes(q));

    return matchesCat && matchesSearch;
  });

  const handleShare = (item) => {
    const timeStr = formatTimeAgo(item.publishedAt || item.date, 'hi');
    const sourceStr = item.sourceName ? `\n📌 स्रोत: ${item.sourceName}` : '';
    const text = `📰 *शेख़पुरा बुलेटिन न्यूज़* (⏱️ ${timeStr})\n\n🔥 *${item.headline}*${sourceStr}\n📅 तारीख: ${item.date} | रिपोर्टर: ${item.author}\n\n${item.description.slice(0, 160)}...\n\n📲 पूरी खबर और ताज़ा शेखपुरा अपडेट देखें:\n👉 https://sheikhpura.vercel.app/`;
    const waUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank');
  };

  const toggleLike = (id) => {
    setLikedArticles(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <div className="space-y-4 pb-24 px-4 pt-2">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-br from-slate-900 via-sky-950/40 to-slate-900 p-4 border border-slate-800 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center space-x-2 text-sky-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Newspaper className="w-4 h-4" />
              <span>Sheikhpura Live News • शहर हलचल</span>
            </div>
            <h1 className="text-xl font-black text-white">
              शेख़पुरा बुलेटिन & नागरिक रिपोर्ट
            </h1>
            <p className="text-xs text-slate-300 mt-0.5">
              विकास कार्य, सड़क, बिजली, स्वास्थ्य और शहर की ताज़ा जनसमस्याएं।
            </p>
          </div>

          <div className="flex items-center space-x-2 flex-wrap gap-y-2">
            {/* Auto-Refresh News Button */}
            <button
              onClick={() => autoFetchNewsNow(true)}
              disabled={isAutoSyncingNews}
              className="flex items-center space-x-1.5 px-3 py-2 rounded-2xl bg-sky-600/30 hover:bg-sky-600 text-sky-200 hover:text-white border border-sky-500/40 text-xs font-bold shadow-md active:scale-95 transition-all disabled:opacity-50"
              title="Auto-fetch latest news for Sheikhpura"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isAutoSyncingNews ? 'animate-spin text-amber-400' : 'text-sky-300'}`} />
              <span>{isAutoSyncingNews ? 'ऑटो-अपडेट हो रहा...' : 'ऑटो समाचार ताज़ा करें'}</span>
            </button>

            <button
              onClick={() => setIsSubmitModalOpen(true)}
              className="flex items-center space-x-1.5 px-3 py-2 rounded-2xl bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 text-white text-xs font-black shadow-lg shadow-sky-600/30 active:scale-95 flex-shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>खबर भेजें</span>
            </button>
          </div>
        </div>

        {/* Search */}
        <div className="mt-3 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={newsSearch}
            onChange={(e) => setNewsSearch(e.target.value)}
            placeholder="समाचार या जनसमस्या खोजें..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950/90 border border-slate-700 text-white placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:border-sky-500 shadow-inner"
          />
        </div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex space-x-2 overflow-x-auto pb-1 scrollbar-none">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border ${
              selectedCategory === cat
                ? 'bg-sky-600 text-white border-sky-500 shadow-md shadow-sky-600/30'
                : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* News Feed Cards */}
      <div className="space-y-4">
        {filteredNews.length === 0 ? (
          <div className="text-center py-12 bg-slate-900/60 rounded-3xl border border-slate-800 p-6">
            <Newspaper className="w-10 h-10 text-slate-600 mx-auto mb-2" />
            <h3 className="text-sm font-bold text-white">कोई समाचार उपलब्ध नहीं</h3>
            <p className="text-xs text-slate-400 mt-1">
              ताज़ा खबरें पाने के लिए ऊपर "ऑटो समाचार ताज़ा करें" पर क्लिक करें।
            </p>
          </div>
        ) : (
          filteredNews.map((item) => {
            const isLiked = likedArticles[item.id];
            const currentLikes = (item.likes || 0) + (isLiked ? 1 : 0);

            return (
              <article
                key={item.id}
                className="rounded-3xl bg-slate-900/90 border border-slate-800/90 overflow-hidden shadow-xl hover:border-sky-500/50 transition-all flex flex-col group"
              >
                {/* News Image with Photo Lightbox Trigger */}
                {item.imageUrl && (
                  <div 
                    onClick={() => setSelectedArticleForReading(item)}
                    className="relative w-full h-52 bg-slate-950 overflow-hidden cursor-pointer"
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.headline}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
                    
                    <div className="absolute top-3 left-3 flex items-center space-x-1.5">
                      <span className="text-[10px] font-black uppercase px-2.5 py-1 rounded-full bg-slate-900/80 backdrop-blur-md text-sky-300 border border-slate-700 shadow-md">
                        {item.category}
                      </span>
                      {item.isAutoFetched && (
                        <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-emerald-500/85 backdrop-blur-md text-white shadow-sm flex items-center space-x-1">
                          <Zap className="w-3 h-3" />
                          <span>ऑटो-अपडेट</span>
                        </span>
                      )}
                    </div>

                    <div className="absolute bottom-3 right-3">
                      <span className="px-2 py-1 rounded-lg bg-slate-950/80 backdrop-blur-md text-[10px] font-bold text-white flex items-center space-x-1 border border-slate-700/80 shadow-md group-hover:bg-sky-600 transition-colors">
                        <Maximize2 className="w-3 h-3" />
                        <span>फोटो देखें</span>
                      </span>
                    </div>
                  </div>
                )}

                {/* Content */}
                <div className="p-4 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Meta info with Relative Time ("Kitne der pehle ka hai") */}
                    <div className="flex items-center flex-wrap gap-y-1 gap-x-2.5 text-slate-400 text-xs mb-2">
                      <span className="flex items-center space-x-1 text-amber-300 font-bold bg-amber-950/40 border border-amber-800/40 px-2 py-0.5 rounded-lg">
                        <Clock className="w-3.5 h-3.5 text-amber-400" />
                        <span>{formatTimeAgo(item.publishedAt || item.date, language)}</span>
                      </span>
                      <span className="flex items-center space-x-1 text-slate-400">
                        <Calendar className="w-3 h-3 text-slate-500" />
                        <span className="text-[11px]">{item.date}</span>
                      </span>
                      <span className="flex items-center space-x-1 text-slate-400">
                        <User className="w-3 h-3 text-slate-500" />
                        <span className="text-[11px]">{item.author}</span>
                      </span>
                    </div>

                    {/* Trusted Facebook Source Attribution Badge */}
                    {item.sourceName && (
                      <div className="flex items-center flex-wrap gap-1.5 mb-2.5">
                        <div className="inline-flex items-center space-x-1.5 text-xs text-sky-200 bg-sky-950/70 border border-sky-800/60 px-2.5 py-1 rounded-xl shadow-sm">
                          <FacebookIcon className="w-3.5 h-3.5 text-[#1877F2] flex-shrink-0" />
                          <span className="font-bold text-[11px] truncate max-w-[220px] sm:max-w-none">
                            स्रोत: {item.sourceName}
                          </span>
                          {item.isTrustedSource && (
                            <span className="flex items-center text-emerald-400 text-[10px] font-black pl-0.5" title="सत्यापित फेसबुक पेज / Trusted Source">
                              <CheckCircle2 className="w-3 h-3 mr-0.5" />
                              सत्यापित
                            </span>
                          )}
                        </div>
                        {item.sourceUrl && (
                          <a
                            href={item.sourceUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-flex items-center space-x-1 text-[11px] font-bold text-sky-300 hover:text-white bg-slate-800/80 hover:bg-sky-600 px-2.5 py-1 rounded-xl border border-slate-700 hover:border-sky-500 transition-colors active:scale-95 shadow-sm"
                            title="मूल फेसबुक पोस्ट देखें"
                          >
                            <span>मूल फेसबुक पोस्ट देखें ➔</span>
                          </a>
                        )}
                      </div>
                    )}

                    {/* Headline */}
                    <h2 
                      onClick={() => setSelectedArticleForReading(item)}
                      className="text-base sm:text-lg font-black text-white leading-snug cursor-pointer hover:text-sky-300 transition-colors"
                    >
                      {item.headline}
                    </h2>
                    {item.englishTitle && (
                      <p className="text-xs text-sky-400/90 font-medium mt-0.5">
                        {item.englishTitle}
                      </p>
                    )}

                    {/* Description */}
                    <p className="text-xs sm:text-sm text-slate-300 mt-2.5 leading-relaxed line-clamp-3">
                      {item.description}
                    </p>

                    <button
                      onClick={() => setSelectedArticleForReading(item)}
                      className="text-xs font-bold text-sky-400 hover:text-sky-300 mt-2 inline-flex items-center space-x-1"
                    >
                      <span>विस्तार से पढ़ें (Read full story) ➔</span>
                    </button>
                  </div>

                  {/* Actions: Likes & Share */}
                  <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between">
                    <button
                      onClick={() => toggleLike(item.id)}
                      className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all active:scale-95 ${
                        isLiked
                          ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
                          : 'bg-slate-800/80 hover:bg-slate-800 text-slate-300 border border-slate-700'
                      }`}
                    >
                      <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-rose-500 text-rose-500' : ''}`} />
                      <span>{currentLikes} Likes</span>
                    </button>

                    <button
                      onClick={() => handleShare(item)}
                      className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-emerald-600/20 hover:bg-emerald-600 text-emerald-300 hover:text-white border border-emerald-500/40 text-xs font-bold transition-all active:scale-95 shadow-sm"
                    >
                      <Share2 className="w-3.5 h-3.5" />
                      <span>WhatsApp शेयर</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })
        )}
      </div>

      {/* Citizen Journalism Modal */}
      <SubmitNewsModal
        isOpen={isSubmitModalOpen}
        onClose={() => setIsSubmitModalOpen(false)}
      />

      {/* High-Resolution Article Reader Lightbox */}
      <NewsReaderModal
        article={selectedArticleForReading}
        isOpen={Boolean(selectedArticleForReading)}
        onClose={() => setSelectedArticleForReading(null)}
        onToggleLike={toggleLike}
        isLiked={selectedArticleForReading ? likedArticles[selectedArticleForReading.id] : false}
      />
    </div>
  );
};
