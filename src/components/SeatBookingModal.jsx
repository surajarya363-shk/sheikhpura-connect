import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import { getISTDateString, getTomorrowISTDateString } from '../utils/istDate';
import { 
  Bus, 
  X, 
  Check, 
  MapPin, 
  Clock, 
  User, 
  Phone, 
  CreditCard, 
  AlertCircle, 
  Sparkles,
  Calendar,
  ShieldCheck
} from 'lucide-react';

export const SeatBookingModal = ({ bus, onClose, initialDate }) => {
  const { createBooking, bookings, userAuth, setShowUserAuthModal, language, t } = useApp();

  const todayIST = getISTDateString();
  const tomorrowIST = getTomorrowISTDateString();

  const [journeyDate, setJourneyDate] = useState(() => initialDate || todayIST);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [passengerName, setPassengerName] = useState(() => {
    return userAuth?.isLoggedIn && userAuth?.user?.name ? userAuth.user.name : '';
  });
  const [passengerPhone, setPassengerPhone] = useState(() => {
    return userAuth?.isLoggedIn && userAuth?.user?.phone ? userAuth.user.phone : '';
  });
  const [boardingPoint, setBoardingPoint] = useState(bus?.boardingPoints?.[0] || 'Sheikhpura Bus Stand');
  const [paymentMode, setPaymentMode] = useState('UPI / QR Code');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  if (!bus) return null;

  const totalSeats = bus.totalSeats || 36;

  // Calculate booked seats specifically for the selected journey date
  const bookedSeatsForDate = useMemo(() => {
    const seatsFromBookings = (bookings || [])
      .filter(b => b.busId === bus.id && b.journeyDate === journeyDate && b.status !== 'Cancelled')
      .flatMap(b => b.seats || []);

    const baseSeats = (journeyDate === todayIST) ? (bus.bookedSeats || []) : [];
    const blockedSeats = bus.blockedSeats || [];
    return Array.from(new Set([...baseSeats, ...blockedSeats, ...seatsFromBookings]));
  }, [bus, journeyDate, bookings, todayIST]);

  // Toggle seat selection
  const toggleSeat = (seatNum) => {
    if (bookedSeatsForDate.includes(seatNum)) return; // already booked

    if (selectedSeats.includes(seatNum)) {
      setSelectedSeats(prev => prev.filter(s => s !== seatNum));
    } else {
      if (selectedSeats.length >= 6) {
        alert("आप एक बार में अधिकतम 6 सीटें बुक कर सकते हैं।");
        return;
      }
      setSelectedSeats(prev => [...prev, seatNum].sort((a, b) => a - b));
    }
  };

  const handleDateChange = (newDate) => {
    setJourneyDate(newDate);
    // Filter out any currently selected seats that are already booked on the new date
    setSelectedSeats([]);
  };

  const totalFare = selectedSeats.length * bus.price;

  const handleBookingSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage(null);

    if (selectedSeats.length === 0) {
      setErrorMessage("कृपया बस लेआउट से कम से कम एक सीट चुनें।");
      return;
    }

    if (!passengerName.trim()) {
      setErrorMessage("कृपया यात्री का पूरा नाम दर्ज करें।");
      return;
    }

    if (!passengerPhone.trim() || passengerPhone.trim().length < 10) {
      setErrorMessage("कृपया 10 अंकों का वैध मोबाइल नंबर दर्ज करें।");
      return;
    }

    setIsSubmitting(true);
    try {
      await createBooking({
        busId: bus.id,
        seats: selectedSeats,
        passengerName: passengerName.trim(),
        passengerPhone: passengerPhone.trim(),
        boardingPoint,
        paymentMode,
        journeyDate
      });
      onClose();
    } catch (err) {
      setErrorMessage(err.message || "बुकिंग में त्रुटि हुई।");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Generate seat grid: 4 seats per row (Left 2, Aisle, Right 2)
  const rows = Math.ceil(totalSeats / 4);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in overflow-y-auto">
      <div 
        className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl flex flex-col max-h-[92vh] overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 bg-gradient-to-r from-sky-950/80 via-slate-900 to-slate-900 border-b border-slate-800 flex items-center justify-between shrink-0">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
              <Bus className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-black text-white">{bus.name}</h2>
              <p className="text-xs text-slate-300">
                {bus.from} ➔ {bus.to} • <span className="text-amber-400 font-bold">₹{bus.price}/seat</span>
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

        {/* Modal Body */}
        <form onSubmit={handleBookingSubmit} className="p-4 overflow-y-auto space-y-4 flex-1 pb-8">
          {/* Error notice if any */}
          {errorMessage && (
            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center space-x-2">
              <AlertCircle className="w-4 h-4 flex-shrink-0 text-rose-400" />
              <span>{errorMessage}</span>
            </div>
          )}

          {/* Date Selector Row */}
          <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800/90 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-300 flex items-center space-x-1.5">
                <Calendar className="w-4 h-4 text-amber-400" />
                <span>यात्रा की तिथि (Journey Date):</span>
              </span>
              <span className="text-[11px] font-mono text-amber-400 font-bold">
                {journeyDate}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleDateChange(todayIST)}
                className={`py-2 px-2.5 rounded-xl text-xs font-black transition-all border ${
                  journeyDate === todayIST
                    ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md shadow-amber-500/20'
                    : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
                }`}
              >
                आज (Today)
              </button>
              <button
                type="button"
                onClick={() => handleDateChange(tomorrowIST)}
                className={`py-2 px-2.5 rounded-xl text-xs font-black transition-all border ${
                  journeyDate === tomorrowIST
                    ? 'bg-amber-500 text-slate-950 border-amber-400 shadow-md shadow-amber-500/20'
                    : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
                }`}
              >
                कल (Tomorrow)
              </button>
              <input
                type="date"
                value={journeyDate}
                min={todayIST}
                onChange={(e) => handleDateChange(e.target.value)}
                className="py-1.5 px-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs font-semibold focus:border-amber-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Seat Status Legend - High Contrast */}
          <div className="grid grid-cols-3 gap-2 p-2.5 rounded-xl bg-slate-950 border border-slate-800 text-[11px]">
            <div className="flex items-center justify-center space-x-1.5">
              <div className="w-4 h-4 rounded bg-slate-800 border border-slate-600"></div>
              <span className="text-slate-300 font-medium">उपलब्ध (Free)</span>
            </div>
            <div className="flex items-center justify-center space-x-1.5">
              <div className="w-4 h-4 rounded bg-emerald-600 border border-emerald-400 shadow-sm shadow-emerald-500/50"></div>
              <span className="text-emerald-400 font-black">चुनी हुई (Chosen)</span>
            </div>
            <div className="flex items-center justify-center space-x-1.5">
              <div className="w-4 h-4 rounded bg-rose-600/90 border border-rose-500 text-white flex items-center justify-center text-[10px] font-black">✕</div>
              <span className="text-rose-400 font-bold">आरक्षित (Booked)</span>
            </div>
          </div>

          {/* Bus Interactive Layout */}
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 shadow-inner">
            {/* Driver Cabin Row */}
            <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-800 text-slate-400 text-xs px-2">
              <div className="flex items-center space-x-1 text-[11px] text-slate-400">
                <span>🚪 प्रवेश द्वार (Entry)</span>
              </div>
              <div className="flex items-center space-x-1 text-slate-300 font-bold">
                <span>ड्राइवर केबिन</span>
                <span className="p-1 rounded-md bg-slate-800 text-amber-400">🚌</span>
              </div>
            </div>

            {/* Visual Seat Rows (2x2 layout with center aisle) */}
            <div className="space-y-2">
              {Array.from({ length: rows }).map((_, rIdx) => {
                const s1 = rIdx * 4 + 1;
                const s2 = rIdx * 4 + 2;
                const s3 = rIdx * 4 + 3;
                const s4 = rIdx * 4 + 4;

                const renderSeatBtn = (seatNum) => {
                  if (seatNum > totalSeats) return <div key={seatNum} className="w-10 h-10"></div>;

                  const isBooked = bookedSeatsForDate.includes(seatNum);
                  const isSelected = selectedSeats.includes(seatNum);

                  return (
                    <button
                      type="button"
                      key={seatNum}
                      disabled={isBooked}
                      onClick={() => toggleSeat(seatNum)}
                      className={`w-10 h-10 sm:w-11 sm:h-11 rounded-xl text-xs font-bold transition-all relative flex flex-col items-center justify-center border select-none ${
                        isBooked
                          ? 'bg-rose-950/70 border-rose-800 text-rose-300 cursor-not-allowed font-black opacity-80'
                          : isSelected
                          ? 'bg-emerald-600 border-emerald-400 text-white shadow-lg shadow-emerald-600/40 scale-105 font-black'
                          : 'bg-slate-800 hover:bg-slate-750 border-slate-700 text-slate-200 hover:border-slate-500 active:scale-95'
                      }`}
                      title={isBooked ? `सीट ${seatNum} पहले से बुक है` : `सीट ${seatNum}`}
                    >
                      <span className="leading-none">{seatNum}</span>
                      {isSelected && (
                        <Check className="w-3 h-3 text-white absolute bottom-1" />
                      )}
                      {isBooked && (
                        <span className="text-[9px] text-rose-400 font-bold leading-none mt-0.5">✕</span>
                      )}
                    </button>
                  );
                };

                return (
                  <div key={rIdx} className="flex items-center justify-between px-1">
                    {/* Left 2 Seats */}
                    <div className="flex space-x-2">
                      {renderSeatBtn(s1)}
                      {renderSeatBtn(s2)}
                    </div>

                    {/* Aisle */}
                    <div className="text-[10px] text-slate-500 uppercase tracking-widest font-mono">
                      रास्ता
                    </div>

                    {/* Right 2 Seats */}
                    <div className="flex space-x-2">
                      {renderSeatBtn(s3)}
                      {renderSeatBtn(s4)}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Selected Seat Summary Pill */}
          <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs">
            <div>
              <span className="text-slate-400">चयनित सीटें (Selected Seats):</span>
              <p className="font-bold text-white mt-0.5">
                {selectedSeats.length > 0 ? (
                  selectedSeats.map(s => `Seat ${s}`).join(', ')
                ) : (
                  <span className="text-amber-400 font-normal">कृपया ऊपर लेआउट से सीट चुनें</span>
                )}
              </p>
            </div>
            <div className="text-right">
              <span className="text-slate-400">कुल किराया:</span>
              <p className="text-base font-black text-emerald-400">₹{totalFare}</p>
            </div>
          </div>

          {/* Passenger Information Form */}
          <div className="space-y-3 pt-1">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
                यात्री विवरण (Passenger Details)
              </h3>
              {userAuth?.isLoggedIn ? (
                <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20 flex items-center space-x-1">
                  <span>✓ नागरिक खाता लिंक है</span>
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => setShowUserAuthModal(true)}
                  className="text-[10px] text-sky-400 hover:text-sky-300 font-bold underline"
                >
                  नागरिक लॉगिन करें
                </button>
              )}
            </div>

            {/* Passenger Name */}
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                Full Name (यात्री का नाम) *
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={passengerName}
                  onChange={(e) => setPassengerName(e.target.value)}
                  placeholder="उदा. राहुल कुमार शर्मा"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs sm:text-sm focus:border-sky-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Mobile Number */}
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                Mobile Number (व्हाट्सएप / कॉल नंबर) *
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="tel"
                  required
                  value={passengerPhone}
                  onChange={(e) => setPassengerPhone(e.target.value)}
                  placeholder="उदा. 9835123456"
                  className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs sm:text-sm focus:border-sky-500 focus:outline-none"
                />
              </div>
            </div>

            {/* Boarding Point */}
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                Boarding Point (चढ़ने का स्थान)
              </label>
              <select
                value={boardingPoint}
                onChange={(e) => setBoardingPoint(e.target.value)}
                className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs sm:text-sm focus:border-sky-500 focus:outline-none"
              >
                {bus.boardingPoints?.map((bp, i) => (
                  <option key={i} value={bp}>{bp}</option>
                )) || <option value="Sheikhpura Main Bus Stand">Sheikhpura Main Bus Stand</option>}
              </select>
            </div>

            {/* Payment Mode */}
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                Payment Option (भुगतान विधि)
              </label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setPaymentMode('UPI / QR Code')}
                  className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all ${
                    paymentMode === 'UPI / QR Code'
                      ? 'bg-sky-600/30 text-sky-300 border-sky-500 font-black'
                      : 'bg-slate-950 text-slate-400 border-slate-800'
                  }`}
                >
                  ⚡ Pay via UPI / QR
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMode('Pay on Boarding (Cash)')}
                  className={`py-2 px-3 rounded-xl text-xs font-bold border transition-all ${
                    paymentMode === 'Pay on Boarding (Cash)'
                      ? 'bg-sky-600/30 text-sky-300 border-sky-500 font-black'
                      : 'bg-slate-950 text-slate-400 border-slate-800'
                  }`}
                >
                  💵 Cash on Boarding
                </button>
              </div>
            </div>
          </div>

          {/* Confirm Button - Disabled with clear message when 0 seats selected */}
          <div className="pt-2">
            <button
              type="submit"
              disabled={isSubmitting || selectedSeats.length === 0}
              className={`w-full py-3.5 rounded-2xl font-extrabold text-sm sm:text-base transition-all shadow-xl active:scale-98 flex items-center justify-center space-x-2 ${
                selectedSeats.length === 0
                  ? 'bg-slate-800 text-slate-500 cursor-not-allowed border border-slate-700'
                  : 'bg-gradient-to-r from-emerald-600 to-sky-600 hover:from-emerald-500 hover:to-sky-500 text-white shadow-emerald-600/30'
              }`}
            >
              <span>
                {selectedSeats.length === 0
                  ? 'कृपया पहले सीट चुनें (Select Seat)'
                  : isSubmitting
                  ? 'बुकिंग प्रोसेस हो रही है...'
                  : `बुकिंग कन्फर्म करें (₹${totalFare})`}
              </span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
