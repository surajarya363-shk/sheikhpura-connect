import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Car, 
  Search, 
  PhoneCall, 
  Share2, 
  Star, 
  MapPin, 
  ShieldCheck, 
  CheckCircle2, 
  MessageCircle, 
  X, 
  Users, 
  Clock, 
  Compass, 
  Award, 
  Sparkles, 
  ThumbsUp,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

export const LocalVehicles = () => {
  const { vehicles, showVehicleRatings, rateVehicle, language, t } = useApp();
  const [selectedType, setSelectedType] = useState('all'); // all, erickshaw, auto, car5, car7
  const [searchQuery, setSearchQuery] = useState('');
  const [ratingTargetVehicle, setRatingTargetVehicle] = useState(null);
  const [expandedReviewsVehicleId, setExpandedReviewsVehicleId] = useState(null);

  // Rating Modal Form State
  const [userRating, setUserRating] = useState(5);
  const [passengerName, setPassengerName] = useState('');
  const [passengerPhone, setPassengerPhone] = useState('');
  const [userComment, setUserComment] = useState('');
  const [submittingRating, setSubmittingRating] = useState(false);

  const vehicleTypes = [
    { id: 'all', label: language === 'hi' ? 'सभी गाड़ियाँ' : 'All Vehicles', count: (vehicles || []).length },
    { id: 'erickshaw', label: language === 'hi' ? '🛺 ई-रिक्शा (टोटो)' : '🛺 E-Rickshaw', count: (vehicles || []).filter(v => v.vehicleType === 'erickshaw').length },
    { id: 'auto', label: language === 'hi' ? '🛺 ऑटो रिक्शा' : '🛺 Auto Rickshaw', count: (vehicles || []).filter(v => v.vehicleType === 'auto').length },
    { id: 'car5', label: language === 'hi' ? '🚗 कार (5 सीटर)' : '🚗 Car (5-Seater)', count: (vehicles || []).filter(v => v.vehicleType === 'car5').length },
    { id: 'car7', label: language === 'hi' ? '🚙 7-सीटर SUV' : '🚙 7-Seater SUV', count: (vehicles || []).filter(v => v.vehicleType === 'car7').length }
  ];

  const q = searchQuery.trim().toLowerCase();

  const filteredVehicles = (vehicles || []).filter(item => {
    const matchesType = selectedType === 'all' || item.vehicleType === selectedType;
    const matchesSearch = !q ||
      item.driverName.toLowerCase().includes(q) ||
      item.vehicleName.toLowerCase().includes(q) ||
      item.vehicleNumber.toLowerCase().includes(q) ||
      item.baseLocation.toLowerCase().includes(q) ||
      item.operationalRoutes.toLowerCase().includes(q);

    return matchesType && matchesSearch;
  });

  const getVehicleTypeBadge = (type) => {
    switch (type) {
      case 'erickshaw':
        return (
          <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-black uppercase flex items-center space-x-1">
            <span>🛺 ई-रिक्शा / टोटो</span>
          </span>
        );
      case 'auto':
        return (
          <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 text-[10px] font-black uppercase flex items-center space-x-1">
            <span>🛺 ऑटो रिक्शा</span>
          </span>
        );
      case 'car5':
        return (
          <span className="px-2.5 py-0.5 rounded-full bg-sky-500/20 text-sky-300 border border-sky-500/30 text-[10px] font-black uppercase flex items-center space-x-1">
            <span>🚗 5-सीटर कार</span>
          </span>
        );
      case 'car7':
        return (
          <span className="px-2.5 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-[10px] font-black uppercase flex items-center space-x-1">
            <span>🚙 7-सीटर SUV</span>
          </span>
        );
      default:
        return (
          <span className="px-2.5 py-0.5 rounded-full bg-slate-800 text-slate-300 text-[10px] font-black uppercase">
            वाहन
          </span>
        );
    }
  };

  const handleWhatsAppBooking = (vehicle) => {
    const text = `🚖 *शेखपुरा सवारी & कैब बुकिंग अनुरोध*\n\n` +
      `नमस्ते *${vehicle.driverName}* जी,\n` +
      `मुझे आपकी गाड़ी *${vehicle.vehicleName}* (${vehicle.vehicleNumber}) बुक करने हेतु संपर्क करना है।\n\n` +
      `📍 मेरा पिकअप स्थान: \n` +
      `🏁 गंतव्य (Destination): \n` +
      `📅 यात्रा तारीख व समय: \n\n` +
      `कृपया उपलब्धता एवं भाड़ा बताएं। धन्यवाद!\n` +
      `👉 https://sheikhpura.vercel.app/`;

    const cleanPhone = (vehicle.whatsapp || vehicle.phone).replace(/[^0-9]/g, '');
    const phoneWithCountry = cleanPhone.startsWith('91') ? cleanPhone : `91${cleanPhone}`;
    window.open(`https://wa.me/${phoneWithCountry}?text=${encodeURIComponent(text)}`, '_blank');
  };

  const handleShareVehicle = (vehicle) => {
    const text = `🚖 *शेखपुरा गाड़ी / कैब ड्राइवर संपर्क*\n\n` +
      `🚗 वाहन: *${vehicle.vehicleName}* (${vehicle.vehicleNumber})\n` +
      `👤 ड्राइवर: *${vehicle.driverName}*\n` +
      `📞 संपर्क: ${vehicle.phone}\n` +
      `📍 स्टैंड: ${vehicle.baseLocation}\n` +
      `🛣️ रूट: ${vehicle.operationalRoutes}\n` +
      `💰 किराया: ${vehicle.fareDetails}\n` +
      (showVehicleRatings && vehicle.rating ? `⭐ रेटिंग: ${vehicle.rating} / 5 (${vehicle.ratingCount || 0} रिव्यू)\n` : '') +
      `\n📲 शेखपुरा कनेक्ट ऐप पर देखें व बुक करें:\n👉 https://sheikhpura.vercel.app/`;

    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
  };

  const openRatingModal = (vehicle) => {
    setRatingTargetVehicle(vehicle);
    setUserRating(5);
    setPassengerName('');
    setPassengerPhone('');
    setUserComment('');
  };

  const handleSubmitRating = async (e) => {
    e.preventDefault();
    if (!ratingTargetVehicle) return;

    setSubmittingRating(true);
    try {
      await rateVehicle(ratingTargetVehicle.id, {
        rating: userRating,
        comment: userComment.trim(),
        userName: passengerName.trim(),
        userPhone: passengerPhone.trim()
      });
      setRatingTargetVehicle(null);
    } catch (err) {
      alert("रेटिंग सबमिट करने में त्रुटि: " + err.message);
    } finally {
      setSubmittingRating(false);
    }
  };

  const getRatingLabel = (stars) => {
    switch (stars) {
      case 5: return '🌟 शानदार व अत्यंत भरोसेमंद (5/5)';
      case 4: return '👍 बहुत अच्छा सफर (4/5)';
      case 3: return '👌 ठीक-ठाक (3/5)';
      case 2: return '👎 असंतोषजनक (2/5)';
      case 1: return '⚠️ बहुत खराब अनुभव (1/5)';
      default: return '';
    }
  };

  return (
    <div className="space-y-4 pb-28 px-4 pt-2 max-w-4xl mx-auto">
      {/* Header Banner */}
      <div className="rounded-3xl bg-gradient-to-br from-emerald-950/60 via-slate-900 to-sky-950/50 p-4 sm:p-5 border border-emerald-500/30 shadow-xl relative overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="flex items-center space-x-2 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Compass className="w-4 h-4 text-emerald-400" />
              <span>Local Cabs & Rides • सवारी & गाड़ी बुकिंग</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-black text-white">
              शेखपुरा लोकल सवारी & प्राइवेट कैब बुकिंग
            </h1>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
              ई-रिक्शा (टोटो), ऑटो, 5-सीटर कार एवं 7-सीटर एसयूवी की सीधी बुकिंग। सत्यापित ड्राइवर, उचित किराया व यात्रियों द्वारा रेटिंग।
            </p>
          </div>

          <div className="flex items-center space-x-2 flex-shrink-0">
            <span className="px-3 py-1.5 rounded-2xl bg-slate-950/80 border border-slate-700 text-xs font-bold text-slate-300 flex items-center space-x-1.5 shadow-md">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>सत्यापित चालक</span>
            </span>
          </div>
        </div>

        {/* Quick Search Input */}
        <div className="mt-4 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={language === 'hi' ? "खोजें: ड्राइवर का नाम, टोटो, पटना, स्कॉर्पियो, चांदनी चौक, बरबीघा..." : "Search: Driver, E-Rickshaw, Patna, Scorpio, Barbigha..."}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950/90 border border-slate-700 text-white placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:border-emerald-500 shadow-inner"
          />
        </div>
      </div>

      {/* 100% Direct Driver Booking Notice (0% Middleman / Emergency Ready) */}
      <div className="rounded-2xl bg-gradient-to-r from-amber-950/50 via-slate-900 to-emerald-950/40 border border-amber-500/40 p-3.5 sm:p-4 text-xs text-amber-200/90 flex items-start space-x-3 shadow-lg">
        <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30 flex-shrink-0 mt-0.5">
          <PhoneCall className="w-5 h-5 text-amber-400 animate-pulse" />
        </div>
        <div className="space-y-1">
          <div className="flex items-center space-x-2 flex-wrap">
            <h3 className="font-black text-amber-300 text-sm">
              📞 100% डायरेक्ट ड्राइवर संपर्क (Direct Citizen-to-Driver)
            </h3>
            <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold">
              0% कमीशन • कोई बिचौलिया नहीं
            </span>
          </div>
          <p className="text-slate-300 text-[11px] leading-relaxed">
            इमरजेंसी, अस्पताल या सफर में <strong>सीधे नीचे दिए गए ड्राइवर के मोबाइल या WhatsApp पर कॉल करके</strong> गाड़ी तय करें। भाड़ा व समय सीधे ड्राइवर से तय होता है—इसमें ऐप एडमिन की कोई मध्यस्थता या कमीशन नहीं है।
          </p>
        </div>
      </div>

      {/* Filter Tabs / Pills */}
      <div className="flex space-x-2 overflow-x-auto pb-1 scrollbar-none">
        {vehicleTypes.map((type) => (
          <button
            key={type.id}
            onClick={() => setSelectedType(type.id)}
            className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all border flex items-center space-x-1.5 ${
              selectedType === type.id
                ? 'bg-emerald-600 text-white border-emerald-500 shadow-md shadow-emerald-600/30'
                : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
            }`}
          >
            <span>{type.label}</span>
            <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
              selectedType === type.id ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-400'
            }`}>
              {type.count}
            </span>
          </button>
        ))}
      </div>

      {/* Vehicles Feed */}
      <div className="space-y-4">
        {filteredVehicles.length === 0 ? (
          <div className="text-center py-12 bg-slate-900/60 rounded-3xl border border-slate-800 p-6">
            <Car className="w-10 h-10 text-slate-600 mx-auto mb-2" />
            <h3 className="text-sm font-bold text-white">कोई वाहन या ड्राइवर नहीं मिला</h3>
            <p className="text-xs text-slate-400 mt-1">
              कृपया दूसरा शब्द खोजें या ऊपर फ़िल्टर बदलकर सभी गाड़ियाँ देखें।
            </p>
          </div>
        ) : (
          filteredVehicles.map((vehicle) => {
            const hasReviews = vehicle.reviews && vehicle.reviews.length > 0;
            const isReviewsExpanded = expandedReviewsVehicleId === vehicle.id;

            return (
              <article
                key={vehicle.id}
                className="rounded-3xl bg-slate-900/90 border border-slate-800 p-4 sm:p-5 shadow-xl hover:border-emerald-500/40 transition-all flex flex-col justify-between"
              >
                <div>
                  {/* Top Badges Row */}
                  <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
                    <div className="flex items-center flex-wrap gap-1.5">
                      {getVehicleTypeBadge(vehicle.vehicleType)}
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700 flex items-center space-x-1">
                        <Users className="w-3 h-3 text-sky-400" />
                        <span>{vehicle.seatingCapacity}</span>
                      </span>
                      {vehicle.badge && (
                        <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30 flex items-center space-x-0.5">
                          <Sparkles className="w-2.5 h-2.5 text-amber-400" />
                          <span>{vehicle.badge}</span>
                        </span>
                      )}
                    </div>

                    {/* Availability Tag */}
                    <span className={`text-[11px] font-black px-2.5 py-0.5 rounded-full border flex items-center space-x-1 ${
                      vehicle.isAvailable !== false
                        ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30'
                        : 'bg-rose-500/15 text-rose-300 border-rose-500/30'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        vehicle.isAvailable !== false ? 'bg-emerald-400 animate-pulse' : 'bg-rose-400'
                      }`}></span>
                      <span>{vehicle.isAvailable !== false ? 'ऑन ड्यूटी / उपलब्ध' : 'व्यस्त / अनअवेलेबल'}</span>
                    </span>
                  </div>

                  {/* Driver & Vehicle Details Header */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start space-x-3">
                      {/* Driver Avatar */}
                      <div className="relative flex-shrink-0">
                        {vehicle.driverPhoto ? (
                          <img
                            src={vehicle.driverPhoto}
                            alt={vehicle.driverName}
                            className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl object-cover bg-slate-800 border-2 border-slate-700"
                          />
                        ) : (
                          <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-gradient-to-br from-emerald-600 to-sky-700 flex items-center justify-center text-white font-black text-lg shadow-md">
                            {vehicle.driverName.charAt(0)}
                          </div>
                        )}
                        {vehicle.verified && (
                          <div className="absolute -bottom-1 -right-1 p-0.5 bg-slate-900 rounded-full" title="सत्यापित ड्राइवर">
                            <CheckCircle2 className="w-4 h-4 text-emerald-400 fill-emerald-950" />
                          </div>
                        )}
                      </div>

                      {/* Driver Name & Vehicle Model */}
                      <div>
                        <div className="flex items-center space-x-1.5">
                          <h3 className="text-base sm:text-lg font-black text-white leading-tight">
                            {vehicle.driverName}
                          </h3>
                        </div>
                        <p className="text-xs sm:text-sm font-bold text-sky-300 mt-0.5">
                          {vehicle.vehicleName}
                        </p>
                        <p className="text-[11px] font-mono font-bold text-amber-300/90 mt-0.5">
                          गाड़ी नं: {vehicle.vehicleNumber}
                        </p>
                      </div>
                    </div>

                    {/* Rating Section (Visible ONLY when showVehicleRatings !== false) */}
                    {showVehicleRatings !== false && (
                      <div className="flex flex-col items-end">
                        <div className="flex items-center space-x-1 px-2.5 py-1 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-300 shadow-sm">
                          <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                          <span className="text-xs font-black">{vehicle.rating || 5.0}</span>
                          <span className="text-[10px] text-slate-400">({vehicle.ratingCount || 0})</span>
                        </div>
                        <span className="text-[10px] text-emerald-400 font-bold mt-1 flex items-center space-x-0.5">
                          <ThumbsUp className="w-2.5 h-2.5" />
                          <span>भरोसेमंद</span>
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Quick Direct Numbers Bar */}
                  <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2 bg-slate-950/80 p-2.5 rounded-2xl border border-slate-800/80 text-xs">
                    <div className="flex items-center space-x-2">
                      <span className="text-slate-400 text-[11px] font-semibold">📞 सीधा फोन:</span>
                      <a 
                        href={`tel:${vehicle.phone}`} 
                        className="font-black text-emerald-400 hover:text-emerald-300 underline underline-offset-2 flex items-center space-x-1"
                      >
                        <span>{vehicle.phone}</span>
                      </a>
                    </div>
                    <div className="flex items-center space-x-2">
                      <span className="text-slate-400 text-[11px] font-semibold">💬 WhatsApp:</span>
                      <button 
                        onClick={() => handleWhatsAppBooking(vehicle)}
                        className="font-bold text-emerald-300 hover:text-white underline underline-offset-2 flex items-center space-x-1"
                      >
                        <span>{vehicle.whatsapp || vehicle.phone}</span>
                      </button>
                    </div>
                  </div>

                  {/* Route & Stand Information */}
                  <div className="mt-2.5 space-y-2 bg-slate-950/60 p-3 rounded-2xl border border-slate-800/80 text-xs">
                    <div className="flex items-start space-x-2 text-slate-300">
                      <MapPin className="w-3.5 h-3.5 text-rose-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="text-slate-400 text-[11px] block">मुख्य स्टैंड / बेस:</span>
                        <span className="font-semibold text-white">{vehicle.baseLocation}</span>
                      </div>
                    </div>

                    <div className="flex items-start space-x-2 text-slate-300 pt-1 border-t border-slate-800/60">
                      <Compass className="w-3.5 h-3.5 text-sky-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="text-slate-400 text-[11px] block">संचालन रूट (Operational Routes):</span>
                        <span className="font-semibold text-sky-200">{vehicle.operationalRoutes}</span>
                      </div>
                    </div>

                    <div className="flex items-start space-x-2 text-slate-300 pt-1 border-t border-slate-800/60">
                      <Clock className="w-3.5 h-3.5 text-amber-400 flex-shrink-0 mt-0.5" />
                      <div>
                        <span className="text-slate-400 text-[11px] block">किराया विवरण (Fare Guide):</span>
                        <span className="font-bold text-emerald-300">{vehicle.fareDetails}</span>
                      </div>
                    </div>
                  </div>

                  {/* Customer Reviews Section (if ratings allowed and reviews exist) */}
                  {showVehicleRatings !== false && hasReviews && (
                    <div className="mt-3 pt-2">
                      <button
                        onClick={() => setExpandedReviewsVehicleId(isReviewsExpanded ? null : vehicle.id)}
                        className="text-xs text-sky-400 hover:text-sky-300 font-bold flex items-center space-x-1"
                      >
                        <span>यात्रियों की समीक्षाएं ({vehicle.reviews.length})</span>
                        {isReviewsExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                      </button>

                      {isReviewsExpanded && (
                        <div className="mt-2 space-y-2 bg-slate-950/40 p-2.5 rounded-xl border border-slate-800/60 animate-in fade-in">
                          {vehicle.reviews.map((rev) => (
                            <div key={rev.id} className="text-xs border-b border-slate-800/60 pb-1.5 last:border-b-0 last:pb-0">
                              <div className="flex items-center justify-between text-[11px]">
                                <span className="font-bold text-slate-200">{rev.userName}</span>
                                <div className="flex items-center space-x-1 text-amber-400">
                                  <span>{rev.rating}★</span>
                                  <span className="text-slate-500">• {rev.date}</span>
                                </div>
                              </div>
                              <p className="text-slate-300 text-[11px] mt-0.5 italic">
                                "{rev.comment}"
                              </p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}
                </div>

                {/* Actions: Call Driver, WhatsApp Booking, Rate Driver, Share */}
                <div className="mt-4 pt-3 border-t border-slate-800 flex items-center flex-wrap gap-2">
                  {/* Direct Call Button */}
                  <a
                    href={`tel:${vehicle.phone}`}
                    className="flex-1 flex items-center justify-center space-x-2 py-3 px-3 rounded-2xl bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-white text-xs sm:text-sm font-black shadow-lg shadow-emerald-600/30 active:scale-95 transition-all min-w-[130px]"
                  >
                    <PhoneCall className="w-4 h-4" />
                    <span>सीधे कॉल करें ({vehicle.phone})</span>
                  </a>

                  {/* WhatsApp Booking */}
                  <button
                    onClick={() => handleWhatsAppBooking(vehicle)}
                    className="flex-1 sm:flex-initial flex items-center justify-center space-x-2 py-3 px-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-emerald-300 hover:text-white border border-emerald-500/40 text-xs sm:text-sm font-bold active:scale-95 transition-all shadow-sm min-w-[130px]"
                    title="WhatsApp पर सीधे बात करें"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-400" />
                    <span>WhatsApp पर संपर्क</span>
                  </button>

                  {/* Rate Driver Button */}
                  <button
                    onClick={() => openRatingModal(vehicle)}
                    className="flex items-center space-x-1 py-3 px-2.5 rounded-2xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/40 text-xs font-bold active:scale-95 transition-all shadow-sm"
                    title="ड्राइवर को रेटिंग दें"
                  >
                    <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                    <span>रेटिंग दें</span>
                  </button>

                  {/* Share button */}
                  <button
                    onClick={() => handleShareVehicle(vehicle)}
                    className="p-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 active:scale-95 transition-all"
                    title="शेयर करें"
                  >
                    <Share2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </article>
            );
          })
        )}
      </div>

      {/* ============================================================== */}
      {/* USER RATING & TRUST MODAL */}
      {/* ============================================================== */}
      {ratingTargetVehicle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in">
          <div 
            className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="p-4 bg-gradient-to-r from-amber-950/70 via-slate-900 to-slate-900 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
                  <Star className="w-5 h-5 fill-amber-400" />
                </div>
                <div>
                  <h3 className="text-base font-black text-white">
                    ड्राइवर & गाड़ी को रेटिंग दें
                  </h3>
                  <p className="text-xs text-slate-400">
                    आपकी रेटिंग से अन्य यात्रियों को सही व भरोसेमंद चालक चुनने में मदद मिलती है
                  </p>
                </div>
              </div>
              <button
                onClick={() => setRatingTargetVehicle(null)}
                className="p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmitRating} className="p-4 space-y-4">
              {/* Target Vehicle Preview */}
              <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-black text-white">{ratingTargetVehicle.driverName}</h4>
                  <p className="text-xs text-sky-400">{ratingTargetVehicle.vehicleName} ({ratingTargetVehicle.vehicleNumber})</p>
                </div>
                {getVehicleTypeBadge(ratingTargetVehicle.vehicleType)}
              </div>

              {/* Star Rating Selector */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5 text-center">
                  स्टार रेटिंग चुनें (1 से 5 स्टार) *
                </label>
                <div className="flex items-center justify-center space-x-2 py-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setUserRating(star)}
                      className="p-2 transition-transform active:scale-125 focus:outline-none"
                    >
                      <Star
                        className={`w-8 h-8 transition-colors ${
                          star <= userRating
                            ? 'fill-amber-400 text-amber-400 drop-shadow-[0_0_8px_rgba(251,191,36,0.5)]'
                            : 'text-slate-600 hover:text-amber-400/50'
                        }`}
                      />
                    </button>
                  ))}
                </div>
                <p className="text-center text-xs font-bold text-amber-300 mt-1">
                  {getRatingLabel(userRating)}
                </p>
              </div>

              {/* Passenger Name & Phone */}
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    आपका नाम *
                  </label>
                  <input
                    type="text"
                    required
                    value={passengerName}
                    onChange={(e) => setPassengerName(e.target.value)}
                    placeholder="उदा. अमित कुमार"
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">
                    मोबाइल नंबर
                  </label>
                  <input
                    type="tel"
                    value={passengerPhone}
                    onChange={(e) => setPassengerPhone(e.target.value)}
                    placeholder="उदा. 9835123456"
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>
              </div>

              {/* Feedback Comment */}
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  समीक्षा / अनुभव (Feedback & Comment)
                </label>
                <textarea
                  rows={3}
                  value={userComment}
                  onChange={(e) => setUserComment(e.target.value)}
                  placeholder="ड्राइवर का व्यवहार कैसा था? क्या वे समय पर पहुंचे? क्या ड्राइविंग सुरक्षित थी?..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submittingRating}
                className="w-full py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-sm transition-all shadow-lg shadow-amber-500/25 active:scale-95 disabled:opacity-50"
              >
                {submittingRating ? 'रेटिंग सबमिट हो रही है...' : 'रेटिंग एवं समीक्षा सबमिट करें'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
