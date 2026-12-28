import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  User, 
  Phone, 
  MapPin, 
  Mail, 
  Ticket, 
  Calendar, 
  CheckCircle2, 
  X, 
  LogOut, 
  ShieldCheck, 
  AlertCircle,
  ExternalLink,
  ChevronRight,
  Shield,
  Clock,
  Bus
} from 'lucide-react';

export const UserProfileModal = () => {
  const { 
    showUserProfileModal, 
    setShowUserProfileModal, 
    userAuth, 
    logoutUser, 
    bookings, 
    setActiveTicket,
    cancelBooking,
    setCurrentTab,
    adminAuth
  } = useApp();

  const [activeTab, setActiveTab] = useState('tickets'); // 'tickets' or 'profile'

  if (!showUserProfileModal || !userAuth.isLoggedIn || !userAuth.user) return null;

  const user = userAuth.user;

  // Filter bookings belonging to this user
  const userBookings = bookings.filter(b => 
    b.userId === user.id || 
    b.passengerPhone === user.phone
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/85 backdrop-blur-md animate-in fade-in overflow-y-auto">
      <div 
        className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl flex flex-col max-h-[90vh] overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="p-4 bg-gradient-to-r from-sky-950/90 via-slate-900 to-indigo-950/90 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-sky-500 to-indigo-600 flex items-center justify-center text-white text-lg font-black shadow-md shadow-sky-500/20">
              {user.name.charAt(0)}
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <h2 className="text-base font-black text-white">{user.name}</h2>
                <span className="p-0.5 rounded-full bg-emerald-500/20 text-emerald-400">
                  <CheckCircle2 className="w-4 h-4" />
                </span>
              </div>
              <p className="text-xs text-sky-400 font-medium">सत्यापित नागरिक (Verified Citizen) • {user.phone}</p>
            </div>
          </div>
          <button 
            onClick={() => setShowUserProfileModal(false)}
            className="p-1.5 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition-all"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab switch */}
        <div className="flex border-b border-slate-800 bg-slate-950/60 p-2">
          <button
            onClick={() => setActiveTab('tickets')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-2 ${
              activeTab === 'tickets'
                ? 'bg-sky-600 text-white shadow-md shadow-sky-600/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <Ticket className="w-3.5 h-3.5" />
            <span>मेरे बस टिकट ({userBookings.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center space-x-2 ${
              activeTab === 'profile'
                ? 'bg-sky-600 text-white shadow-md shadow-sky-600/30'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <User className="w-3.5 h-3.5" />
            <span>प्रोफाइल विवरण (Profile)</span>
          </button>
        </div>

        {/* Body content */}
        <div className="p-4 overflow-y-auto space-y-4 flex-1">
          {activeTab === 'tickets' && (
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs text-slate-400 px-1">
                <span>हाल की बुकिंग्स (Recent Bookings)</span>
                <span className="text-[11px] text-emerald-400 font-semibold">🔒 सुरक्षित रिकॉर्ड</span>
              </div>

              {userBookings.length === 0 ? (
                <div className="text-center py-10 bg-slate-950/60 rounded-2xl border border-slate-800 p-6">
                  <Ticket className="w-10 h-10 text-slate-600 mx-auto mb-2" />
                  <p className="text-sm font-bold text-white">कोई सक्रिय टिकट नहीं मिला</p>
                  <p className="text-xs text-slate-400 mt-1 mb-4">
                    शेखपुरा से पटना, गया, बिहारशरीफ के लिए अपनी बस सीट बुक करें।
                  </p>
                  <button
                    onClick={() => {
                      setShowUserProfileModal(false);
                      setCurrentTab('buses');
                    }}
                    className="px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold shadow-md shadow-sky-600/30 active:scale-95 transition-all"
                  >
                    बस लिस्ट देखें & सीट चुनें
                  </button>
                </div>
              ) : (
                userBookings.map((ticket) => (
                  <div 
                    key={ticket.id}
                    className="p-3.5 rounded-2xl bg-slate-950/80 border border-slate-800 hover:border-slate-700 transition-all space-y-2.5 shadow-md"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="p-1.5 rounded-lg bg-amber-500/20 text-amber-400">
                          <Bus className="w-4 h-4" />
                        </div>
                        <div>
                          <h4 className="text-xs sm:text-sm font-black text-white">{ticket.busName}</h4>
                          <p className="text-[11px] text-slate-400">
                            {ticket.from} ➔ {ticket.to}
                          </p>
                        </div>
                      </div>
                      <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                        ticket.status === 'Confirmed'
                          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                          : 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                      }`}>
                        {ticket.status === 'Confirmed' ? 'पुष्ट (Confirmed)' : 'रद्द (Cancelled)'}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-[11px] bg-slate-900/80 p-2.5 rounded-xl border border-slate-800/80">
                      <div>
                        <span className="text-slate-500 block text-[10px]">यात्रा तिथि</span>
                        <span className="text-slate-200 font-bold">{ticket.journeyDate}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-[10px]">सीट संख्या</span>
                        <span className="text-amber-300 font-bold">सीट {ticket.seats.join(', ')}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-[10px]">कुल किराया</span>
                        <span className="text-emerald-400 font-bold">₹{ticket.totalAmount}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-[10px]">टिकट ID</span>
                        <span className="text-sky-300 font-mono font-bold">{ticket.id}</span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 pt-1">
                      <button
                        onClick={() => {
                          setActiveTicket(ticket);
                          setShowUserProfileModal(false);
                        }}
                        className="flex-1 py-1.5 px-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold flex items-center justify-center space-x-1 transition-all shadow-md active:scale-95"
                      >
                        <Ticket className="w-3.5 h-3.5" />
                        <span>डिजिटल टिकट / QR कोड देखें</span>
                      </button>

                      {ticket.status === 'Confirmed' && (
                        <button
                          onClick={() => {
                            if (window.confirm("क्या आप वाकई यह बस टिकट रद्द (Cancel) करना चाहते हैं?")) {
                              cancelBooking(ticket.id);
                            }
                          }}
                          className="py-1.5 px-3 rounded-xl bg-rose-600/20 hover:bg-rose-600 text-rose-300 hover:text-white border border-rose-500/30 text-xs font-bold transition-all active:scale-95"
                        >
                          रद्द करें
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3">
                <div className="flex items-center space-x-3 pb-3 border-b border-slate-800">
                  <User className="w-4 h-4 text-sky-400" />
                  <div>
                    <span className="text-[10px] text-slate-500 block">पूरा नाम (Full Name)</span>
                    <span className="text-sm font-bold text-white">{user.name}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-3 pb-3 border-b border-slate-800">
                  <Phone className="w-4 h-4 text-emerald-400" />
                  <div>
                    <span className="text-[10px] text-slate-500 block">पंजीकृत मोबाइल नंबर (Mobile Number)</span>
                    <span className="text-sm font-bold text-white font-mono">{user.phone}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-3 pb-3 border-b border-slate-800">
                  <MapPin className="w-4 h-4 text-amber-400" />
                  <div>
                    <span className="text-[10px] text-slate-500 block">निवास क्षेत्र (Locality)</span>
                    <span className="text-sm font-bold text-white">{user.locality || 'शेखपुरा'}</span>
                  </div>
                </div>

                {user.email && (
                  <div className="flex items-center space-x-3 pb-3 border-b border-slate-800">
                    <Mail className="w-4 h-4 text-indigo-400" />
                    <div>
                      <span className="text-[10px] text-slate-500 block">ईमेल (Email)</span>
                      <span className="text-sm font-bold text-white">{user.email}</span>
                    </div>
                  </div>
                )}

                <div className="flex items-center space-x-3">
                  <Calendar className="w-4 h-4 text-slate-500" />
                  <div>
                    <span className="text-[10px] text-slate-500 block">सदस्यता प्रारंभ (Member Since)</span>
                    <span className="text-xs font-semibold text-slate-300">{user.joinedDate || '2026-12-01'}</span>
                  </div>
                </div>
              </div>

              {/* Data Security Reminder */}
              <div className="p-3.5 rounded-2xl bg-sky-950/30 border border-sky-800/40 text-xs flex items-start space-x-2.5">
                <ShieldCheck className="w-5 h-5 text-sky-400 flex-shrink-0 mt-0.5" />
                <div className="text-slate-300 text-[11px] leading-relaxed">
                  <strong className="text-sky-300 block mb-0.5">डेटा सुरक्षा गारंटी (Security Guarantee)</strong>
                  आपका व्यक्तिगत मोबाइल और टिकट डेटा सुरक्षित है। प्रशासनिक मास्टर डेटा (बसों के किराए, टाइमिंग आदि) में कोई भी बदलाव केवल अधिकृत एडमिन ही कर सकते हैं।
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer Actions */}
        <div className="p-3.5 bg-slate-950/80 border-t border-slate-800 flex items-center justify-between">
          {adminAuth?.isAuthenticated ? (
            <button
              onClick={() => {
                setShowUserProfileModal(false);
                setCurrentTab('admin');
              }}
              className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 text-xs font-bold transition-all"
            >
              <Shield className="w-3.5 h-3.5 text-amber-400" />
              <span>एडमिन पैनल पर जाएं</span>
            </button>
          ) : (
            <span className="text-[11px] text-slate-500 font-medium">नागरिक खाता</span>
          )}

          <button
            onClick={logoutUser}
            className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-rose-600/20 hover:bg-rose-600 text-rose-300 hover:text-white border border-rose-500/30 text-xs font-bold transition-all active:scale-95"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>लॉगआउट करें</span>
          </button>
        </div>
      </div>
    </div>
  );
};
