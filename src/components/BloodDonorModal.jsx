import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Droplet, X, User, Phone, MapPin, CheckCircle2 } from 'lucide-react';

export const BloodDonorModal = ({ isOpen, onClose }) => {
  const { addBloodDonor, userAuth } = useApp();

  const [formData, setFormData] = useState(() => ({
    name: userAuth?.isLoggedIn && userAuth?.user?.name ? userAuth.user.name : '',
    bloodGroup: 'O+',
    phone: userAuth?.isLoggedIn && userAuth?.user?.phone ? userAuth.user.phone : '',
    area: userAuth?.isLoggedIn && userAuth?.user?.locality ? userAuth.user.locality : '',
    lastDonated: 'Never / New Donor (नया रक्तदाता)',
    availability: 'Available (तत्काल उपलब्ध)'
  }));

  const [submitting, setSubmitting] = useState(false);

  if (!isOpen) return null;

  const bloodGroups = ['A+', 'B+', 'O+', 'AB+', 'A-', 'B-', 'O-', 'AB-'];

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim() || !formData.area.trim()) {
      alert("कृपया नाम, मोबाइल नंबर और मोहल्ला/पता दर्ज करें।");
      return;
    }

    setSubmitting(true);
    try {
      await addBloodDonor({
        name: formData.name.trim(),
        bloodGroup: formData.bloodGroup,
        phone: formData.phone.trim(),
        area: formData.area.trim(),
        lastDonated: formData.lastDonated,
        availability: formData.availability
      });
      onClose();
    } catch (err) {
      alert("पंजीकरण में त्रुटि: " + err.message);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in">
      <div 
        className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-5 shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center space-x-2.5 mb-4">
          <div className="p-2.5 rounded-2xl bg-red-500/20 text-red-500 border border-red-500/30">
            <Droplet className="w-6 h-6 fill-red-500" />
          </div>
          <div>
            <h3 className="text-base font-black text-white">
              रक्तदाता बनें (Register as Blood Donor)
            </h3>
            <p className="text-xs text-slate-400">
              शेखपुरा में आपातकाल में किसी की जान बचाने में मदद करें
            </p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5">
          {/* Blood Group Selector */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1.5">
              Blood Group (रक्त समूह) *
            </label>
            <div className="grid grid-cols-4 gap-2">
              {bloodGroups.map((bg) => (
                <button
                  type="button"
                  key={bg}
                  onClick={() => setFormData({ ...formData, bloodGroup: bg })}
                  className={`py-2 rounded-xl text-xs font-black transition-all border ${
                    formData.bloodGroup === bg
                      ? 'bg-red-600 text-white border-red-500 shadow-md shadow-red-600/30'
                      : 'bg-slate-800/80 text-slate-300 border-slate-700 hover:bg-slate-700'
                  }`}
                >
                  {bg}
                </button>
              ))}
            </div>
          </div>

          {/* Name */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">
              Donor Full Name (आपका पूरा नाम) *
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="उदा. राहुल कुमार"
                className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs sm:text-sm focus:border-red-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Phone */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">
              Mobile Number (कॉल / WhatsApp नंबर) *
            </label>
            <div className="relative">
              <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="tel"
                required
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                placeholder="उदा. 9835123456"
                className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs sm:text-sm focus:border-red-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Area / Ward */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">
              Area / Ward / Landmark (मोहल्ला / वार्ड) *
            </label>
            <div className="relative">
              <MapPin className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                required
                value={formData.area}
                onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                placeholder="उदा. गिरिहिंडा चौक, शेखपुरा या बरबीघा"
                className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs sm:text-sm focus:border-red-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Last Donated */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">
              Last Donated (पिछला रक्तदान)
            </label>
            <select
              value={formData.lastDonated}
              onChange={(e) => setFormData({ ...formData, lastDonated: e.target.value })}
              className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs focus:border-red-500 focus:outline-none"
            >
              <option value="Never / New Donor (नया रक्तदाता)">Never / New Donor (नया रक्तदाता)</option>
              <option value="More than 3 months ago (3+ माह पहले)">More than 3 months ago (3+ माह पहले)</option>
              <option value="More than 6 months ago (6+ माह पहले)">More than 6 months ago (6+ माह पहले)</option>
              <option value="Recently within 3 months (हाल ही में)">Recently within 3 months (हाल ही में)</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="w-full mt-2 py-3 rounded-2xl bg-red-600 hover:bg-red-500 text-white font-bold text-sm transition-all shadow-lg shadow-red-600/30 active:scale-98 disabled:opacity-50"
          >
            {submitting ? 'पंजीकृत हो रहा है...' : 'रक्तदाता सूची में जुड़ें (Submit Registration)'}
          </button>
        </form>
      </div>
    </div>
  );
};
