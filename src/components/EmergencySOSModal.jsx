import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { PhoneCall, ShieldAlert, X, Copy, Check, ExternalLink, Zap, HeartPulse, Flame, Share2 } from 'lucide-react';

export const EmergencySOSModal = () => {
  const { showSOSModal, setShowSOSModal, emergencyContacts } = useApp();
  const [copiedId, setCopiedId] = useState(null);

  if (!showSOSModal) return null;

  const copyToClipboard = (id, text) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'police': return <ShieldAlert className="w-5 h-5 text-indigo-400" />;
      case 'ambulance':
      case 'hospital': return <HeartPulse className="w-5 h-5 text-rose-400" />;
      case 'fire': return <Flame className="w-5 h-5 text-amber-500" />;
      case 'electricity': return <Zap className="w-5 h-5 text-yellow-400" />;
      default: return <PhoneCall className="w-5 h-5 text-emerald-400" />;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-slate-950/80 backdrop-blur-sm transition-opacity animate-in fade-in">
      <div 
        className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-t-3xl sm:rounded-2xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="p-4 bg-gradient-to-r from-rose-950/60 via-slate-900 to-slate-900 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 bg-rose-600/20 text-rose-400 rounded-xl border border-rose-500/30">
              <ShieldAlert className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <h2 className="text-base font-bold text-white flex items-center space-x-2">
                <span>Emergency SOS Helpline</span>
                <span className="text-xs px-2 py-0.5 rounded-full bg-rose-600 text-white font-black">24x7</span>
              </h2>
              <p className="text-xs text-rose-200/80">शेख़पुरा जिला आपातकालीन संपर्क (तुरंत कॉल करें)</p>
            </div>
          </div>
          <button
            onClick={() => setShowSOSModal(false)}
            className="p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Quick Dial Primary Grid (Top 4 Toll-Free) */}
        <div className="p-3 bg-slate-950/50 border-b border-slate-800/80 grid grid-cols-2 gap-2">
          <a
            href="tel:112"
            className="flex items-center justify-between p-3 rounded-xl bg-gradient-to-br from-indigo-950/80 to-slate-900 border border-indigo-500/40 text-indigo-200 hover:border-indigo-400 transition-all active:scale-95 shadow-md"
          >
            <div className="flex items-center space-x-2.5">
              <ShieldAlert className="w-6 h-6 text-indigo-400" />
              <div>
                <p className="text-xs font-semibold text-slate-300">Police / पुलिस</p>
                <p className="text-lg font-black text-white">112</p>
              </div>
            </div>
            <PhoneCall className="w-5 h-5 text-indigo-400" />
          </a>

          <a
            href="tel:102"
            className="flex items-center justify-between p-3 rounded-xl bg-gradient-to-br from-rose-950/80 to-slate-900 border border-rose-500/40 text-rose-200 hover:border-rose-400 transition-all active:scale-95 shadow-md"
          >
            <div className="flex items-center space-x-2.5">
              <HeartPulse className="w-6 h-6 text-rose-400" />
              <div>
                <p className="text-xs font-semibold text-slate-300">Ambulance / एम्बुलेंस</p>
                <p className="text-lg font-black text-white">102</p>
              </div>
            </div>
            <PhoneCall className="w-5 h-5 text-rose-400" />
          </a>

          <a
            href="tel:101"
            className="flex items-center justify-between p-3 rounded-xl bg-gradient-to-br from-amber-950/80 to-slate-900 border border-amber-500/40 text-amber-200 hover:border-amber-400 transition-all active:scale-95 shadow-md"
          >
            <div className="flex items-center space-x-2.5">
              <Flame className="w-6 h-6 text-amber-400" />
              <div>
                <p className="text-xs font-semibold text-slate-300">Fire / अग्निशमन</p>
                <p className="text-lg font-black text-white">101</p>
              </div>
            </div>
            <PhoneCall className="w-5 h-5 text-amber-400" />
          </a>

          <a
            href="tel:1912"
            className="flex items-center justify-between p-3 rounded-xl bg-gradient-to-br from-yellow-950/80 to-slate-900 border border-yellow-500/40 text-yellow-200 hover:border-yellow-400 transition-all active:scale-95 shadow-md"
          >
            <div className="flex items-center space-x-2.5">
              <Zap className="w-6 h-6 text-yellow-400" />
              <div>
                <p className="text-xs font-semibold text-slate-300">Electricity / बिजली</p>
                <p className="text-lg font-black text-white">1912</p>
              </div>
            </div>
            <PhoneCall className="w-5 h-5 text-yellow-400" />
          </a>
        </div>

        {/* Full Directory of District Helplines */}
        <div className="p-4 overflow-y-auto space-y-2.5 flex-1 max-h-[50vh]">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-1">
            Sheikhpura Local Department Numbers (स्थानीय नंबर)
          </h3>

          {emergencyContacts.map((contact) => (
            <div
              key={contact.id}
              className="flex items-center justify-between p-3 rounded-xl bg-slate-800/60 hover:bg-slate-800 border border-slate-700/60 transition-colors"
            >
              <div className="flex items-center space-x-3 pr-2">
                <div className="p-2 rounded-lg bg-slate-900/80 border border-slate-700/50">
                  {getCategoryIcon(contact.category)}
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-100">{contact.name}</h4>
                  <p className="text-xs text-slate-400">{contact.note}</p>
                </div>
              </div>

              <div className="flex items-center space-x-1.5 flex-shrink-0">
                <button
                  onClick={() => copyToClipboard(contact.id, contact.number)}
                  className="p-2.5 rounded-xl bg-slate-700/60 hover:bg-slate-700 text-slate-300 transition-colors"
                  title="Copy Number"
                >
                  {copiedId === contact.id ? (
                    <Check className="w-4 h-4 text-emerald-400" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
                <a
                  href={`https://api.whatsapp.com/send?text=${encodeURIComponent(`🚨 *शेख़पुरा आपातकालीन हेल्पलाइन संपर्क*\n📞 ${contact.name}: *${contact.number}*\nℹ️ ${contact.note}\n\nशेखपुरा कनेक्ट ऐप लिंक: https://sheikhpura.vercel.app/`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-xl bg-emerald-700/60 hover:bg-emerald-700 text-emerald-200 border border-emerald-500/30 transition-all active:scale-95"
                  title="Share Helpline on WhatsApp"
                >
                  <Share2 className="w-4 h-4" />
                </a>
                <a
                  href={`tel:${contact.number}`}
                  className="flex items-center space-x-1.5 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs sm:text-sm font-black shadow-md shadow-emerald-600/30 active:scale-95 transition-all"
                >
                  <PhoneCall className="w-4 h-4" />
                  <span>Call ({contact.number})</span>
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="p-3 bg-slate-950 border-t border-slate-800 text-center">
          <p className="text-[11px] text-slate-400">
            For critical life-threatening situations, dial <span className="font-bold text-rose-400">112</span> immediately.
          </p>
        </div>
      </div>
    </div>
  );
};
