import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { X, Send, AlertTriangle, Image as ImageIcon, MapPin, User, Phone, Tag, ShieldCheck } from 'lucide-react';

export const PostHelpAlertModal = ({ isOpen, onClose }) => {
  const { submitHelpAlert, language } = useApp();

  const [formData, setFormData] = useState({
    title: '',
    category: 'lost', // lost, found, urgent_blood, help
    description: '',
    location: '',
    contactName: '',
    contactPhone: '',
    reward: '',
    imageUrl: ''
  });

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
  const [imagePreview, setImagePreview] = useState('');

  if (!isOpen) return null;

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
    setErrorMessage(null);

    if (!formData.title.trim()) {
      setErrorMessage("कृपया सूचना का मुख्य शीर्षक दर्ज करें।");
      return;
    }
    if (!formData.description.trim()) {
      setErrorMessage("कृपया वस्तु या सूचना का विस्तार से विवरण दर्ज करें।");
      return;
    }
    if (!formData.contactName.trim()) {
      setErrorMessage("कृपया संपर्क व्यक्ति का नाम दर्ज करें।");
      return;
    }
    if (!formData.contactPhone.trim() || formData.contactPhone.trim().length < 10) {
      setErrorMessage("कृपया 10 अंकों का वैध मोबाइल नंबर दर्ज करें।");
      return;
    }

    setSubmitting(true);
    try {
      await submitHelpAlert(formData);
      onClose();
      // Reset form
      setFormData({
        title: '',
        category: 'lost',
        description: '',
        location: '',
        contactName: '',
        contactPhone: '',
        reward: '',
        imageUrl: ''
      });
      setImagePreview('');
    } catch (err) {
      setErrorMessage(err.message || "सूचना पोस्ट करने में त्रुटि हुई।");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/85 backdrop-blur-sm animate-in fade-in overflow-y-auto">
      <div 
        className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl max-h-[92vh] flex flex-col shadow-2xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 bg-gradient-to-r from-rose-950/70 via-slate-900 to-amber-950/70 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 rounded-xl bg-rose-500/20 text-rose-400 border border-rose-500/30">
              <AlertTriangle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black text-white">
                {language === 'hi' ? 'खोया-पाया या मदद सूचना पोस्ट करें' : 'Post Community Help / Lost & Found'}
              </h3>
              <p className="text-[11px] text-slate-300">
                {language === 'hi' ? 'शेखपुरा के नागरिकों तक तुरंत अपनी बात पहुंचाएं' : 'Reach Sheikhpura citizens directly'}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Form Body */}
        <form onSubmit={handleSubmit} className="overflow-y-auto p-4 sm:p-5 space-y-3.5 flex-1 text-xs">
          {errorMessage && (
            <div className="p-3 rounded-xl bg-rose-950/80 border border-rose-500/50 text-rose-200 font-bold">
              {errorMessage}
            </div>
          )}

          {/* Category Selector */}
          <div>
            <label className="block font-bold text-slate-300 mb-1">
              सूचना श्रेणी (Category) *
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {[
                { id: 'lost', label: '🔴 खोया (Lost)', color: 'border-rose-500/50 text-rose-300' },
                { id: 'found', label: '🟢 पाया (Found)', color: 'border-emerald-500/50 text-emerald-300' },
                { id: 'urgent_blood', label: '🩸 रक्त (Blood)', color: 'border-red-500/50 text-red-300' },
                { id: 'help', label: '🤝 मदद (Help)', color: 'border-sky-500/50 text-sky-300' }
              ].map(cat => (
                <button
                  type="button"
                  key={cat.id}
                  onClick={() => setFormData(prev => ({ ...prev, category: cat.id }))}
                  className={`py-2 px-2.5 rounded-xl text-xs font-bold border transition-all text-center ${
                    formData.category === cat.id
                      ? 'bg-slate-800 border-white text-white shadow-md ring-2 ring-sky-500'
                      : `bg-slate-950/70 ${cat.color} hover:bg-slate-800`
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Title */}
          <div>
            <label className="block font-bold text-slate-300 mb-1">
              शीर्षक (Title) *
            </label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
              placeholder="उदा. काला पर्स खो गया / आधार कार्ड मिला / B+ रक्त चाहिए"
              className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder-slate-400 focus:outline-none focus:border-sky-500 text-xs"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block font-bold text-slate-300 mb-1">
              विस्तार से विवरण (Description) *
            </label>
            <textarea
              required
              rows={3}
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              placeholder="स्थान, समय, वस्तु के पहचान के निशान, या मरीज की स्थिति लिखें..."
              className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder-slate-400 focus:outline-none focus:border-sky-500 text-xs leading-relaxed"
            />
          </div>

          {/* Location & Reward (2 cols) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block font-bold text-slate-300 mb-1">
                स्थान / मोहल्ला (Location in Sheikhpura) *
              </label>
              <div className="relative">
                <MapPin className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={formData.location}
                  onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                  placeholder="उदा. चांदनी चौक, स्टेशन रोड, बरबीघा"
                  className="w-full pl-8 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder-slate-400 focus:outline-none focus:border-sky-500 text-xs"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-300 mb-1">
                इनाम / पुरस्कार (Optional Reward)
              </label>
              <input
                type="text"
                value={formData.reward}
                onChange={(e) => setFormData(prev => ({ ...prev, reward: e.target.value }))}
                placeholder="उदा. उचित इनाम / ₹500 पुरस्कार"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder-slate-400 focus:outline-none focus:border-sky-500 text-xs"
              />
            </div>
          </div>

          {/* Contact Person Name & Mobile Number (Zero Login required) */}
          <div className="p-3 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-3">
            <h4 className="font-bold text-sky-400 flex items-center space-x-1.5">
              <Phone className="w-3.5 h-3.5" />
              <span>संपर्क विवरण (No Login Required - केवल नाम व नंबर)</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">
                  आपका नाम (Full Name) *
                </label>
                <div className="relative">
                  <User className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={formData.contactName}
                    onChange={(e) => setFormData(prev => ({ ...prev, contactName: e.target.value }))}
                    placeholder="उदा. अमित कुमार"
                    className="w-full pl-8 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-400 text-xs focus:outline-none focus:border-sky-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 mb-1">
                  10 अंकों का मोबाइल नंबर *
                </label>
                <div className="relative">
                  <Phone className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    value={formData.contactPhone}
                    onChange={(e) => setFormData(prev => ({ ...prev, contactPhone: e.target.value.replace(/\D/g, '') }))}
                    placeholder="98XXXXXXXX"
                    className="w-full pl-8 pr-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-400 text-xs focus:outline-none focus:border-sky-500 font-mono"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Photo Upload (Optional) */}
          <div>
            <label className="block font-bold text-slate-300 mb-1">
              फोटो / दस्तावेज़ तस्वीर (Optional Photo)
            </label>
            <div className="flex items-center space-x-2">
              <label className="flex-1 flex items-center justify-center space-x-2 p-2.5 rounded-xl border border-dashed border-slate-700 hover:border-sky-500 cursor-pointer bg-slate-950/60 transition-colors">
                <ImageIcon className="w-4 h-4 text-slate-400" />
                <span className="text-slate-300 text-xs">फोटो चुनें (Max 2MB)</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageFileChange}
                  className="hidden"
                />
              </label>
            </div>

            {imagePreview && (
              <div className="mt-2 relative w-24 h-24 rounded-xl overflow-hidden border border-slate-700">
                <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                <button
                  type="button"
                  onClick={() => {
                    setImagePreview('');
                    setFormData(prev => ({ ...prev, imageUrl: '' }));
                  }}
                  className="absolute top-1 right-1 p-1 rounded-full bg-slate-950/80 text-white"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            )}
          </div>

          {/* Verification Notice */}
          <div className="p-3 rounded-xl bg-sky-950/30 border border-sky-800/40 text-[11px] text-slate-300 flex items-start space-x-2">
            <ShieldCheck className="w-4 h-4 text-sky-400 flex-shrink-0 mt-0.5" />
            <p>
              नागरिक सुरक्षा हेतु आपकी पोस्ट पहले <strong>"प्रतीक्षारत (Pending)"</strong> स्थिति में जाएगी और एडमिन सत्यापन के तुरंत बाद सार्वजनिक बोर्ड पर दिखने लगेगी।
            </p>
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-rose-600 via-amber-600 to-emerald-600 hover:opacity-95 text-white font-black text-xs shadow-lg shadow-rose-900/30 active:scale-98 transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
            >
              <Send className="w-4 h-4" />
              <span>{submitting ? 'पोस्ट दर्ज हो रही है...' : 'सूचना पोस्ट करें (Submit Alert)'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
