import React from 'react';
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
  ShieldCheck
} from 'lucide-react';

export const NewsReaderModal = ({ article, isOpen, onClose, onToggleLike, isLiked }) => {
  if (!isOpen || !article) return null;

  const currentLikes = (article.likes || 0) + (isLiked ? 1 : 0);

  const handleShare = () => {
    const text = `*${article.headline}*\n\n${article.description}\n\n📰 शेख़पुरा कनेक्ट ऐप पर पढ़ें: https://sheikhpura.in`;
    if (navigator.share) {
      navigator.share({
        title: article.headline,
        text: text,
        url: window.location.href
      }).catch(() => {});
    } else {
      const waUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
      window.open(waUrl, '_blank');
    }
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
            {/* Meta Row */}
            <div className="flex items-center space-x-4 text-xs text-slate-400 pb-2 border-b border-slate-800">
              <span className="flex items-center space-x-1.5">
                <Calendar className="w-3.5 h-3.5 text-sky-400" />
                <span>{article.date}</span>
              </span>
              <span className="flex items-center space-x-1.5">
                <User className="w-3.5 h-3.5 text-amber-400" />
                <span className="font-semibold text-slate-200">{article.author}</span>
              </span>
            </div>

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
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between gap-3">
          <button
            onClick={() => onToggleLike(article.id)}
            className={`flex items-center space-x-2 px-4 py-2.5 rounded-2xl text-xs font-bold transition-all active:scale-95 ${
              isLiked
                ? 'bg-rose-500/20 text-rose-400 border border-rose-500/40'
                : 'bg-slate-900 text-slate-300 hover:bg-slate-800 border border-slate-700'
            }`}
          >
            <Heart className={`w-4 h-4 ${isLiked ? 'fill-rose-500 text-rose-500' : ''}`} />
            <span>{currentLikes} पसंद (Likes)</span>
          </button>

          <button
            onClick={handleShare}
            className="flex-1 flex items-center justify-center space-x-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs shadow-lg shadow-emerald-600/25 active:scale-95 transition-all"
          >
            <Share2 className="w-4 h-4" />
            <span>WhatsApp पर शेयर करें</span>
          </button>
        </div>
      </div>
    </div>
  );
};
