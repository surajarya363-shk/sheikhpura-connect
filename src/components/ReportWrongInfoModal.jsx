import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, AlertCircle, CheckCircle2, Send, Phone, MessageSquare } from 'lucide-react';

export const ReportWrongInfoModal = ({ entity, onClose }) => {
  const { submitWrongInfoReport, language, t } = useApp();
  const [issueType, setIssueType] = useState('गलत समय (Wrong Timing)');
  const [details, setDetails] = useState('');
  const [reporterPhone, setReporterPhone] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState(null);

  if (!entity) return null;

  const issueOptions = [
    { id: 'timing', label: 'गलत समय (Wrong Timing / Schedule)' },
    { id: 'phone', label: 'गलत फोन नंबर (Wrong / Not Reachable Phone)' },
    { id: 'closed', label: 'दुकान / क्लीनिक बंद है (Permanently Closed)' },
    { id: 'fare', label: 'किराया या शुल्क बदल गया है (Fare Changed)' },
    { id: 'route', label: 'रूट या पता गलत है (Wrong Route / Address)' },
    { id: 'other', label: 'अन्य त्रुटि (Other Inaccuracy)' }
  ];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!details.trim()) {
      setError("कृपया सही जानकारी या सुधार का विवरण लिखें।");
      return;
    }
    setError(null);
    setIsSubmitting(true);
    try {
      await submitWrongInfoReport({
        entityType: entity.entityType || 'General',
        entityId: entity.entityId || '',
        entityTitle: entity.entityTitle || entity.name || 'लिस्टिंग',
        issueType,
        details: details.trim(),
        reporterPhone: reporterPhone.trim()
      });
      setIsSubmitted(true);
      setTimeout(() => {
        onClose();
      }, 2000);
    } catch (err) {
      setError(err.message || "रिपोर्ट सबमिट करने में विफल।");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in overflow-y-auto">
      <div 
        className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 bg-gradient-to-r from-amber-950/60 via-slate-900 to-slate-900 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
              <AlertCircle className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-black text-white">
                {language === 'hi' ? 'गलत जानकारी सुधारें' : 'Report Wrong Info'}
              </h2>
              <p className="text-xs text-amber-400 font-bold truncate max-w-[220px]">
                {entity.entityTitle || entity.name}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {isSubmitted ? (
          <div className="p-6 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 mx-auto flex items-center justify-center">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h3 className="text-base font-black text-white">धन्यवाद! आपका सुझाव प्राप्त हुआ।</h3>
            <p className="text-xs text-slate-300">
              शेखपुरा कनेक्ट टीम इस जानकारी को सत्यापित कर शीघ्र अपडेट करेगी।
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-4 space-y-3.5">
            {error && (
              <div className="p-2.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs">
                {error}
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">
                त्रुटि का प्रकार चुनें (Select Issue Type)
              </label>
              <select
                value={issueType}
                onChange={(e) => setIssueType(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs sm:text-sm focus:border-amber-500 focus:outline-none"
              >
                {issueOptions.map((opt, i) => (
                  <option key={i} value={opt.label}>{opt.label}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">
                सही जानकारी क्या है? (Correct Information Details) *
              </label>
              <textarea
                required
                rows={3}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder="उदा. यह बस अब सुबह 6:15 AM पर खुलती है या डॉक्टर साहब शाम 5 बजे बैठते हैं..."
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs sm:text-sm placeholder-slate-500 focus:border-amber-500 focus:outline-none resize-none"
              ></textarea>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                आपका मोबाइल नंबर (वैकल्पिक / Optional)
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="tel"
                  value={reporterPhone}
                  onChange={(e) => setReporterPhone(e.target.value)}
                  placeholder="उदा. 9835123456"
                  className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs sm:text-sm placeholder-slate-500 focus:border-amber-500 focus:outline-none"
                />
              </div>
              <p className="text-[10px] text-slate-400 mt-1">
                यदि एडमिन को सत्यापन हेतु कॉल करने की आवश्यकता हो।
              </p>
            </div>

            <div className="pt-2 flex items-center justify-end space-x-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold hover:bg-slate-700 transition-colors"
              >
                रद्द करें
              </button>
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 text-xs font-black shadow-md flex items-center space-x-1.5 disabled:opacity-50"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{isSubmitting ? 'भेजा जा रहा है...' : 'सुझाव भेजें'}</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};
