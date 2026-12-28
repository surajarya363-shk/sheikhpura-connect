import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { FacebookIcon } from './common/FacebookIcon';
import { Newspaper, X, Image as ImageIcon, Send, User, Phone, Tag, AlertCircle, Link } from 'lucide-react';

export const SubmitNewsModal = ({ isOpen, onClose }) => {
  const { submitCitizenNews } = useApp();

  const [formData, setFormData] = useState({
    headline: '',
    englishTitle: '',
    category: 'जनसमस्या / Civic Issue',
    description: '',
    author: '',
    reporterPhone: '',
    sourceName: '',
    sourceUrl: '',
    imageUrl: ''
  });

  const [imagePreview, setImagePreview] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const categories = [
    'जनसमस्या / Civic Issue',
    'बिजली व पानी / Utilities',
    'सड़क व यातायात / Traffic & Roads',
    'स्वास्थ्य / Health',
    'शिक्षा व खेल / Education',
    'विकास योजनाएं / Development',
    'शहर का कार्यक्रम / City Event'
  ];

  // Handle local image file upload converting to base64
  const handleImageFileChange = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert("कृपया 2MB से कम साइज की फोटो चुनें।");
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
        setFormData(prev => ({ ...prev, imageUrl: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.headline.trim() || !formData.description.trim() || !formData.author.trim()) {
      alert("कृपया शीर्षक, विवरण और आपका नाम अवश्य भरें।");
      return;
    }

    setSubmitting(true);
    try {
      await submitCitizenNews({
        headline: formData.headline.trim(),
        englishTitle: formData.englishTitle.trim() || formData.headline.trim(),
        category: formData.category,
        description: formData.description.trim(),
        author: `${formData.author.trim()} (Citizen Reporter)`,
        reporterPhone: formData.reporterPhone.trim(),
        sourceName: formData.sourceName.trim() || `${formData.author.trim()} (नागरिक रिपोर्ट)`,
        sourceUrl: formData.sourceUrl.trim(),
        isTrustedSource: false,
        imageUrl: formData.imageUrl || 'https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&w=800&q=80'
      });
      onClose();
    } catch (err) {
      alert("रिपोर्ट भेजने में त्रुटि: " + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in">
      <div 
        className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl max-h-[90vh] flex flex-col shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 bg-gradient-to-r from-sky-950/70 via-slate-900 to-slate-900 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="p-2.5 rounded-2xl bg-sky-500/20 text-sky-400 border border-sky-500/30">
              <Newspaper className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-base font-black text-white">
                खबर या समस्या दर्ज करें (Citizen Reporting)
              </h3>
              <p className="text-xs text-slate-400">
                शेखपुरा की ताज़ा खबर या जनसमस्या फोटो सहित भेजें
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-4 overflow-y-auto space-y-3.5 flex-1">
          {/* Note */}
          <div className="p-3 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-start space-x-2 text-xs text-sky-200">
            <AlertCircle className="w-4 h-4 text-sky-400 flex-shrink-0 mt-0.5" />
            <span>आपकी रिपोर्ट एडमिन टीम द्वारा समीक्षा (Review) के उपरांत शेखपुरा पोर्टल पर लाइव प्रकाशित की जाएगी।</span>
          </div>

          {/* Category */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">
              Category (श्रेणी) *
            </label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs sm:text-sm focus:border-sky-500 focus:outline-none"
            >
              {categories.map((c) => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </div>

          {/* Headline */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">
              Headline / खबर का मुख्य शीर्षक *
            </label>
            <input
              type="text"
              required
              value={formData.headline}
              onChange={(e) => setFormData({ ...formData, headline: e.target.value })}
              placeholder="उदा. स्टेशन रोड पर नाले का पानी ओवरफ्लो, आवागमन प्रभावित"
              className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs sm:text-sm focus:border-sky-500 focus:outline-none"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">
              Full Description / पूरी खबर या समस्या का विवरण *
            </label>
            <textarea
              required
              rows={4}
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="घटना का समय, स्थान, प्रभावित लोग एवं पूरी जानकारी यहाँ लिखें..."
              className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs sm:text-sm focus:border-sky-500 focus:outline-none resize-none"
            />
          </div>

          {/* Image Upload or Image URL */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">
              Photo / तस्वीर संलग्न करें (File Upload or Image URL)
            </label>
            <div className="space-y-2">
              <input
                type="file"
                accept="image/*"
                onChange={handleImageFileChange}
                className="w-full text-xs text-slate-400 file:mr-3 file:py-2 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-slate-800 file:text-sky-300 hover:file:bg-slate-700 cursor-pointer"
              />
              <div className="flex items-center space-x-2">
                <span className="text-[11px] text-slate-500">या फिर इमेज URL पेस्ट करें:</span>
                <input
                  type="url"
                  value={formData.imageUrl.startsWith('data:') ? '' : formData.imageUrl}
                  onChange={(e) => {
                    setFormData({ ...formData, imageUrl: e.target.value });
                    setImagePreview(e.target.value);
                  }}
                  placeholder="https://..."
                  className="flex-1 px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-white text-xs"
                />
              </div>

              {imagePreview && (
                <div className="relative mt-2 rounded-xl overflow-hidden max-h-36 border border-slate-700">
                  <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                  <button
                    type="button"
                    onClick={() => {
                      setImagePreview('');
                      setFormData(prev => ({ ...prev, imageUrl: '' }));
                    }}
                    className="absolute top-2 right-2 p-1 rounded-full bg-slate-900/80 text-white hover:bg-red-600"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Reporter details */}
          <div className="grid grid-cols-2 gap-2 pt-1">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                Your Name (आपका नाम) *
              </label>
              <input
                type="text"
                required
                value={formData.author}
                onChange={(e) => setFormData({ ...formData, author: e.target.value })}
                placeholder="उदा. राहुल सिन्हा"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                Phone Number (मोबाइल नंबर)
              </label>
              <input
                type="tel"
                value={formData.reporterPhone}
                onChange={(e) => setFormData({ ...formData, reporterPhone: e.target.value })}
                placeholder="उदा. 9835123456"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
              />
            </div>
          </div>

          {/* Facebook Source / Reference Info */}
          <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5">
            <div className="flex items-center space-x-1.5 text-xs font-bold text-sky-400">
              <FacebookIcon className="w-3.5 h-3.5 text-[#1877F2]" />
              <span>समाचार स्रोत या फेसबुक पेज (यदि उपलब्ध हो)</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                  स्रोत का नाम (Source Name)
                </label>
                <input
                  type="text"
                  value={formData.sourceName}
                  onChange={(e) => setFormData({ ...formData, sourceName: e.target.value })}
                  placeholder="उदा. Sheikhpura Live News (FB)"
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs placeholder-slate-500"
                />
              </div>
              <div>
                <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                  फेसबुक पोस्ट लिंक (FB Post URL)
                </label>
                <input
                  type="url"
                  value={formData.sourceUrl}
                  onChange={(e) => setFormData({ ...formData, sourceUrl: e.target.value })}
                  placeholder="https://facebook.com/..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs placeholder-slate-500"
                />
              </div>
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 text-white font-bold text-sm transition-all shadow-lg shadow-sky-600/30 active:scale-98 disabled:opacity-50 flex items-center justify-center space-x-2"
            >
              <Send className="w-4 h-4" />
              <span>{submitting ? 'भेजा जा रहा है...' : 'रिपोर्ट सबमिट करें (Submit Report)'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
