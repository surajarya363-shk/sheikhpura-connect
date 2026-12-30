import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Ticket, 
  Search, 
  X, 
  Phone, 
  Calendar, 
  Clock, 
  MapPin, 
  CheckCircle2, 
  AlertCircle, 
  Users, 
  ExternalLink,
  ChevronRight
} from 'lucide-react';

export const TrackBookingModal = ({ isOpen, onClose }) => {
  const { bookings, cancelBooking, setActiveTicket, language, t } = useApp();
  const [searchTerm, setSearchTerm] = useState('');
  const [hasSearched, setHasSearched] = useState(false);

  if (!isOpen) return null;

  // Search logic across AppContext bookings and localStorage saved tickets
  const cleanTerm = searchTerm.trim().toLowerCase();
  const cleanPhone = cleanTerm.replace(/[^0-9]/g, '').slice(-10);

  const localSavedTickets = (() => {
    try {
      return JSON.parse(localStorage.getItem('shk_my_tickets') || '[]');
    } catch {
      return [];
    }
  })();

  // Combine and deduplicate
  const allKnownBookings = [...bookings];
  localSavedTickets.forEach(lt => {
    if (!allKnownBookings.some(b => b.id === lt.id)) {
      allKnownBookings.push(lt);
    }
  });

  const matchingBookings = cleanTerm.length >= 3 ? allKnownBookings.filter(b => {
    const idMatch = b.id?.toLowerCase().includes(cleanTerm);
    const phoneMatch = cleanPhone.length >= 4 && (b.passengerPhone || '').replace(/[^0-9]/g, '').includes(cleanPhone);
    const nameMatch = b.passengerName?.toLowerCase().includes(cleanTerm);
    return idMatch || phoneMatch || nameMatch;
  }) : [];

  const handleSearch = (e) => {
    if (e) e.preventDefault();
    setHasSearched(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in overflow-y-auto">
      <div 
        className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden my-auto max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 bg-gradient-to-r from-emerald-950/60 via-slate-900 to-slate-900 border-b border-slate-800 flex items-center justify-between shrink-0">
          <div className="flex items-center space-x-2.5">
            <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              <Ticket className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-black text-white">
                {language === 'hi' ? 'मेरी बस बुकिंग देखें' : 'Track My Bus Booking'}
              </h2>
              <p className="text-xs text-slate-300">
                {language === 'hi' ? 'मोबाइल नंबर या टिकट ID से स्टेटस जांचें' : 'Check status by phone or booking ID'}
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

        {/* Search Bar */}
        <div className="p-4 border-b border-slate-800/80 bg-slate-950/40 shrink-0">
          <form onSubmit={handleSearch} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => { setSearchTerm(e.target.value); setHasSearched(false); }}
                placeholder="10 अंकों का मोबाइल नंबर या टिकट ID (SHK-BK-...)"
                className="w-full pl-10 pr-3 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-white placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:border-emerald-500 shadow-inner"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm shrink-0 active:scale-95 transition-all shadow-md shadow-emerald-600/30"
            >
              खोजें
            </button>
          </form>
        </div>

        {/* Results Area */}
        <div className="p-4 overflow-y-auto space-y-3 flex-1 pb-6">
          {!cleanTerm ? (
            <div className="text-center py-8 text-slate-400 space-y-2">
              <Ticket className="w-10 h-10 text-slate-600 mx-auto" />
              <p className="text-xs sm:text-sm font-medium">
                {language === 'hi' 
                  ? 'अपना टिकट खोजने के लिए मोबाइल नंबर या टिकट ID दर्ज करें।'
                  : 'Enter your phone number or ticket ID above to search.'}
              </p>
            </div>
          ) : matchingBookings.length === 0 ? (
            <div className="text-center py-8 text-slate-400 space-y-2 bg-slate-950/50 rounded-2xl border border-slate-800/80 p-4">
              <AlertCircle className="w-8 h-8 text-amber-500 mx-auto" />
              <p className="text-sm font-bold text-white">कोई बुकिंग नहीं मिली</p>
              <p className="text-xs text-slate-400">
                कृपया जांचें कि क्या आपने सही 10-अंकों का नंबर या टिकट ID दर्ज किया है।
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              <p className="text-xs font-bold text-emerald-400 flex items-center space-x-1.5">
                <CheckCircle2 className="w-4 h-4" />
                <span>{matchingBookings.length} बुकिंग मिली:</span>
              </p>

              {matchingBookings.map((b) => (
                <div
                  key={b.id}
                  className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-3 shadow-lg"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-black text-white">{b.busName}</span>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                          {b.id}
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 mt-0.5 font-semibold">
                        {b.from} ➔ {b.to}
                      </p>
                    </div>

                    <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full border ${
                      b.status === 'Confirmed'
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                        : b.status === 'Cancelled'
                        ? 'bg-rose-500/20 text-rose-300 border-rose-500/40'
                        : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                    }`}>
                      {b.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 text-xs text-slate-300 bg-slate-900/80 p-2.5 rounded-xl border border-slate-800/80">
                    <div>
                      <span className="text-[10px] text-slate-400 block">यात्री का नाम:</span>
                      <span className="font-bold text-white">{b.passengerName}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block">तारीख & समय:</span>
                      <span className="font-bold text-amber-300">{b.journeyDate} • {b.departureTime}</span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block">सीट संख्या:</span>
                      <span className="font-bold text-emerald-400">
                        {(b.seats || []).join(', ') || 'N/A'} ({(b.seats || []).length} सीट)
                      </span>
                    </div>
                    <div>
                      <span className="text-[10px] text-slate-400 block">कुल किराया:</span>
                      <span className="font-black text-emerald-400">₹{b.totalAmount}</span>
                    </div>
                  </div>

                  {b.boardingPoint && (
                    <div className="text-[11px] text-slate-400 flex items-center space-x-1">
                      <MapPin className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                      <span>बोर्डिंग: <strong className="text-slate-200">{b.boardingPoint}</strong></span>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex items-center justify-end space-x-2 pt-1 border-t border-slate-800/80">
                    <button
                      onClick={() => {
                        setActiveTicket(b);
                        onClose();
                      }}
                      className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md active:scale-95 flex items-center space-x-1"
                    >
                      <Ticket className="w-3.5 h-3.5" />
                      <span>डिजिटल रसीद खोलें</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
