import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Sparkles, 
  Globe, 
  ExternalLink, 
  Mail, 
  Phone, 
  Share2, 
  ShieldCheck, 
  Heart, 
  X, 
  Code, 
  Layers, 
  Cpu, 
  Award,
  CheckCircle2,
  Copy,
  Smartphone,
  Download
} from 'lucide-react';

export const AboutFounderModal = () => {
  const { showAboutModal, setShowAboutModal, founderInfo } = useApp();
  const [copied, setCopied] = useState(false);

  if (!showAboutModal) return null;

  const handleShareApp = () => {
    const text = `🌟 *शेखपुरा कनेक्ट (Sheikhpura Connect PWA)*\n` +
      `शेखपुरा का अपना डिजिटल स्मार्ट पोर्टल: बस सीट बुकिंग, ट्रेन रनिंग स्टेटस, डॉक्टर्स और ब्लड डोनर्स डायरेक्टरी!\n\n` +
      `💡 *परिकल्पना एवं निर्माण:* ${founderInfo.name}\n` +
      `🌐 *वेबसाइट:* ${founderInfo.website || 'https://sheikhpuraconnect.web.app'}\n\n` +
      `_शेखपुरा, बिहार का अपना स्वतंत्र डिजिटल नवाचार_`;

    if (navigator.share) {
      navigator.share({
        title: 'Sheikhpura Connect PWA',
        text: text,
        url: founderInfo.website || window.location.href,
      }).catch(() => {});
    } else {
      window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
    }
  };

  const copyWebsiteLink = () => {
    const link = founderInfo.website || window.location.origin;
    navigator.clipboard.writeText(link);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-fadeIn">
      <div className="bg-slate-900 border border-slate-700/80 rounded-3xl w-full max-w-lg shadow-2xl overflow-hidden max-h-[92vh] flex flex-col relative">
        
        {/* Top Decorative Header */}
        <div className="relative p-5 bg-gradient-to-br from-indigo-950 via-slate-900 to-sky-950 border-b border-slate-800">
          <div className="absolute top-0 right-0 -mt-6 -mr-6 w-32 h-32 rounded-full bg-sky-500/10 blur-2xl pointer-events-none"></div>

          <div className="flex items-start justify-between relative z-10">
            <div className="flex items-center space-x-2 text-sky-400 text-xs font-black uppercase tracking-wider">
              <Award className="w-4 h-4 text-amber-400" />
              <span>संस्थापक एवं स्वामित्व परिचय • Creator Profile</span>
            </div>

            <button
              onClick={() => setShowAboutModal(false)}
              className="p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <h2 className="text-xl sm:text-2xl font-black text-white mt-1">
            Sheikhpura Connect
          </h2>
          <p className="text-xs text-slate-300 mt-0.5">
            शेख़पुरा जिला नागरिक सुविधा, बस टिकट एवं स्मार्ट यूटिलिटी पोर्टल
          </p>

          <div className="mt-2.5 flex items-center space-x-2 flex-wrap gap-1.5">
            <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center space-x-1">
              <ShieldCheck className="w-3 h-3" />
              <span>स्वामित्व सत्यापित (Verified Creator)</span>
            </span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/30">
              {founderInfo.version || 'v2.5.0 Pro'}
            </span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
              बिहार
            </span>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="p-4 sm:p-5 overflow-y-auto space-y-4">
          
          {/* Founder Identity Card */}
          <div className="p-4 rounded-2xl bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 border border-indigo-500/30 shadow-lg relative overflow-hidden">
            <div className="flex items-center space-x-3.5">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-400 via-rose-500 to-indigo-600 p-0.5 shadow-md flex-shrink-0">
                <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                  <span className="text-xl font-black bg-gradient-to-r from-amber-300 to-sky-400 bg-clip-text text-transparent">
                    SK
                  </span>
                </div>
              </div>

              <div>
                <div className="flex items-center space-x-1.5">
                  <h3 className="text-base sm:text-lg font-black text-white">
                    {founderInfo.name}
                  </h3>
                  <CheckCircle2 className="w-4 h-4 text-sky-400 flex-shrink-0" />
                </div>
                <p className="text-xs text-amber-300 font-bold">
                  {founderInfo.role}
                </p>
                <p className="text-[11px] text-slate-400 flex items-center space-x-1 mt-0.5">
                  <span>📍 {founderInfo.location}</span>
                  {founderInfo.phone && <span className="text-slate-300 font-medium font-mono">• 📞 {founderInfo.phone}</span>}
                </p>
              </div>
            </div>

            {/* Founder Message / Vision */}
            <div className="mt-3 pt-3 border-t border-slate-800/80">
              <p className="text-xs text-slate-300 leading-relaxed italic">
                "{founderInfo.bio}"
              </p>
            </div>
          </div>

          {/* Intellectual Property & Idea Attribution Banner */}
          <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-start space-x-3">
            <Sparkles className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
            <div>
              <h4 className="text-xs font-bold text-amber-300">
                मूल विचार एवं बौद्धिक संपदा (Original Concept & IP)
              </h4>
              <p className="text-[11px] text-slate-300 mt-1 leading-snug">
                यह सम्पूर्ण एप्लिकेशन, इसकी रूपरेखा, बस बुकिंग फ्लो, और शेखपुरा नागरिक पोर्टल की अवधारणा <strong className="text-white">{founderInfo.name}</strong> का मूल विचार और बौद्धिक संपदा है।
              </p>
            </div>
          </div>

          {/* Official Website & App Details */}
          <div className="space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center space-x-1.5">
              <Globe className="w-4 h-4 text-sky-400" />
              <span>Official Web & App Links (आधिकारिक वेब एवं लिंक)</span>
            </h4>

            {/* Native Android APK Download Card */}
            <div className="p-3.5 rounded-2xl bg-gradient-to-r from-emerald-950 via-slate-900 to-teal-950 border border-emerald-500/50 flex items-center justify-between flex-wrap gap-2 shadow-lg">
              <div className="flex items-center space-x-2.5">
                <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400">
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center space-x-1.5">
                    <p className="text-xs font-black text-white">Android ऐप डाउनलोड करें (Native APK)</p>
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/30 text-emerald-300">
                      4.6 MB
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-300">
                    अपने Android Tablet या फोन में सीधे इंस्टॉल करने के लिए
                  </p>
                </div>
              </div>

              <a
                href="https://drive.google.com/file/d/1-pvVpjetQt2Uyd-cAlsXbIPARJpBpkD1/view"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold flex items-center space-x-1.5 shadow-md active:scale-95 transition-all"
              >
                <Download className="w-3.5 h-3.5" />
                <span>APK डाउनलोड (Google Drive)</span>
              </a>
            </div>

            {/* Website Link Card */}
            <div className="p-3 rounded-2xl bg-slate-800/80 border border-slate-700/80 flex items-center justify-between flex-wrap gap-2">
              <div className="flex items-center space-x-2.5">
                <div className="p-2 rounded-xl bg-sky-500/10 text-sky-400">
                  <Globe className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white">आधिकारिक वेबसाइट (Official Website)</p>
                  <p className="text-[11px] text-slate-400 font-mono">
                    {founderInfo.website || 'https://sheikhpuraconnect.web.app'}
                  </p>
                </div>
              </div>

              <div className="flex items-center space-x-1.5">
                <button
                  onClick={copyWebsiteLink}
                  className="px-2.5 py-1.5 rounded-xl bg-slate-700 hover:bg-slate-600 text-slate-200 text-xs font-semibold flex items-center space-x-1 transition-all active:scale-95"
                  title="वेबसाइट लिंक कॉपी करें"
                >
                  {copied ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? 'कॉपी हो गया' : 'कॉपी'}</span>
                </button>

                <a
                  href={founderInfo.website || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold flex items-center space-x-1 shadow-md transition-all active:scale-95"
                >
                  <span>वेब खोलें</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            {/* Email Contact Card */}
            {founderInfo.email && (
              <div className="p-3 rounded-2xl bg-slate-800/80 border border-slate-700/80 flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">संस्थापक ईमेल (Direct Email)</p>
                    <p className="text-[11px] text-slate-400 font-mono">{founderInfo.email}</p>
                  </div>
                </div>

                <a
                  href={`mailto:${founderInfo.email}?subject=Feedback regarding Sheikhpura Connect App`}
                  className="px-3 py-1.5 rounded-xl bg-indigo-600/30 hover:bg-indigo-600 text-indigo-300 hover:text-white border border-indigo-500/40 text-xs font-bold flex items-center space-x-1 transition-all"
                >
                  <span>ईमेल भेजें</span>
                </a>
              </div>
            )}

            {/* WhatsApp Contact Card */}
            {founderInfo.whatsapp && (
              <div className="p-3 rounded-2xl bg-slate-800/80 border border-slate-700/80 flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <div className="p-2 rounded-xl bg-emerald-500/10 text-emerald-400">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-white">संस्थापक व्हाट्सएप (WhatsApp Connect)</p>
                    <p className="text-[11px] text-slate-400">सुझाव, साझेदारी व प्रतिक्रिया के लिए</p>
                  </div>
                </div>

                <a
                  href={`https://wa.me/${founderInfo.whatsapp}?text=${encodeURIComponent(`नमस्ते सूरज जी, मैं शेखपुरा कनेक्ट ऐप के संबंध में संपर्क कर रहा हूँ।`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center space-x-1 transition-all shadow-md active:scale-95"
                >
                  <span>चैट करें</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>

          {/* Technology & Architecture Credits */}
          <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800 text-xs space-y-2">
            <span className="font-bold text-slate-400 uppercase tracking-wider text-[10px] flex items-center space-x-1">
              <Code className="w-3.5 h-3.5 text-sky-400" />
              <span>Technology Stack & Modules (तकनीकी संरचना)</span>
            </span>
            <div className="flex flex-wrap gap-1.5 text-[10px]">
              <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300">React 18</span>
              <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300">Vite Build</span>
              <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300">Tailwind CSS</span>
              <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300">Firebase Firestore</span>
              <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300">Where is My Train GPS</span>
              <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300">Offline PWA Engine</span>
              <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300">UPI QR & WhatsApp Deep Links</span>
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 flex items-center justify-between flex-wrap gap-2">
          <div className="text-[11px] text-slate-400">
            <p className="font-semibold text-slate-300">
              © {founderInfo.copyrightYear || '2026'} Sheikhpura Connect
            </p>
            <p className="text-[10px] text-slate-400 flex items-center space-x-1 mt-0.5">
              <span>Made with</span>
              <Heart className="w-3 h-3 text-red-500 fill-red-500" />
              <span>for Sheikhpura by {founderInfo.name}</span>
            </p>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={handleShareApp}
              className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold flex items-center space-x-1.5 shadow-md active:scale-95 transition-all"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>ऐप व वेबसाइट शेयर करें</span>
            </button>

            <button
              onClick={() => setShowAboutModal(false)}
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold transition-all"
            >
              बंद करें
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
