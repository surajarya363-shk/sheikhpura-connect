import React, { useState, useEffect } from 'react';
import { Bus, X, Save, DollarSign, Clock, MapPin, Phone, ShieldCheck, Check } from 'lucide-react';

export const EditBusModal = ({ bus, isOpen, onClose, onSave }) => {
  const [formData, setFormData] = useState({
    name: '',
    busNumber: '',
    from: '',
    to: '',
    departureTime: '',
    arrivalTime: '',
    duration: '',
    busType: 'AC Seater 2x2',
    price: 200,
    totalSeats: 36,
    operatorName: '',
    operatorPhone: '',
    boardingPoints: ''
  });

  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (bus) {
      setFormData({
        name: bus.name || '',
        busNumber: bus.busNumber || '',
        from: bus.from || 'Sheikhpura',
        to: bus.to || 'Patna',
        departureTime: bus.departureTime || '08:00 AM',
        arrivalTime: bus.arrivalTime || '11:30 AM',
        duration: bus.duration || '3h 30m',
        busType: bus.busType || 'AC Seater 2x2',
        price: bus.price || 200,
        totalSeats: bus.totalSeats || 36,
        operatorName: bus.operatorName || '',
        operatorPhone: bus.operatorPhone || '',
        boardingPoints: Array.isArray(bus.boardingPoints) ? bus.boardingPoints.join(', ') : (bus.boardingPoints || '')
      });
    }
  }, [bus]);

  if (!isOpen || !bus) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.operatorPhone.trim()) {
      alert("कृपया बस का नाम और ऑपरेटर का फोन नंबर अवश्य भरें।");
      return;
    }

    setSaving(true);
    try {
      const updatedBusData = {
        name: formData.name.trim(),
        busNumber: formData.busNumber.trim(),
        from: formData.from.trim(),
        to: formData.to.trim(),
        departureTime: formData.departureTime.trim(),
        arrivalTime: formData.arrivalTime.trim(),
        duration: formData.duration.trim(),
        busType: formData.busType.trim(),
        price: Number(formData.price),
        totalSeats: Number(formData.totalSeats),
        operatorName: formData.operatorName.trim(),
        operatorPhone: formData.operatorPhone.trim(),
        boardingPoints: formData.boardingPoints
          .split(',')
          .map(p => p.trim())
          .filter(Boolean)
      };

      await onSave(bus.id, updatedBusData);
      onClose();
    } catch (err) {
      alert("अपडेट करने में त्रुटि: " + err.message);
    } finally {
      setSaving(false);
    }
  };

  const busTypeOptions = [
    "AC Seater 2x2",
    "AC Deluxe Pushback",
    "Non-AC Express 2x2",
    "Non-AC Deluxe",
    "AC Sleeper / Seater",
    "Non-AC Regular Seater"
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/85 backdrop-blur-sm animate-in fade-in overflow-y-auto">
      <div 
        className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl p-5 max-h-[92vh] overflow-y-auto shadow-2xl relative my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-800">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
              <Bus className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-black text-white">
                बस विवरण संपादित करें (Edit Bus Details)
              </h3>
              <p className="text-xs text-slate-400">
                {bus.name} ({bus.busNumber || bus.id})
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

        {/* Edit Form */}
        <form onSubmit={handleSubmit} className="space-y-3.5">
          {/* Bus Name & Bus Number */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                बस का नाम (Bus Name) *
              </label>
              <input
                type="text"
                required
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                placeholder="उदा. बाबा ट्रेवल्स"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs sm:text-sm focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                गाड़ी नंबर (Bus Reg. Number) *
              </label>
              <input
                type="text"
                required
                value={formData.busNumber}
                onChange={(e) => setFormData({ ...formData, busNumber: e.target.value })}
                placeholder="BR-52-P-1122"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs sm:text-sm font-mono focus:border-amber-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Route: From & To */}
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                कहाँ से (From Route) *
              </label>
              <input
                type="text"
                required
                value={formData.from}
                onChange={(e) => setFormData({ ...formData, from: e.target.value })}
                placeholder="Sheikhpura"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs sm:text-sm focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                कहाँ तक (To Destination) *
              </label>
              <input
                type="text"
                required
                value={formData.to}
                onChange={(e) => setFormData({ ...formData, to: e.target.value })}
                placeholder="Patna (ISBT Bairiya)"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs sm:text-sm focus:border-amber-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Timings & Duration */}
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                रवानगी (Departure) *
              </label>
              <input
                type="text"
                required
                value={formData.departureTime}
                onChange={(e) => setFormData({ ...formData, departureTime: e.target.value })}
                placeholder="06:00 AM"
                className="w-full px-2.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                आगमन (Arrival) *
              </label>
              <input
                type="text"
                required
                value={formData.arrivalTime}
                onChange={(e) => setFormData({ ...formData, arrivalTime: e.target.value })}
                placeholder="09:30 AM"
                className="w-full px-2.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                समय (Duration)
              </label>
              <input
                type="text"
                value={formData.duration}
                onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                placeholder="3h 30m"
                className="w-full px-2.5 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs focus:border-amber-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Price, Total Seats & Bus Type */}
          <div className="grid grid-cols-3 gap-2">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                किराया (Ticket ₹) *
              </label>
              <input
                type="number"
                required
                min="10"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs sm:text-sm font-bold text-emerald-400 focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                कुल सीटें (Seats) *
              </label>
              <input
                type="number"
                required
                min="10"
                max="60"
                value={formData.totalSeats}
                onChange={(e) => setFormData({ ...formData, totalSeats: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs sm:text-sm font-bold focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                बस प्रकार (Type)
              </label>
              <select
                value={formData.busType}
                onChange={(e) => setFormData({ ...formData, busType: e.target.value })}
                className="w-full px-2 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-[11px] focus:border-amber-500 focus:outline-none"
              >
                {busTypeOptions.map((opt) => (
                  <option key={opt} value={opt}>{opt}</option>
                ))}
              </select>
            </div>
          </div>

          {/* Operator Name & Phone */}
          <div className="grid grid-cols-2 gap-2.5">
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                ऑपरेटर / एजेंसी का नाम
              </label>
              <input
                type="text"
                value={formData.operatorName}
                onChange={(e) => setFormData({ ...formData, operatorName: e.target.value })}
                placeholder="बाबा ट्रेवल्स एजेंसी"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                ऑपरेटर मोबाइल (कॉल / WhatsApp) *
              </label>
              <input
                type="tel"
                required
                value={formData.operatorPhone}
                onChange={(e) => setFormData({ ...formData, operatorPhone: e.target.value })}
                placeholder="9430123456"
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs focus:border-amber-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Boarding Points */}
          <div>
            <label className="block text-xs font-bold text-slate-300 mb-1">
              बोर्डिंग पॉइंट्स (कॉमा से अलग करें)
            </label>
            <input
              type="text"
              value={formData.boardingPoints}
              onChange={(e) => setFormData({ ...formData, boardingPoints: e.target.value })}
              placeholder="उदा. शेखपुरा बस स्टैंड, बरबीघा बाईपास मोड़, सरमेरा"
              className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs sm:text-sm focus:border-amber-500 focus:outline-none"
            />
            <p className="text-[10px] text-slate-500 mt-0.5">
              यात्री सीट बुक करते समय इनमें से अपना बोर्डिंग पॉइंट चुन सकेंगे।
            </p>
          </div>

          {/* Submit Button */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={saving}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-sm transition-all shadow-xl shadow-amber-500/20 active:scale-98 disabled:opacity-50 flex items-center justify-center space-x-2"
            >
              <Save className="w-4 h-4" />
              <span>{saving ? 'सहेजा जा रहा है...' : 'बस विवरण अपडेट करें (Save Changes)'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
