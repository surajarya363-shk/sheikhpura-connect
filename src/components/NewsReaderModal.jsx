import React from 'react';
import { formatTimeAgo } from '../utils/timeAgo';
import { FacebookIcon } from './common/FacebookIcon';
import { useApp } from '../context/AppContext';
import { 
  X, 
  Calendar, 
  User, 
  Share2, 
  Heart, 
  Clock, 
  CheckCircle2, 
  Zap, 
  Tag, 
  MessageCircle,
  Eye,
  ShieldCheck,
  ExternalLink,
  Bookmark
} from 'lucide-react';

export const NewsReaderModal = ({ article, isOpen, onClose, onToggleLike, isLiked }) => {
  const { toggleSaveNews, isNewsSaved } = useApp();
  if (!isOpen || !article) return null;

  const isSaved = isNewsSaved(article.id);
  const currentLikes = (article.likes || 0) + (isLiked ? 1 : 0);

  const handleShare = () => {
    const timeStr = formatTimeAgo(article.publishedAt || article.date, 'hi');
    const sourceStr = article.sourceName ? `\n📌 स्रोत: ${article.sourceName}` : '';
    const text = `📰 *शेख़पुरा बुलेटिन न्यूज़* (⏱️ ${timeStr})\n\n🔥 *${article.headline}*${sourceStr}\n📅 तारीख: ${article.date} | रिपोर्टर: ${article.author}\n\n${article.description.slice(0, 200)}...\n\n📲 पूरी खबर और ताज़ा अपडेट शेखपुरा कनेक्ट ऐप पर देखें:\n👉 https://sheikhpura.vercel.app/`;
    const waUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/90 backdrop-blur-md animate-in fade-in overflow-y-auto">
      <div 
        className="w-full max-w-xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl flex flex-col max-h-[92vh] overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Action Bar */}
        <div className="p-3 px-4 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between z-10">
          <div className="flex items-center space-x-2">
            <span className="text-[10px] font-black uppercase px-2.5 py-1 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/30">
              {article.category || 'शहर समाचार'}
            </span>
            {article.isAutoFetched && (
              <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center space-x-1">
                <Zap className="w-3 h-3" />
                <span>लाइव ऑटो-अपडेट</span>
              </span>
            )}
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-xl bg-slate-800/90 hover:bg-slate-700 text-slate-400 hover:text-white transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto flex-1">
          {/* High-Resolution Hero Photo */}
          {article.imageUrl && (
            <div className="relative w-full h-64 sm:h-72 bg-slate-950 overflow-hidden">
              <img
                src={article.imageUrl}
                alt={article.headline}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
              
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-white/90">
                <span className="flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-slate-950/70 backdrop-blur-md">
                  <Clock className="w-3.5 h-3.5 text-sky-400" />
                  <span>2 मिनट पढ़ें (2 min read)</span>
                </span>
                <span className="flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-slate-950/70 backdrop-blur-md">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>सत्यापित रिपोर्ट</span>
                </span>
              </div>
            </div>
          )}

          {/* Article Details */}
          <div className="p-5 space-y-4">
            {/* Meta Row with Relative Time ("Kitne der pehle ka hai") */}
            <div className="flex items-center flex-wrap gap-2 text-xs text-slate-400 pb-2 border-b border-slate-800">
              <span className="flex items-center space-x-1 px-2.5 py-1 rounded-lg bg-amber-500/10 text-amber-300 border border-amber-500/20 font-bold">
                <Clock className="w-3.5 h-3.5 text-amber-400" />
                <span>{formatTimeAgo(article.publishedAt || article.date, 'hi')}</span>
              </span>
              <span className="flex items-center space-x-1.5 text-slate-300">
                <Calendar className="w-3.5 h-3.5 text-sky-400" />
                <span>{article.date}</span>
              </span>
              <span className="flex items-center space-x-1.5 text-slate-300">
                <User className="w-3.5 h-3.5 text-amber-400" />
                <span className="font-semibold text-slate-200">{article.author}</span>
              </span>
            </div>

            {/* Trusted Facebook Source Banner / Card */}
            {article.sourceName && (
              <div className="p-3.5 rounded-2xl bg-gradient-to-r from-sky-950/70 via-slate-900 to-slate-950 border border-sky-800/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-md">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-[#1877F2]/15 text-[#1877F2] border border-[#1877F2]/30 flex items-center justify-center flex-shrink-0">
                    <FacebookIcon className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="flex items-center space-x-1.5">
                      <span className="text-[10px] font-bold text-sky-400 uppercase tracking-wider">
                        स्रोत / Facebook Page
                      </span>
                      {article.isTrustedSource && (
                        <span className="px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-black flex items-center space-x-0.5 border border-emerald-500/30">
                          <CheckCircle2 className="w-2.5 h-2.5 text-emerald-400" />
                          <span>सत्यापित स्रोत</span>
                        </span>
                      )}
                    </div>
                    <p className="text-xs sm:text-sm font-black text-white mt-0.5">
                      {article.sourceName}
                    </p>
                  </div>
                </div>

                {article.sourceUrl && (
                  <a
                    href={article.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center space-x-1.5 px-3 py-2 rounded-xl bg-[#1877F2] hover:bg-blue-600 text-white text-xs font-bold transition-all shadow-md shadow-[#1877F2]/20 active:scale-95 flex-shrink-0"
                  >
                    <FacebookIcon className="w-3.5 h-3.5" />
                    <span>मूल फेसबुक पोस्ट खोलें ➔</span>
                  </a>
                )}
              </div>
            )}

            {/* Headline */}
            <div>
              <h1 className="text-lg sm:text-xl font-black text-white leading-snug">
                {article.headline}
              </h1>
              {article.englishTitle && (
                <p className="text-xs sm:text-sm text-sky-400 font-medium mt-1">
                  {article.englishTitle}
                </p>
              )}
            </div>

            {/* Description / Story Content */}
            <div className="space-y-3 text-slate-200 text-xs sm:text-sm leading-relaxed whitespace-pre-line bg-slate-950/50 p-4 rounded-2xl border border-slate-800/80">
              <p>{article.description}</p>
            </div>

            {/* Civic Callout or Context */}
            <div className="p-3.5 rounded-2xl bg-sky-950/40 border border-sky-800/40 text-xs flex items-start space-x-2.5">
              <CheckCircle2 className="w-4 h-4 text-sky-400 flex-shrink-0 mt-0.5" />
              <div className="text-slate-300 text-[11px] leading-relaxed">
                <strong className="text-sky-300 block mb-0.5">नागरिक सूचना (Public Notice)</strong>
                यह समाचार शेखपुरा जिला प्रशासन, स्थानीय संवाददाता एवं ऑटोमेटेड सिविक मॉनिटरिंग नेटवर्क द्वारा सत्यापित है।
              </div>
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between gap-2.5">
          <button
            onClick={() => onToggleLike(article.id)}
            className={`flex items-center space-x-1.5 px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all active:scale-95 ${
              isLiked
                ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-700'
            }`}
          >
            <Heart className={`w-4 h-4 ${isLiked ? 'fill-rose-500 text-rose-500' : ''}`} />
            <span>{currentLikes}</span>
          </button>

          <button
            onClick={() => toggleSaveNews(article.id)}
            className={`flex items-center space-x-1.5 px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all active:scale-95 ${
              isSaved
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/50 shadow-sm'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-700'
            }`}
            title={isSaved ? "सेव्ड सूची से हटाएं" : "सेव करें"}
          >
            <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-amber-400 text-amber-400' : ''}`} />
            <span>{isSaved ? 'सेव्ड (Saved)' : 'सेव करें'}</span>
          </button>

          <button
            onClick={handleShare}
            className="flex-1 flex items-center justify-center space-x-1.5 px-3.5 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/25 active:scale-95 transition-all"
          >
            <Share2 className="w-4 h-4" />
            <span>WhatsApp शेयर</span>
          </button>
        </div>
      </div>
    </div>
  );
};
