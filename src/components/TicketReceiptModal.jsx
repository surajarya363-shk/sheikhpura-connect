import React, { useRef } from 'react';
import { useApp } from '../context/AppContext';
import { QRCodeSVG } from 'qrcode.react';
import { 
  Ticket, 
  X, 
  Share2, 
  Printer, 
  PhoneCall, 
  MessageSquare, 
  CheckCircle2, 
  Clock, 
  MapPin, 
  Bus, 
  ShieldCheck, 
  Download,
  AlertCircle
} from 'lucide-react';

export const TicketReceiptModal = () => {
  const { activeTicket, setActiveTicket, buses } = useApp();
  const ticketRef = useRef(null);

  if (!activeTicket) return null;

  const bus = buses.find(b => b.id === activeTicket.busId) || {};
  const operatorPhone = activeTicket.operatorPhone || bus.operatorPhone || '9430123456';

  // Construct message for WhatsApp confirmation
  const whatsappMessage = `*नमस्ते (Sheikhpura Connect - Digital Bus Ticket)*\n\n` +
    `🎫 *Booking ID:* ${activeTicket.id}\n` +
    `🚌 *Bus:* ${activeTicket.busName} (${activeTicket.busNumber || ''})\n` +
    `📍 *Route:* ${activeTicket.from} ➔ ${activeTicket.to}\n` +
    `📅 *Date:* ${activeTicket.journeyDate}\n` +
    `⏰ *Departure Time:* ${activeTicket.departureTime}\n` +
    `💺 *Seats:* ${activeTicket.seats.join(', ')}\n` +
    `👤 *Passenger:* ${activeTicket.passengerName}\n` +
    `📞 *Mobile:* ${activeTicket.passengerPhone}\n` +
    `🚏 *Boarding Point:* ${activeTicket.boardingPoint}\n` +
    `💰 *Total Amount:* ₹${activeTicket.totalAmount} (${activeTicket.paymentMode})\n\n` +
    `कृपया मेरी सीट सुरक्षित रखें। धन्यवाद!`;

  const waDeepLink = `https://wa.me/91${operatorPhone}?text=${encodeURIComponent(whatsappMessage)}`;

  // Generate UPI Payment URI for UPI QR code
  const upiPayUri = `upi://pay?pa=sheikhpuraconnect@upi&pn=SheikhpuraBus&am=${activeTicket.totalAmount}&tn=BusTicket_${activeTicket.id}&cu=INR`;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in overflow-y-auto">
      <div 
        className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden relative my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="p-4 bg-gradient-to-r from-emerald-950/80 via-slate-900 to-slate-900 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm font-black text-white flex items-center space-x-1.5">
                <span>डिजिटल बस टिकट / रसीद</span>
                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                  {activeTicket.status}
                </span>
              </h2>
              <p className="text-[11px] text-slate-400">शेखपुरा कनेक्ट ई-टिकटिंग प्रणाली</p>
            </div>
          </div>

          <button
            onClick={() => setActiveTicket(null)}
            className="p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Printable Ticket Body */}
        <div id="printable-ticket" ref={ticketRef} className="p-4 space-y-4">
          {/* Ticket Header & PNR */}
          <div className="p-3.5 rounded-2xl bg-gradient-to-br from-slate-950 to-slate-900 border border-slate-800 relative">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400">Booking Reference</span>
                <p className="text-base font-black text-amber-400 font-mono tracking-wider">{activeTicket.id}</p>
                <h3 className="text-sm font-bold text-white mt-1">{activeTicket.busName}</h3>
                <p className="text-xs text-slate-400 font-mono">{activeTicket.busNumber}</p>
              </div>

              {/* QR Code for Conductor Verification */}
              <div className="p-2 bg-white rounded-xl shadow-md flex-shrink-0">
                <QRCodeSVG
                  value={`SHK_TICKET:${activeTicket.id}|SEATS:${activeTicket.seats.join(',')}|NAME:${activeTicket.passengerName}|AMT:${activeTicket.totalAmount}`}
                  size={64}
                  level="M"
                />
              </div>
            </div>

            {/* Route & Times */}
            <div className="mt-3.5 pt-3 border-t border-slate-800/80 grid grid-cols-2 gap-3">
              <div>
                <span className="text-[10px] uppercase font-bold text-slate-400">From (कहाँ से)</span>
                <p className="text-sm font-black text-white">{activeTicket.from}</p>
                <p className="text-[11px] text-emerald-400 font-semibold">{activeTicket.departureTime}</p>
              </div>
              <div className="text-right">
                <span className="text-[10px] uppercase font-bold text-slate-400">To (कहाँ तक)</span>
                <p className="text-sm font-black text-white">{activeTicket.to}</p>
                <p className="text-[11px] text-slate-400">{activeTicket.journeyDate}</p>
              </div>
            </div>

            {/* Boarding Point */}
            <div className="mt-2.5 p-2 rounded-xl bg-slate-900/90 border border-slate-800 text-xs flex items-center space-x-2">
              <MapPin className="w-4 h-4 text-sky-400 flex-shrink-0" />
              <div className="flex-1">
                <span className="text-[10px] text-slate-400">Boarding Point (चढ़ने का स्थान):</span>
                <p className="font-bold text-slate-200">{activeTicket.boardingPoint}</p>
              </div>
            </div>
          </div>

          {/* Passenger & Seat Details */}
          <div className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">यात्री का नाम (Passenger):</span>
              <span className="font-bold text-white">{activeTicket.passengerName}</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">मोबाइल नंबर (Mobile):</span>
              <span className="font-bold text-slate-200">{activeTicket.passengerPhone}</span>
            </div>
            <div className="flex items-center justify-between text-xs border-t border-slate-800/80 pt-2">
              <span className="text-slate-400">आवंटित सीट संख्या (Seats):</span>
              <div className="flex items-center space-x-1">
                {activeTicket.seats.map(s => (
                  <span key={s} className="px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 font-black text-xs border border-amber-500/30">
                    Seat {s}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex items-center justify-between text-xs border-t border-slate-800/80 pt-2">
              <span className="text-slate-400">कुल किराया (Total Fare):</span>
              <span className="text-base font-black text-emerald-400">₹{activeTicket.totalAmount}</span>
            </div>
            <div className="flex items-center justify-between text-[11px] text-slate-500">
              <span>भुगतान विधि (Payment Mode):</span>
              <span className="text-slate-300 font-medium">{activeTicket.paymentMode}</span>
            </div>
          </div>

          {/* UPI Instant Payment Section (if unpaid or QR desired) */}
          <div className="p-3 rounded-2xl bg-gradient-to-r from-sky-950/60 to-slate-950 border border-sky-800/40 flex items-center justify-between">
            <div className="pr-2">
              <p className="text-xs font-bold text-sky-300">UPI क्यूआर कोड द्वारा भुगतान</p>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Google Pay, PhonePe, Paytm द्वारा ₹{activeTicket.totalAmount} स्कैन करें
              </p>
              <a
                href={upiPayUri}
                className="inline-block mt-1.5 text-xs text-sky-400 hover:underline font-bold"
              >
                UPI App से खोलें ➔
              </a>
            </div>
            <div className="p-1.5 bg-white rounded-xl shadow-md flex-shrink-0">
              <QRCodeSVG value={upiPayUri} size={64} level="L" />
            </div>
          </div>

          {/* Important Notice */}
          <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-start space-x-2 text-[11px] text-amber-200">
            <AlertCircle className="w-3.5 h-3.5 text-amber-400 flex-shrink-0 mt-0.5" />
            <span>कृपया बस प्रस्थान समय से 15 मिनट पूर्व बोर्डिंग पॉइंट पर पहुँचें। कंडक्टर को यह डिजिटल टिकट दिखाएं।</span>
          </div>
        </div>

        {/* Modal Action Buttons */}
        <div className="p-4 bg-slate-950 border-t border-slate-800 space-y-2">
          {/* WhatsApp Direct Confirm Button */}
          <a
            href={waDeepLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center space-x-2 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm shadow-lg shadow-emerald-600/30 active:scale-98 transition-all"
          >
            <MessageSquare className="w-4 h-4" />
            <span>बस ऑपरेटर को WhatsApp पर टिकट भेजें & पुष्टि करें</span>
          </a>

          <div className="flex space-x-2">
            <a
              href={`tel:${operatorPhone}`}
              className="flex-1 flex items-center justify-center space-x-1.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 active:scale-95"
            >
              <PhoneCall className="w-3.5 h-3.5" />
              <span>ऑपरेटर को कॉल करें</span>
            </a>

            <button
              onClick={handlePrint}
              className="flex-1 flex items-center justify-center space-x-1.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 active:scale-95"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>प्रिंट / PDF सेव करें</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
