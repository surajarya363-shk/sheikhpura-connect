import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { SeatBookingModal } from './SeatBookingModal';
import { NextBusSmartCard } from './NextBusSmartCard';
import { 
  Bus, 
  Search, 
  Clock, 
  MapPin, 
  Users, 
  ShieldCheck, 
  Ticket, 
  PhoneCall, 
  ArrowRight, 
  Check, 
  Sparkles, 
  Wifi, 
  Zap, 
  ChevronRight,
  Share2,
  MessageSquare
} from 'lucide-react';

export const BusList = () => {
  const { buses, selectedBusForBooking, setSelectedBusForBooking, setActiveTicket, language, t } = useApp();
  const [selectedRoute, setSelectedRoute] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [showMyTickets, setShowMyTickets] = useState(false);

  const routes = [
    { id: 'ALL', hi: 'सभी रूट (All)', en: 'All Routes' },
    { id: 'Patna', hi: 'पटना (Patna)', en: 'Patna' },
    { id: 'Bihar Sharif', hi: 'बिहारशरीफ (Bihar Sharif)', en: 'Bihar Sharif' },
    { id: 'Nawada', hi: 'नवादा (Nawada)', en: 'Nawada' },
    { id: 'Jamui', hi: 'जमुई (Jamui)', en: 'Jamui' },
    { id: 'Gaya', hi: 'गया (Gaya)', en: 'Gaya' },
    { id: 'Lakhisarai', hi: 'लखीसराय / किऊल', en: 'Lakhisarai / Kiul' }
  ];

  const handleShareBus = (bus, e) => {
    if (e) e.stopPropagation();
    const availableSeatsCount = (bus.totalSeats || 36) - (bus.bookedSeats || []).length;
    const text = `🚌 *शेख़पुरा बस समय सारिणी: ${bus.name}*
📍 रूट: ${bus.from} ➔ ${bus.to}
⏰ रवानगी: ${bus.departureTime} | आगमन: ${bus.arrivalTime} (${bus.duration})
💰 किराया: ₹${bus.price} प्रति सीट (${bus.busType})
💺 उपलब्ध सीटें: ${availableSeatsCount > 0 ? `${availableSeatsCount}/${bus.totalSeats}` : 'फुल (Full)'}
📞 ऑपरेटर: ${bus.operatorName} (${bus.operatorPhone || '6201558789'})

📲 लाइव बस सीट बुक करने और शेखपुरा कनेक्ट ऐप के लिए यहाँ क्लिक करें:
https://sheikhpura.vercel.app/`;

    window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(text)}`, '_blank');
  };

  // Saved tickets from localStorage
  const myTickets = (() => {
    try {
      return JSON.parse(localStorage.getItem('shk_my_tickets') || '[]');
    } catch {
      return [];
    }
  })();

  const filteredBuses = buses.filter(bus => {
    const matchesRoute = selectedRoute === 'ALL' || 
      bus.to.toLowerCase().includes(selectedRoute.toLowerCase()) ||
      bus.from.toLowerCase().includes(selectedRoute.toLowerCase());

    const q = searchQuery.trim().toLowerCase();
    const matchesSearch = !q ||
      bus.name.toLowerCase().includes(q) ||
      bus.busNumber.toLowerCase().includes(q) ||
      bus.to.toLowerCase().includes(q) ||
      bus.busType.toLowerCase().includes(q) ||
      bus.operatorName.toLowerCase().includes(q);

    return matchesRoute && matchesSearch;
  });

  return (
    <div className="space-y-4 pb-24 px-4 pt-2">
      {/* Bus Module Header Banner */}
      <div className="rounded-3xl bg-gradient-to-br from-amber-950/80 via-slate-900 to-sky-950/80 p-4 border border-amber-600/30 shadow-xl">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center space-x-2 text-amber-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Bus className="w-4 h-4" />
              <span>Sheikhpura Bus Stand • ऑनलाइन सीट बुकिंग</span>
            </div>
            <h1 className="text-xl font-black text-white">
              {language === 'hi' ? 'बस समय सारिणी एवं सीट आरक्षण' : 'Bus Timetable & Seat Booking'}
            </h1>
            <p className="text-xs text-slate-300 mt-0.5">
              {language === 'hi' 
                ? 'पटना, बिहारशरीफ, नवादा, जमुई एवं गया रूट की सभी बसें।'
                : 'All buses for Patna, Bihar Sharif, Nawada, Jamui & Gaya routes.'}
            </p>
          </div>

          {/* My Tickets Button */}
          {myTickets.length > 0 && (
            <button
              onClick={() => setShowMyTickets(!showMyTickets)}
              className="flex items-center space-x-1.5 px-3 py-2 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black shadow-lg shadow-emerald-600/30 active:scale-95 flex-shrink-0"
            >
              <Ticket className="w-4 h-4" />
              <span>{t('myTickets')} ({myTickets.length})</span>
            </button>
          )}
        </div>

        {/* Search */}
        <div className="mt-3 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t('searchPlaceholderBus')}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-950/90 border border-slate-700 text-white placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:border-amber-500 shadow-inner"
          />
        </div>
      </div>

      {/* HIGHLIGHTED NEXT BUS DEPARTING SOON SMART CARD */}
      <NextBusSmartCard embeddedInBusTab={true} />

      {/* My Booked Tickets Section (Collapsible) */}
      {showMyTickets && myTickets.length > 0 && (
        <div className="p-4 rounded-3xl bg-slate-900 border border-emerald-500/40 space-y-3 shadow-xl">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center space-x-1.5">
              <Ticket className="w-4 h-4" />
              <span>आपके सहेजे गए टिकट (My Saved Bookings)</span>
            </h3>
            <button
              onClick={() => setShowMyTickets(false)}
              className="text-xs text-slate-400 hover:text-white"
            >
              बंद करें
            </button>
          </div>

          <div className="space-y-2">
            {myTickets.map((t) => (
              <div
                key={t.id}
                className="p-3 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between"
              >
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold text-white">{t.busName}</span>
                    <span className="text-[10px] font-mono text-amber-400">{t.id}</span>
                  </div>
                  <p className="text-xs text-slate-400">
                    {t.from} ➔ {t.to} ({t.departureTime})
                  </p>
                  <p className="text-[11px] text-slate-300 mt-0.5">
                    सीटें: <span className="font-bold text-amber-300">{t.seats.join(', ')}</span> • ₹{t.totalAmount}
                  </p>
                </div>

                <button
                  onClick={() => setActiveTicket(t)}
                  className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md active:scale-95"
                >
                  रसीद खोलें
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Destination Filter Tabs / Quick Route Chips */}
      <div className="space-y-1.5">
        <p className="text-xs font-bold text-slate-400 flex items-center space-x-1.5">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>{t('quickFilters')}</span>
        </p>
        <div className="flex space-x-2 overflow-x-auto pb-1 scrollbar-none">
          {routes.map(r => (
            <button
              key={r.id}
              onClick={() => setSelectedRoute(r.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-black whitespace-nowrap transition-all border active:scale-95 ${
                selectedRoute === r.id
                  ? 'bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 border-amber-400 font-black shadow-md shadow-amber-500/30 scale-105'
                  : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800 hover:text-white'
              }`}
            >
              {language === 'hi' ? r.hi : r.en}
            </button>
          ))}
        </div>
      </div>

      {/* Bus Cards List */}
      <div className="space-y-3.5">
        {filteredBuses.length === 0 ? (
          <div className="text-center py-12 bg-slate-900/60 rounded-3xl border border-slate-800 p-6">
            <Bus className="w-10 h-10 text-slate-600 mx-auto mb-2" />
            <h3 className="text-sm font-bold text-white">कोई बस उपलब्ध नहीं है</h3>
            <p className="text-xs text-slate-400 mt-1">
              कृपया दूसरा रूट चुनें या सर्च क्वेरी बदलें।
            </p>
          </div>
        ) : (
          filteredBuses.map((bus) => {
            const availableSeatsCount = (bus.totalSeats || 36) - (bus.bookedSeats || []).length;
            const isFull = availableSeatsCount <= 0;

            return (
              <div
                key={bus.id}
                className="p-4 rounded-3xl bg-slate-900/90 border border-slate-800/90 hover:border-slate-700 shadow-xl transition-all"
              >
                {/* Header: Name, Type & Price */}
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center space-x-2 flex-wrap gap-y-1">
                      <span className="text-xs font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 border border-amber-500/30">
                        {bus.busType}
                      </span>
                      <span className="text-[11px] font-mono text-slate-400">
                        {bus.busNumber}
                      </span>
                    </div>

                    <h3 className="text-base font-black text-white mt-1">
                      {bus.name}
                    </h3>
                    <p className="text-xs text-slate-400">
                      ऑपरेटर: {bus.operatorName}
                    </p>
                  </div>

                  <div className="text-right">
                    <span className="text-xl font-black text-emerald-400">₹{bus.price}</span>
                    <p className="text-[10px] text-slate-400">प्रति सीट (per seat)</p>
                  </div>
                </div>

                {/* Timing & Route */}
                <div className="mt-3.5 p-3 rounded-2xl bg-slate-950/80 border border-slate-800/80 flex items-center justify-between">
                  <div className="text-left">
                    <span className="text-[10px] uppercase font-bold text-slate-400">Departure (रवानगी)</span>
                    <p className="text-base font-black text-white">{bus.departureTime}</p>
                    <p className="text-xs text-amber-400 font-semibold">{bus.from}</p>
                  </div>

                  <div className="flex flex-col items-center px-2">
                    <span className="text-[10px] text-slate-400 flex items-center space-x-0.5">
                      <Clock className="w-3 h-3 text-slate-400" />
                      <span>{bus.duration}</span>
                    </span>
                    <div className="w-16 h-0.5 bg-slate-700 my-1 relative">
                      <div className="w-2 h-2 rounded-full bg-amber-400 absolute left-1/2 -top-0.5 -translate-x-1/2"></div>
                    </div>
                    <ArrowRight className="w-3.5 h-3.5 text-amber-400" />
                  </div>

                  <div className="text-right">
                    <span className="text-[10px] uppercase font-bold text-slate-400">Arrival (आगमन)</span>
                    <p className="text-base font-black text-white">{bus.arrivalTime}</p>
                    <p className="text-xs text-emerald-400 font-semibold">{bus.to}</p>
                  </div>
                </div>

                {/* Boarding Points preview */}
                {bus.boardingPoints && (
                  <div className="mt-2.5 flex items-center space-x-1 text-[11px] text-slate-400 overflow-x-auto pb-0.5">
                    <MapPin className="w-3 h-3 text-sky-400 flex-shrink-0" />
                    <span className="font-semibold text-slate-300 whitespace-nowrap">बोर्डिंग:</span>
                    <span className="truncate">{bus.boardingPoints.join(' • ')}</span>
                  </div>
                )}

                {/* Seat availability bar & amenities */}
                <div className="mt-3 space-y-1.5">
                  <div className="w-full bg-slate-950 rounded-full h-1.5 overflow-hidden border border-slate-800">
                    <div 
                      className={`h-full rounded-full transition-all duration-500 ${
                        isFull 
                          ? 'bg-rose-500' 
                          : availableSeatsCount < 10 
                          ? 'bg-amber-400' 
                          : 'bg-emerald-400'
                      }`}
                      style={{ width: `${Math.max(5, (availableSeatsCount / (bus.totalSeats || 36)) * 100)}%` }}
                    ></div>
                  </div>

                  {bus.amenities && (
                    <div className="flex items-center space-x-1.5 overflow-x-auto pb-0.5 pt-0.5">
                      {bus.amenities.map((am, idx) => (
                        <span key={idx} className="text-[10px] px-2 py-0.5 rounded-md bg-slate-950 text-slate-300 border border-slate-800 whitespace-nowrap">
                          ✓ {am}
                        </span>
                      ))}
                    </div>
                  )}
                </div>

                {/* Available Seats & Prominent Action Buttons */}
                <div className="mt-3.5 pt-3 border-t border-slate-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-1.5">
                      <Users className="w-4 h-4 text-slate-400" />
                      <span className={`text-xs font-bold ${
                        isFull ? 'text-rose-400' : availableSeatsCount < 10 ? 'text-amber-400' : 'text-emerald-400'
                      }`}>
                        {isFull ? t('full') : `${availableSeatsCount} ${t('seatsAvailable')} (${availableSeatsCount}/${bus.totalSeats})`}
                      </span>
                    </div>

                    <span className="text-[11px] text-slate-400 font-mono">
                      {bus.busNumber}
                    </span>
                  </div>

                  {/* Prominent Action Buttons: Book, Call, Share */}
                  <div className="space-y-2">
                    {/* Primary Booking Button */}
                    <button
                      onClick={() => setSelectedBusForBooking(bus)}
                      disabled={isFull}
                      className="w-full flex items-center justify-center space-x-2 py-2.5 px-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 text-xs sm:text-sm font-black transition-all shadow-md active:scale-95 disabled:opacity-40"
                    >
                      <Bus className="w-4 h-4" />
                      <span>{isFull ? t('full') : t('bookSeatNow')}</span>
                      <ChevronRight className="w-4 h-4" />
                    </button>

                    {/* Secondary Actions: Call & WhatsApp Share compactly side-by-side */}
                    <div className="grid grid-cols-2 gap-2">
                      <a
                        href={`tel:${bus.operatorPhone || '6201558789'}`}
                        className="flex items-center justify-center space-x-1.5 py-2 px-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white text-xs font-bold border border-slate-700 active:scale-95 transition-all truncate"
                      >
                        <PhoneCall className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span className="truncate">{t('callNow')}</span>
                      </a>

                      <button
                        onClick={(e) => handleShareBus(bus, e)}
                        className="flex items-center justify-center space-x-1.5 py-2 px-2.5 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-300 hover:text-white text-xs font-bold border border-emerald-500/40 active:scale-95 transition-all truncate"
                        title="Share bus schedule on WhatsApp"
                      >
                        <Share2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                        <span className="truncate">WhatsApp</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Seat Booking Modal */}
      {selectedBusForBooking && (
        <SeatBookingModal
          bus={selectedBusForBooking}
          onClose={() => setSelectedBusForBooking(null)}
        />
      )}
    </div>
  );
};
