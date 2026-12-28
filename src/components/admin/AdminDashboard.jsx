import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { EditBusModal } from './EditBusModal';
import { 
  Bus, 
  Train, 
  BookOpen, 
  Newspaper, 
  Shield, 
  LogOut, 
  Plus, 
  Trash2, 
  Edit3, 
  RotateCcw, 
  Check, 
  X, 
  PhoneCall, 
  MessageSquare, 
  Upload, 
  FileText, 
  AlertTriangle, 
  CloudUpload, 
  Database,
  Ticket,
  Users,
  Calendar,
  Clock,
  MapPin,
  CheckCircle2,
  DollarSign,
  Filter,
  Eye,
  Bot,
  Zap,
  Sparkles,
  CloudSun,
  RefreshCw,
  Sliders,
  Award,
  Globe,
  GraduationCap,
  Wheat,
  Fuel,
  Droplet,
  TrendingUp,
  TrendingDown,
  HelpCircle,
  HeartPulse
} from 'lucide-react';

export const AdminDashboard = () => {
  const { 
    adminAuth, 
    logoutAdmin, 
    buses, 
    addBus, 
    updateBus, 
    deleteBus, 
    resetBusSeats,
    resetAllBusSeats,
    bookings,
    updateBookingStatus,
    cancelBooking,
    trains,
    addTrain,
    deleteTrain,
    directory,
    addDirectoryItem,
    deleteDirectoryItem,
    bloodDonors,
    addBloodDonor,
    deleteBloodDonor,
    news,
    publishNewsDirect,
    approveNews,
    rejectNews,
    deleteNews,
    cityAlert,
    updateCityAlert,
    bulkImport,
    seedToFirestore,
    resetAllToSampleData,
    firebaseStatus,

    // Automations
    autoNewsEnabled,
    setAutoNewsEnabled,
    autoSeatResetEnabled,
    setAutoSeatResetEnabled,
    autoFetchNewsNow,
    isAutoSyncingNews,
    lastNewsSyncTime,
    liveWeather,
    refreshLiveWeather,

    // Founder & Branding
    founderInfo,
    updateFounderInfo,

    // Students Corner
    studentsCorner,
    addStudentItem,
    updateStudentItem,
    deleteStudentItem,

    // Mandi Bhav & Utilities
    mandiBhav,
    updateMandiRate,
    addMandiItem,
    deleteMandiItem,
    updateMandiTimestamp,
    utilities,
    updateUtilityItem,
    addUtilityItem,
    deleteUtilityItem,

    // Community Help / Khoya-Paya
    communityHelp,
    submitHelpAlert,
    approveHelpAlert,
    rejectHelpAlert,
    deleteHelpAlert
  } = useApp();

  // Admin sub-tabs: 'buses', 'bookings', 'news', 'trains', 'directory', 'alert', 'students', 'mandi', 'help', 'automations', 'bulk', 'branding'
  const [activeTab, setActiveTab] = useState('buses');

  // Founder profile form state
  const [founderForm, setFounderForm] = useState(() => ({
    name: founderInfo?.name || "सूरज कुमार (Suraj Kumar)",
    role: founderInfo?.role || "Founder & Lead Architect (संस्थापक)",
    location: founderInfo?.location || "शेखपुरा, बिहार",
    email: founderInfo?.email || "surajarya363@gmail.com",
    phone: founderInfo?.phone || "+91 6201558789",
    website: founderInfo?.website || "https://sheikhpuraconnect.web.app",
    portfolioUrl: founderInfo?.portfolioUrl || "https://surajkumar.in",
    whatsapp: founderInfo?.whatsapp || "916201558789",
    bio: founderInfo?.bio || "शेखपुरा के नागरिकों, दूर-दराज के यात्रियों, मरीजों और स्थानीय दुकानदारों को एक ही आधुनिक डिजिटल मंच पर जोड़ने के उद्देश्य से इस स्मार्ट सिटी और बस बुकिंग प्लेटफॉर्म की सम्पूर्ण परिकल्पना और निर्माण सूरज कुमार द्वारा किया गया है। यह शेखपुरा जिले का अपना आत्मनिर्भर डिजिटल नवाचार है।",
    version: founderInfo?.version || "v2.5.0 Pro",
    copyrightYear: founderInfo?.copyrightYear || "2026"
  }));

  // Modals & form state
  const [showAddBusModal, setShowAddBusModal] = useState(false);
  const [editingBus, setEditingBus] = useState(null); // Selected bus for editing
  const [showAddTrainModal, setShowAddTrainModal] = useState(false);
  const [showAddDirectoryModal, setShowAddDirectoryModal] = useState(false);
  const [showAddNewsModal, setShowAddNewsModal] = useState(false);

  // Filter bookings
  const [bookingFilterStatus, setBookingFilterStatus] = useState('ALL');
  const [bookingSearch, setBookingSearch] = useState('');

  // Bulk import state
  const [bulkType, setBulkType] = useState('buses');
  const [bulkInputText, setBulkInputText] = useState('');
  const [bulkError, setBulkError] = useState(null);

  // New Bus form state
  const [newBus, setNewBus] = useState({
    name: '',
    busNumber: 'BR-52-',
    from: 'Sheikhpura',
    to: 'Patna',
    departureTime: '08:00 AM',
    arrivalTime: '11:30 AM',
    duration: '3h 30m',
    busType: 'AC Seater 2x2',
    price: 200,
    totalSeats: 36,
    operatorName: '',
    operatorPhone: '',
    boardingPoints: 'Sheikhpura Bus Stand, Barbigha Bypass'
  });

  // New Train form state
  const [newTrain, setNewTrain] = useState({
    trainNumber: '',
    trainName: '',
    hindiName: '',
    fromStation: 'Sheikhpura Jn (SHK)',
    toStation: 'Patna Jn (PNBE)',
    depTime: '10:00 AM',
    arrTime: '01:30 PM',
    platform: 'Platform 1',
    daysOfRun: 'Daily',
    classes: 'General, 2S',
    routeStops: 'Sheikhpura, Kiul, Patna'
  });

  // New Directory item state
  const [newDirItem, setNewDirItem] = useState({
    category: 'doctors',
    name: '',
    specialty: '',
    address: 'Sheikhpura',
    timing: '10:00 AM - 04:00 PM',
    phone: '',
    whatsapp: '',
    fee: '₹300'
  });

  // Direct News form state
  const [newNews, setNewNews] = useState({
    headline: '',
    englishTitle: '',
    category: 'विकास / Infrastructure',
    description: '',
    author: 'जिला प्रशासन शेखपुरा',
    imageUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80'
  });

  // City Alert Form State
  const [alertForm, setAlertForm] = useState({
    active: cityAlert.active ?? true,
    priority: cityAlert.priority || 'high',
    title: cityAlert.title || '',
    message: cityAlert.message || '',
    issuedAt: cityAlert.issuedAt || new Date().toLocaleString(),
    issuedBy: cityAlert.issuedBy || 'जिला प्रशासन शेखपुरा'
  });

  // Bulk Import Handlers
  const handleBulkSubmit = async () => {
    setBulkError(null);
    try {
      if (!bulkInputText.trim()) {
        setBulkError("कृपया CSV या JSON डेटा पेस्ट करें।");
        return;
      }

      let parsedItems = [];
      const text = bulkInputText.trim();

      if (text.startsWith('[') || text.startsWith('{')) {
        const raw = JSON.parse(text);
        parsedItems = Array.isArray(raw) ? raw : [raw];
      } else {
        const lines = text.split('\n').map(l => l.trim()).filter(Boolean);
        if (lines.length < 2) {
          throw new Error("CSV में कम से कम 1 हैडर और 1 डेटा पंक्ति होनी चाहिए।");
        }
        const headers = lines[0].split(',').map(h => h.trim().replace(/^["']|["']$/g, ''));
        parsedItems = lines.slice(1).map(line => {
          const vals = line.split(',').map(v => v.trim().replace(/^["']|["']$/g, ''));
          const item = {};
          headers.forEach((h, idx) => {
            item[h] = vals[idx] || '';
          });
          return item;
        });
      }

      await bulkImport(bulkType, parsedItems);
      setBulkInputText('');
      alert(`सफलतापूर्वक ${parsedItems.length} रिकॉर्ड्स इम्पोर्ट किए गए!`);
    } catch (err) {
      setBulkError("डेटा पार्सिंग त्रुटि: " + err.message);
    }
  };

  const handleCreateBus = async (e) => {
    e.preventDefault();
    if (!newBus.name.trim() || !newBus.operatorPhone.trim()) {
      alert("कृपया बस का नाम और ऑपरेटर फोन नंबर दर्ज करें।");
      return;
    }
    await addBus({
      ...newBus,
      price: Number(newBus.price),
      totalSeats: Number(newBus.totalSeats),
      boardingPoints: newBus.boardingPoints.split(',').map(p => p.trim()).filter(Boolean),
      bookedSeats: []
    });
    setShowAddBusModal(false);
  };

  const handleCreateTrain = async (e) => {
    e.preventDefault();
    if (!newTrain.trainNumber.trim() || !newTrain.trainName.trim()) {
      alert("कृपया ट्रेन संख्या और नाम दर्ज करें।");
      return;
    }
    await addTrain({
      ...newTrain,
      routeStops: newTrain.routeStops.split(',').map(s => s.trim()).filter(Boolean)
    });
    setShowAddTrainModal(false);
  };

  const handleCreateDirectory = async (e) => {
    e.preventDefault();
    if (!newDirItem.name.trim() || !newDirItem.phone.trim()) {
      alert("कृपया नाम और फोन नंबर दर्ज करें।");
      return;
    }
    await addDirectoryItem(newDirItem);
    setShowAddDirectoryModal(false);
  };

  const handleCreateNews = async (e) => {
    e.preventDefault();
    if (!newNews.headline.trim() || !newNews.description.trim()) {
      alert("कृपया शीर्षक और विवरण दर्ज करें।");
      return;
    }
    await publishNewsDirect(newNews);
    setShowAddNewsModal(false);
  };

  const handleSaveAlert = async (e) => {
    e.preventDefault();
    await updateCityAlert(alertForm);
  };

  // Filter bookings
  const filteredBookings = bookings.filter(b => {
    const matchesStatus = bookingFilterStatus === 'ALL' || b.status === bookingFilterStatus;
    const q = bookingSearch.trim().toLowerCase();
    const matchesSearch = !q ||
      b.id.toLowerCase().includes(q) ||
      b.passengerName.toLowerCase().includes(q) ||
      b.passengerPhone.toLowerCase().includes(q) ||
      b.busName.toLowerCase().includes(q);

    return matchesStatus && matchesSearch;
  });

  const pendingNewsCount = news.filter(n => n.status === 'pending').length;
  const pendingHelpCount = (communityHelp || []).filter(h => h.status === 'pending').length;

  // Students Corner Admin state
  const [studentAdminTab, setStudentAdminTab] = useState('coaching');
  const [showAddStudentModal, setShowAddStudentModal] = useState(false);
  const [newStudentItem, setNewStudentItem] = useState({
    name: '',
    specialty: '',
    mentor: '',
    phone: '',
    whatsapp: '',
    address: 'शेखपुरा',
    batchTimings: 'सुबह 07:00 AM - 11:00 AM',
    fee: '₹400 / महीना',
    timing: 'सुबह 06:00 AM - 10:00 PM',
    services: 'ऑनलाइन फॉर्म, कलर प्रिंट, रिजल्ट',
    title: '',
    route: 'शेखपुरा ➔ पटना',
    departure: '04:30 AM',
    arrival: '07:30 AM',
    fare: '₹220',
    days: 'परीक्षा दिवस',
    contact: '9430123456',
    url: 'https://',
    category: 'Govt Recruitment',
    sub: 'नवीनतम भर्ती सूचना'
  });

  // Mandi Bhav Admin state
  const [mandiTimeInput, setMandiTimeInput] = useState(mandiBhav?.lastUpdated || '');
  const [newMandiItem, setNewMandiItem] = useState({
    name: '',
    hindiName: '',
    category: 'sabzi',
    rate: 20,
    unit: 'प्रति किलो',
    trend: 'stable',
    note: 'ताज़ा आवक'
  });
  const [showAddMandiModal, setShowAddMandiModal] = useState(false);
  const [rateEditState, setRateEditState] = useState({});

  // Community Help Admin state
  const [helpAdminFilter, setHelpAdminFilter] = useState('all');

  return (
    <div className="space-y-4 pb-24 px-3 sm:px-4 pt-2 max-w-4xl mx-auto">
      {/* Top Admin Navigation & Status Bar */}
      <div className="rounded-3xl bg-slate-900 border border-slate-800 p-4 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center space-x-3">
            <div className="p-2.5 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
              <Shield className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h1 className="text-base sm:text-lg font-black text-white">
                  Sheikhpura Admin Control
                </h1>
                {adminAuth.isDemo && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    Master Passkey Mode
                  </span>
                )}
              </div>
              <p className="text-xs text-slate-400">
                लॉगिन खाता: <span className="text-slate-200 font-mono">{adminAuth.email}</span>
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 flex-wrap gap-y-2">
            {/* Sync to Firestore Button */}
            {firebaseStatus.configured ? (
              <button
                onClick={seedToFirestore}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md active:scale-95 transition-all"
                title="Push all data to Live Firebase Firestore"
              >
                <CloudUpload className="w-3.5 h-3.5" />
                <span>Sync to Firestore</span>
              </button>
            ) : (
              <button
                onClick={resetAllToSampleData}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium border border-slate-700 active:scale-95"
                title="Reset sample data"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Sample Data</span>
              </button>
            )}

            <button
              onClick={logoutAdmin}
              className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-rose-600/20 hover:bg-rose-600/30 text-rose-300 border border-rose-500/30 text-xs font-bold active:scale-95 transition-all"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Sub Navigation Bar Tabs */}
        <div className="mt-4 flex space-x-1.5 overflow-x-auto pb-1 scrollbar-none border-t border-slate-800/80 pt-3 text-xs font-bold">
          <button
            onClick={() => setActiveTab('buses')}
            className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl whitespace-nowrap transition-all border ${
              activeTab === 'buses'
                ? 'bg-amber-500 text-slate-950 border-amber-400 font-black'
                : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
            }`}
          >
            <Bus className="w-4 h-4" />
            <span>बस & सीट प्रबंधक ({buses.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('automations')}
            className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl whitespace-nowrap transition-all border relative ${
              activeTab === 'automations'
                ? 'bg-gradient-to-r from-sky-500 to-indigo-600 text-white border-sky-400 font-black shadow-md'
                : 'bg-slate-950 text-sky-300 border-sky-900/40 hover:bg-slate-800'
            }`}
          >
            <Bot className="w-4 h-4 text-amber-400" />
            <span>🤖 ऑटोमेशन हब (AI & Automations)</span>
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
          </button>

          <button
            onClick={() => setActiveTab('bookings')}
            className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl whitespace-nowrap transition-all border ${
              activeTab === 'bookings'
                ? 'bg-amber-500 text-slate-950 border-amber-400 font-black'
                : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
            }`}
          >
            <Ticket className="w-4 h-4" />
            <span>बुकिंग सूची ({bookings.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('news')}
            className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl whitespace-nowrap transition-all border relative ${
              activeTab === 'news'
                ? 'bg-amber-500 text-slate-950 border-amber-400 font-black'
                : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
            }`}
          >
            <Newspaper className="w-4 h-4" />
            <span>समाचार मॉडरेशन</span>
            {pendingNewsCount > 0 && (
              <span className="ml-1 px-1.5 py-0.2 rounded-full bg-rose-600 text-white text-[10px]">
                {pendingNewsCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('trains')}
            className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl whitespace-nowrap transition-all border ${
              activeTab === 'trains'
                ? 'bg-amber-500 text-slate-950 border-amber-400 font-black'
                : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
            }`}
          >
            <Train className="w-4 h-4" />
            <span>ट्रेन समय ({trains.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('directory')}
            className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl whitespace-nowrap transition-all border ${
              activeTab === 'directory'
                ? 'bg-amber-500 text-slate-950 border-amber-400 font-black'
                : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            <span>डायरेक्टरी & ब्लड बैंक</span>
          </button>

          <button
            onClick={() => setActiveTab('alert')}
            className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl whitespace-nowrap transition-all border ${
              activeTab === 'alert'
                ? 'bg-amber-500 text-slate-950 border-amber-400 font-black'
                : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
            }`}
          >
            <AlertTriangle className="w-4 h-4" />
            <span>शहर अलर्ट बैनर</span>
          </button>
          <button
            onClick={() => setActiveTab('students')}
            className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl whitespace-nowrap transition-all border ${
              activeTab === 'students'
                ? 'bg-amber-500 text-slate-950 border-amber-400 font-black'
                : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
            }`}
          >
            <GraduationCap className="w-4 h-4" />
            <span>छात्र कॉर्नर</span>
          </button>

          <button
            onClick={() => setActiveTab('mandi')}
            className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl whitespace-nowrap transition-all border ${
              activeTab === 'mandi'
                ? 'bg-amber-500 text-slate-950 border-amber-400 font-black'
                : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
            }`}
          >
            <Wheat className="w-4 h-4" />
            <span>मंडी भाव & सेवाएं</span>
          </button>

          <button
            onClick={() => setActiveTab('help')}
            className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl whitespace-nowrap transition-all border relative ${
              activeTab === 'help'
                ? 'bg-amber-500 text-slate-950 border-amber-400 font-black'
                : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
            }`}
          >
            <HelpCircle className="w-4 h-4" />
            <span>खोया-पाया</span>
            {pendingHelpCount > 0 && (
              <span className="ml-1 px-1.5 py-0.2 rounded-full bg-rose-600 text-white text-[10px]">
                {pendingHelpCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('bulk')}
            className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl whitespace-nowrap transition-all border ${
              activeTab === 'bulk'
                ? 'bg-amber-500 text-slate-950 border-amber-400 font-black'
                : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
            }`}
          >
            <Upload className="w-4 h-4" />
            <span>बल्क इम्पोर्ट (CSV/JSON)</span>
          </button>

          <button
            onClick={() => setActiveTab('branding')}
            className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl whitespace-nowrap transition-all border ${
              activeTab === 'branding'
                ? 'bg-amber-500 text-slate-950 border-amber-400 font-black'
                : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
            }`}
          >
            <Award className="w-4 h-4" />
            <span>संस्थापक व वेबसाइट</span>
          </button>
        </div>
      </div>

      {/* ============================================================== */}
      {/* 1. BUS & SEAT MANAGER (WITH EDIT MODAL INTEGRATION) */}
      {/* ============================================================== */}
      {activeTab === 'buses' && (
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-black text-white">बस सूची एवं दैनिक सीट नियंत्रण</h2>
              <p className="text-xs text-slate-400">
                बस जोड़ें, <strong>संशोधन (Edit)</strong> करें, समय/किराया बदलें या दैनिक सीटें रीसेट करें
              </p>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={resetAllBusSeats}
                className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 text-xs font-bold active:scale-95 transition-all"
                title="Reset all buses booked seats for today"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>सभी सीटें रीसेट करें</span>
              </button>
              <button
                onClick={() => setShowAddBusModal(true)}
                className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black shadow-md active:scale-95"
              >
                <Plus className="w-4 h-4" />
                <span>नई बस जोड़ें</span>
              </button>
            </div>
          </div>

          <div className="space-y-3">
            {buses.map((bus) => {
              const bookedCount = (bus.bookedSeats || []).length;
              const freeCount = (bus.totalSeats || 36) - bookedCount;

              return (
                <div
                  key={bus.id}
                  className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-3 hover:border-slate-700 transition-all shadow-md"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center space-x-2">
                        <h3 className="text-sm sm:text-base font-black text-white">{bus.name}</h3>
                        <span className="text-xs font-mono text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
                          {bus.busNumber}
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 mt-0.5">
                        {bus.from} ➔ {bus.to} ({bus.departureTime} - {bus.arrivalTime})
                      </p>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        किराया: <span className="text-emerald-400 font-bold">₹{bus.price}</span> • प्रकार: {bus.busType} • फोन: {bus.operatorPhone}
                      </p>
                    </div>

                    <div className="text-right">
                      <span className="text-xs font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                        {freeCount} सीटें खाली / {bus.totalSeats}
                      </span>
                    </div>
                  </div>

                  {/* Seat Booked preview & action bar */}
                  <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between text-xs flex-wrap gap-2">
                    <div className="text-[11px] text-slate-400">
                      <span>बुक की गई सीटें: </span>
                      {bookedCount > 0 ? (
                        <span className="font-mono text-amber-400 font-bold">
                          {bus.bookedSeats.join(', ')}
                        </span>
                      ) : (
                        <span className="text-emerald-400 font-medium">कोई सीट बुक नहीं (All Available)</span>
                      )}
                    </div>

                    <div className="flex items-center space-x-2">
                      {/* EDIT BUS DETAILS BUTTON */}
                      <button
                        onClick={() => setEditingBus(bus)}
                        className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-sky-600/20 hover:bg-sky-600 text-sky-300 hover:text-white border border-sky-500/40 text-xs font-bold transition-all active:scale-95"
                        title="Edit Bus Timings, Fare, Route and Seats"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit (संशोधन)</span>
                      </button>

                      <button
                        onClick={() => resetBusSeats(bus.id)}
                        className="flex items-center space-x-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 text-xs font-bold"
                        title="Reset all booked seats for next day"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        <span>सीटें रीसेट</span>
                      </button>

                      <button
                        onClick={() => {
                          if (confirm(`क्या आप ${bus.name} को हटाना चाहते हैं?`)) {
                            deleteBus(bus.id);
                          }
                        }}
                        className="p-1.5 rounded-lg bg-rose-600/20 hover:bg-rose-600 text-rose-300 hover:text-white transition-colors"
                        title="Delete Bus"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* 2. AUTOMATIONS & AI HUB (CRUCIAL REQUEST) */}
      {/* ============================================================== */}
      {activeTab === 'automations' && (
        <div className="space-y-4">
          <div className="rounded-2xl bg-gradient-to-r from-sky-950/80 via-slate-900 to-indigo-950/80 p-4 border border-sky-700/40">
            <div className="flex items-center space-x-2 text-sky-400 text-xs font-bold uppercase tracking-wider mb-1">
              <Sparkles className="w-4 h-4" />
              <span>Smart City Automated Engines</span>
            </div>
            <h2 className="text-base sm:text-lg font-black text-white">
              शेख़पुरा कनेक्ट ऑटोमेशन एवं इंटेलिजेंस हब
            </h2>
            <p className="text-xs text-slate-300 mt-0.5">
              बिना कोड छुए दैनिक सीट रीसेट, ताज़ा लोकल न्यूज ऑटो-अपडेट और मौसम अलर्ट स्वचालित रूप से चलते हैं।
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {/* Automation 1: Automated Local News Engine */}
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between space-y-3">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="p-2 rounded-xl bg-sky-500/20 text-sky-400">
                      <Newspaper className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white">ऑटो-न्यूज इंजन (Auto News Engine)</h3>
                      <p className="text-[11px] text-slate-400">स्थानीय खबरें स्वतः खोज कर अपडेट करता है</p>
                    </div>
                  </div>

                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    autoNewsEnabled ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-slate-800 text-slate-500'
                  }`}>
                    {autoNewsEnabled ? 'ACTIVE (सक्रिय)' : 'PAUSED'}
                  </span>
                </div>

                <div className="mt-3 p-2.5 rounded-xl bg-slate-950 border border-slate-800/80 text-xs space-y-1">
                  <div className="flex justify-between text-slate-400 text-[11px]">
                    <span>अंतिम ऑटो-सिंक:</span>
                    <span className="text-slate-200 font-medium">{lastNewsSyncTime}</span>
                  </div>
                  <div className="flex justify-between text-slate-400 text-[11px]">
                    <span>आवधिक जांच (Interval):</span>
                    <span className="text-sky-300">प्रत्येक 15 मिनट / लोड पर</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => autoFetchNewsNow(true)}
                  disabled={isAutoSyncingNews}
                  className="w-full flex items-center justify-center space-x-1.5 py-2.5 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 text-white text-xs font-bold shadow-md active:scale-95 disabled:opacity-50 transition-all"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${isAutoSyncingNews ? 'animate-spin' : ''}`} />
                  <span>{isAutoSyncingNews ? 'समाचार खोज रहे हैं...' : '⚡ अभी ताज़ा समाचार लाएं (Fetch News Now)'}</span>
                </button>

                <div className="flex items-center justify-between text-xs text-slate-300 px-1">
                  <span>ऑटोमैटिक बैकग्राउंड अपडेट:</span>
                  <input
                    type="checkbox"
                    checked={autoNewsEnabled}
                    onChange={(e) => setAutoNewsEnabled(e.target.checked)}
                    className="w-4 h-4 accent-sky-500 cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Automation 2: Daily Midnight Bus Seat Reset */}
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between space-y-3">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white">दैनिक मध्यरात्रि सीट रीसेट</h3>
                      <p className="text-[11px] text-slate-400">Midnight (00:00 AM) Auto Reset</p>
                    </div>
                  </div>

                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                    autoSeatResetEnabled ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40' : 'bg-slate-800 text-slate-500'
                  }`}>
                    {autoSeatResetEnabled ? 'ACTIVE (सक्रिय)' : 'PAUSED'}
                  </span>
                </div>

                <div className="mt-3 p-2.5 rounded-xl bg-slate-950 border border-slate-800/80 text-xs space-y-1">
                  <p className="text-[11px] text-slate-300">
                    हर रात 12:00 बजे नई तिथि शुरू होने पर सभी बसों की बुक की गई सीटें स्वतः खाली हो जाती हैं। आपको रोज मैन्युअल रीसेट करने की जरूरत नहीं।
                  </p>
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={resetAllBusSeats}
                  className="w-full flex items-center justify-center space-x-1.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 text-xs font-bold active:scale-95 transition-all"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>आज की सभी सीटें अभी खाली करें (Manual Trigger)</span>
                </button>

                <div className="flex items-center justify-between text-xs text-slate-300 px-1">
                  <span>स्वचालित दैनिक रीसेट सक्षम:</span>
                  <input
                    type="checkbox"
                    checked={autoSeatResetEnabled}
                    onChange={(e) => setAutoSeatResetEnabled(e.target.checked)}
                    className="w-4 h-4 accent-amber-500 cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Automation 3: Live Sheikhpura Weather & Auto City Alert */}
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between space-y-3">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400">
                      <CloudSun className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white">लाइव मौसम व ऑटो-अलर्ट</h3>
                      <p className="text-[11px] text-slate-400">शेखपुरा (25.13°N, 85.85°E)</p>
                    </div>
                  </div>

                  <span className="text-xs font-black text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded-lg border border-amber-500/20">
                    {liveWeather.temp}°C
                  </span>
                </div>

                <div className="mt-3 p-2.5 rounded-xl bg-slate-950 border border-slate-800/80 text-xs space-y-1">
                  <div className="flex justify-between text-[11px]">
                    <span className="text-slate-400">स्थिति:</span>
                    <span className="text-emerald-400 font-bold">{liveWeather.condition}</span>
                  </div>
                  <div className="flex justify-between text-[11px]">
                    <span className="text-slate-400">हवा की गति:</span>
                    <span className="text-slate-300">{liveWeather.windSpeed} km/h</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => refreshLiveWeather(true)}
                  className="w-full flex items-center justify-center space-x-1.5 py-2 rounded-xl bg-emerald-600/30 hover:bg-emerald-600 text-emerald-200 hover:text-white border border-emerald-500/40 text-xs font-bold active:scale-95 transition-all"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>मौसम अपडेट करें & ऑटो-चेतावनी जांचें</span>
                </button>
              </div>
            </div>

            {/* Automation 4: WhatsApp Ticket & Dispatch Automation */}
            <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between space-y-3">
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white">व्हाट्सएप टिकट ऑटो-डिस्पैच</h3>
                      <p className="text-[11px] text-slate-400">wa.me Deep-Link Engine</p>
                    </div>
                  </div>

                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                    READY
                  </span>
                </div>

                <div className="mt-3 p-2.5 rounded-xl bg-slate-950 border border-slate-800/80 text-[11px] text-slate-300 space-y-1">
                  यात्री जब टिकट बुक करता है, सिस्टम स्वतः ऑपरेटर नंबर, PNR, सीट संख्या, बोर्डिंग पॉइंट एवं UPI भुगतान लिंक को फॉर्मेट करके 1-क्लिक व्हाट्सएप पर तैयार रखता है।
                </div>
              </div>

              <div className="pt-2 border-t border-slate-800 text-right">
                <span className="text-[10px] text-emerald-400 font-medium">⚡ Zero setup required • Fully Automated</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* 3. BOOKINGS MANAGER */}
      {/* ============================================================== */}
      {activeTab === 'bookings' && (
        <div className="space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-black text-white">ग्राहक सीट आरक्षण सूची (Bookings)</h2>
              <p className="text-xs text-slate-400">यात्रियों से संपर्क करें, बुकिंग स्थिति बदलें</p>
            </div>

            {/* Filter Pills */}
            <div className="flex space-x-1.5 text-xs">
              {['ALL', 'Confirmed', 'Cancelled'].map((st) => (
                <button
                  key={st}
                  onClick={() => setBookingFilterStatus(st)}
                  className={`px-3 py-1.5 rounded-xl font-bold border transition-all ${
                    bookingFilterStatus === st
                      ? 'bg-amber-500 text-slate-950 border-amber-400'
                      : 'bg-slate-900 text-slate-300 border-slate-800'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>

          {/* Bookings List */}
          <div className="space-y-3">
            {filteredBookings.length === 0 ? (
              <div className="text-center py-10 bg-slate-900/60 rounded-2xl border border-slate-800">
                <Ticket className="w-8 h-8 text-slate-600 mx-auto mb-2" />
                <p className="text-sm text-slate-300">कोई बुकिंग नहीं मिली</p>
              </div>
            ) : (
              filteredBookings.map((bk) => (
                <div
                  key={bk.id}
                  className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-2.5 shadow-md"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs font-mono font-bold text-amber-400">{bk.id}</span>
                        <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded ${
                          bk.status === 'Confirmed' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                        }`}>
                          {bk.status}
                        </span>
                      </div>
                      <h3 className="text-sm font-bold text-white mt-1">{bk.passengerName}</h3>
                      <p className="text-xs text-slate-300">
                        {bk.busName} • {bk.from} ➔ {bk.to}
                      </p>
                      <p className="text-xs text-slate-400 mt-0.5">
                        सीटें: <span className="font-bold text-amber-300">{bk.seats.join(', ')}</span> • बोर्डिंग: {bk.boardingPoint}
                      </p>
                    </div>

                    <div className="text-right">
                      <span className="text-base font-black text-emerald-400">₹{bk.totalAmount}</span>
                      <p className="text-[10px] text-slate-400">{bk.paymentMode}</p>
                      <p className="text-[10px] text-slate-500">{bk.journeyDate}</p>
                    </div>
                  </div>

                  {/* Action Bar for Admin */}
                  <div className="pt-2 border-t border-slate-800 flex items-center justify-between flex-wrap gap-2">
                    <div className="flex space-x-2">
                      <a
                        href={`tel:${bk.passengerPhone}`}
                        className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold active:scale-95"
                      >
                        <PhoneCall className="w-3.5 h-3.5" />
                        <span>कॉल ({bk.passengerPhone})</span>
                      </a>

                      <a
                        href={`https://wa.me/91${bk.passengerPhone}?text=${encodeURIComponent(`नमस्ते ${bk.passengerName} जी, शेखपुरा कनेक्ट बस बुकिंग (ID: ${bk.id}) की पुष्टि के संबंध में संपर्क किया गया है।`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-emerald-700/60 hover:bg-emerald-700 text-emerald-200 border border-emerald-500/30 text-xs font-bold active:scale-95"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        <span>WhatsApp</span>
                      </a>
                    </div>

                    <div className="flex space-x-2">
                      {bk.status !== 'Confirmed' && (
                        <button
                          onClick={() => updateBookingStatus(bk.id, 'Confirmed')}
                          className="px-2.5 py-1 rounded-lg bg-emerald-600/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold"
                        >
                          Confirm
                        </button>
                      )}
                      {bk.status !== 'Cancelled' && (
                        <button
                          onClick={() => {
                            if (confirm(`क्या आप ${bk.id} बुकिंग को रद्द करना चाहते हैं? सीटें पुनः उपलब्ध हो जाएंगी।`)) {
                              cancelBooking(bk.id);
                            }
                          }}
                          className="px-2.5 py-1 rounded-lg bg-rose-600/20 text-rose-300 border border-rose-500/30 text-xs font-bold"
                        >
                          Cancel Booking
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* 4. NEWS MODERATION */}
      {/* ============================================================== */}
      {activeTab === 'news' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-black text-white">स्थानीय समाचार एवं नागरिक रिपोर्ट मॉडरेशन</h2>
              <p className="text-xs text-slate-400">नागरिकों द्वारा भेजी गई खबरों को स्वीकृत/अस्वीकृत करें या नई खबर पोस्ट करें</p>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => autoFetchNewsNow(true)}
                disabled={isAutoSyncingNews}
                className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold shadow-md active:scale-95 disabled:opacity-50"
              >
                <Zap className="w-3.5 h-3.5" />
                <span>{isAutoSyncingNews ? 'अपडेट हो रहा...' : 'ऑटो समाचार लाएं'}</span>
              </button>
              <button
                onClick={() => setShowAddNewsModal(true)}
                className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black shadow-md active:scale-95"
              >
                <Plus className="w-4 h-4" />
                <span>सीधे खबर प्रकाशित करें</span>
              </button>
            </div>
          </div>

          {/* Pending Submissions Queue */}
          <div className="space-y-3">
            <h3 className="text-xs font-black uppercase tracking-wider text-rose-400 flex items-center space-x-1.5">
              <span>समीक्षा हेतु लंबित खबरें (Pending Approval: {pendingNewsCount})</span>
            </h3>

            {pendingNewsCount === 0 ? (
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 text-center text-xs text-slate-400">
                कोई नई खबर लंबित नहीं है। सभी रिपोर्ट समीक्षित हैं!
              </div>
            ) : (
              news.filter(n => n.status === 'pending').map((item) => (
                <div
                  key={item.id}
                  className="p-4 rounded-2xl bg-slate-900 border-2 border-rose-500/40 space-y-3 shadow-lg"
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                    <div className="space-y-1">
                      <div className="flex items-center space-x-2">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300">
                          {item.category}
                        </span>
                        <span className="text-xs text-slate-400">प्रेषक: {item.author}</span>
                      </div>
                      <h4 className="text-sm font-bold text-white">{item.headline}</h4>
                      <p className="text-xs text-slate-300">{item.description}</p>
                    </div>

                    {item.imageUrl && (
                      <img
                        src={item.imageUrl}
                        alt="Submitted"
                        className="w-24 h-24 rounded-xl object-cover bg-slate-950 flex-shrink-0"
                      />
                    )}
                  </div>

                  <div className="pt-2 border-t border-slate-800 flex items-center justify-end space-x-2">
                    <button
                      onClick={() => rejectNews(item.id)}
                      className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-rose-600/20 hover:bg-rose-600 text-rose-300 hover:text-white text-xs font-bold transition-colors"
                    >
                      <X className="w-3.5 h-3.5" />
                      <span>अस्वीकृत (Reject)</span>
                    </button>
                    <button
                      onClick={() => approveNews(item.id)}
                      className="flex items-center space-x-1 px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black shadow-md transition-all active:scale-95"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>स्वीकृत करें & लाइव करें (Approve)</span>
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* All Published News List */}
          <div className="space-y-3 pt-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              लाइव प्रकाशित समाचार (Published News: {news.filter(n => n.status === 'approved').length})
            </h3>
            {news.filter(n => n.status === 'approved').map((item) => (
              <div
                key={item.id}
                className="p-3 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between"
              >
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-white line-clamp-1">{item.headline}</h4>
                  <p className="text-[11px] text-slate-400">{item.date} • {item.category} {item.isAutoFetched && <span className="text-sky-400 font-bold ml-1">• ऑटो-अपडेट</span>}</p>
                </div>
                <button
                  onClick={() => {
                    if (confirm(`क्या आप इस खबर को हटाना चाहते हैं?`)) {
                      deleteNews(item.id);
                    }
                  }}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* 5. TRAINS MANAGER */}
      {/* ============================================================== */}
      {activeTab === 'trains' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-black text-white">ट्रेन समय सारिणी प्रबंधन (Train Manager)</h2>
              <p className="text-xs text-slate-400">शेखपुरा जंक्शन से गुजरने वाली ट्रेनों की सूची प्रबंधित करें</p>
            </div>
            <button
              onClick={() => setShowAddTrainModal(true)}
              className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black shadow-md active:scale-95"
            >
              <Plus className="w-4 h-4" />
              <span>नई ट्रेन जोड़ें</span>
            </button>
          </div>

          <div className="space-y-2.5">
            {trains.map((t) => (
              <div
                key={t.id}
                className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between"
              >
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-mono font-bold text-indigo-400">#{t.trainNumber}</span>
                    <h3 className="text-sm font-bold text-white">{t.trainName}</h3>
                  </div>
                  <p className="text-xs text-slate-300 mt-0.5">
                    {t.fromStation} ➔ {t.toStation} ({t.depTime} - {t.arrTime})
                  </p>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    दिन: {t.daysOfRun} • {t.platform}
                  </p>
                </div>

                <button
                  onClick={() => {
                    if (confirm(`क्या आप ${t.trainName} को हटाना चाहते हैं?`)) {
                      deleteTrain(t.id);
                    }
                  }}
                  className="p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* 6. DIRECTORY & DONORS MANAGER */}
      {/* ============================================================== */}
      {activeTab === 'directory' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-black text-white">डायरेक्टरी संपर्क व रक्तदाता प्रबंधन</h2>
              <p className="text-xs text-slate-400">डॉक्टर्स, मेडिकल स्टोर, कारीगर एवं ब्लड बैंक डेटा</p>
            </div>
            <button
              onClick={() => setShowAddDirectoryModal(true)}
              className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black shadow-md active:scale-95"
            >
              <Plus className="w-4 h-4" />
              <span>नया संपर्क जोड़ें</span>
            </button>
          </div>

          <div className="space-y-2">
            <h3 className="text-xs font-bold uppercase text-red-400 tracking-wider">
              पंजीकृत रक्तदाता (Blood Donors: {bloodDonors.length})
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {bloodDonors.map((bd) => (
                <div
                  key={bd.id}
                  className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between"
                >
                  <div>
                    <span className="text-xs font-bold text-white">{bd.name}</span>
                    <span className="ml-1.5 text-xs font-black text-red-400">({bd.bloodGroup})</span>
                    <p className="text-[11px] text-slate-400">{bd.area} • {bd.phone}</p>
                  </div>
                  <button
                    onClick={() => deleteBloodDonor(bd.id)}
                    className="p-1 rounded text-slate-400 hover:text-rose-400"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-2 pt-2">
            <h3 className="text-xs font-bold uppercase text-slate-400 tracking-wider">
              डायरेक्टरी लिस्टिंग्स ({directory.length})
            </h3>
            <div className="space-y-2">
              {directory.map((item) => (
                <div
                  key={item.id}
                  className="p-3 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between"
                >
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-white">{item.name}</h4>
                    <p className="text-[11px] text-slate-300">{item.specialty} • {item.address}</p>
                    <p className="text-[10px] text-slate-400">कॉल: {item.phone}</p>
                  </div>
                  <button
                    onClick={() => deleteDirectoryItem(item.id)}
                    className="p-1.5 rounded text-slate-400 hover:text-rose-400"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* 7. CITY ALERT BANNER MANAGER */}
      {/* ============================================================== */}
      {activeTab === 'alert' && (
        <div className="space-y-4">
          <div>
            <h2 className="text-base font-black text-white">शहर आपातकालीन सूचना / अलर्ट बैनर</h2>
            <p className="text-xs text-slate-400">
              होम स्क्रीन पर सभी नागरिकों को तुरंत दिखने वाला अलर्ट नोटिस अपडेट करें
            </p>
          </div>

          <form onSubmit={handleSaveAlert} className="p-4 rounded-3xl bg-slate-900 border border-slate-800 space-y-3.5">
            <div className="flex items-center space-x-3">
              <label className="text-xs font-bold text-slate-300">बैनर सक्रिय (Active):</label>
              <input
                type="checkbox"
                checked={alertForm.active}
                onChange={(e) => setAlertForm({ ...alertForm, active: e.target.checked })}
                className="w-4 h-4 accent-amber-500"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">प्राथमिकता (Priority):</label>
              <select
                value={alertForm.priority}
                onChange={(e) => setAlertForm({ ...alertForm, priority: e.target.value })}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
              >
                <option value="high">High Alert (लाल / अम्बर - आपातकालीन)</option>
                <option value="info">Info Notice (नीला - सामान्य सूचना)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">अलर्ट का मुख्य शीर्षक (Title):</label>
              <input
                type="text"
                required
                value={alertForm.title}
                onChange={(e) => setAlertForm({ ...alertForm, title: e.target.value })}
                placeholder="उदा. बिजली आपूर्ति सूचना (Power Cut Notice)"
                className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs sm:text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">पूरी सूचना संदेश (Message):</label>
              <textarea
                required
                rows={3}
                value={alertForm.message}
                onChange={(e) => setAlertForm({ ...alertForm, message: e.target.value })}
                placeholder="उदा. 33KV शेखपुरा ग्रिड में लाइन मरम्मत कार्य के कारण आज..."
                className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs sm:text-sm resize-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">जारी करने का समय:</label>
                <input
                  type="text"
                  value={alertForm.issuedAt}
                  onChange={(e) => setAlertForm({ ...alertForm, issuedAt: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">जारीकर्ता (Authority):</label>
                <input
                  type="text"
                  value={alertForm.issuedBy}
                  onChange={(e) => setAlertForm({ ...alertForm, issuedBy: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs sm:text-sm shadow-md active:scale-95"
            >
              अलर्ट बैनर सहेजें (Update Banner)
            </button>
          </form>
        </div>
      )}

      {/* ============================================================== */}
      {/* 8. BULK IMPORT ENGINE */}
      {/* ============================================================== */}
      {activeTab === 'bulk' && (
        <div className="space-y-4">
          <div>
            <h2 className="text-base font-black text-white">बल्क डेटा इम्पोर्ट (CSV / JSON Bulk Importer)</h2>
            <p className="text-xs text-slate-400">
              एक साथ कई बसें, ट्रेनें या डायरेक्टरी रिकॉर्ड्स एक्सेल / CSV या JSON से तुरंत इम्पोर्ट करें
            </p>
          </div>

          <div className="p-4 rounded-3xl bg-slate-900 border border-slate-800 space-y-4">
            {bulkError && (
              <div className="p-3 rounded-xl bg-rose-500/20 border border-rose-500/40 text-rose-300 text-xs">
                {bulkError}
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1.5">
                इम्पोर्ट करने का प्रकार चुनें (Select Category):
              </label>
              <div className="flex space-x-2">
                {[
                  { id: 'buses', label: 'Buses (बसें)' },
                  { id: 'trains', label: 'Trains (ट्रेनें)' },
                  { id: 'directory', label: 'Directory (डायरेक्टरी)' }
                ].map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setBulkType(cat.id)}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold border transition-all ${
                      bulkType === cat.id
                        ? 'bg-amber-500 text-slate-950 border-amber-400'
                        : 'bg-slate-950 text-slate-400 border-slate-800'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                CSV या JSON फाइल चुनें:
              </label>
              <input
                type="file"
                accept=".csv, .json, text/csv, application/json"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onload = (event) => {
                      setBulkInputText(event.target?.result || '');
                    };
                    reader.readAsText(file);
                  }
                }}
                className="w-full text-xs text-slate-400 file:mr-3 file:py-2 file:px-3 file:rounded-xl file:border-0 file:text-xs file:font-bold file:bg-slate-800 file:text-amber-300 hover:file:bg-slate-700 cursor-pointer"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="text-xs font-bold text-slate-300">
                  या यहाँ सीधे टेक्स्ट / CSV पेस्ट करें:
                </label>
                <button
                  type="button"
                  onClick={() => {
                    if (bulkType === 'buses') {
                      setBulkInputText(
`name,busNumber,from,to,departureTime,arrivalTime,duration,busType,price,totalSeats,operatorPhone
Baba Deluxe,BR-52-A-9011,Sheikhpura,Patna,05:30 AM,09:00 AM,3h 30m,AC Seater,230,36,9430123456
Magadh Star,BR-21-P-3322,Sheikhpura,Bihar Sharif,06:45 AM,08:00 AM,1h 15m,Non-AC,80,40,9835123456`
                      );
                    } else if (bulkType === 'trains') {
                      setBulkInputText(
`trainNumber,trainName,hindiName,fromStation,toStation,depTime,arrTime,platform,daysOfRun
03617,Kiul - Gaya Special,किऊल - गया स्पेशल,Sheikhpura Jn (SHK),Gaya Jn (GAYA),11:30 AM,02:15 PM,Platform 2,Daily`
                      );
                    } else {
                      setBulkInputText(
`category,name,specialty,address,timing,phone
doctors,Dr. Manish Kumar,Eye Specialist (नेत्र रोग),Katra Chowk Sheikhpura,10:00 AM - 02:00 PM,9430998877`
                      );
                    }
                  }}
                  className="text-[11px] text-amber-400 hover:underline"
                >
                  सैंपल डेटा भरें (Load Sample Format)
                </button>
              </div>

              <textarea
                rows={6}
                value={bulkInputText}
                onChange={(e) => setBulkInputText(e.target.value)}
                placeholder="name,busNumber,from,to,departureTime,price..."
                className="w-full p-3 rounded-2xl bg-slate-950 border border-slate-700 text-white font-mono text-xs focus:border-amber-500 focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={handleBulkSubmit}
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs sm:text-sm shadow-md active:scale-95"
            >
              डेटा पार्स करें एवं डेटाबेस में जोड़ें (Import Now)
            </button>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* 9. FOUNDER, CREATOR OWNERSHIP & OFFICIAL WEB SETTINGS */}
      {/* ============================================================== */}
      {activeTab === 'branding' && (
        <div className="space-y-4">
          <div>
            <h2 className="text-base font-black text-white flex items-center space-x-2">
              <Award className="w-5 h-5 text-amber-400" />
              <span>संस्थापक स्वामित्व, परिकल्पना एवं वेबसाइट प्रबंधन</span>
            </h2>
            <p className="text-xs text-slate-400">
              इस ऐप की मूल अवधारणा और आपके स्वामित्व का विवरण यहाँ से नियंत्रित करें। यह ऐप के होम, फुटर और परिचय में लाइव दिखाई देगा।
            </p>
          </div>

          {/* Form */}
          <form 
            onSubmit={(e) => {
              e.preventDefault();
              updateFounderInfo(founderForm);
            }} 
            className="p-4 sm:p-5 rounded-3xl bg-slate-900 border border-slate-800 space-y-4"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  संस्थापक / क्रिएटर का नाम (Founder Name) *
                </label>
                <input
                  type="text"
                  required
                  value={founderForm.name}
                  onChange={(e) => setFounderForm({ ...founderForm, name: e.target.value })}
                  placeholder="उदा. सूरज आर्य (Suraj Arya)"
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs sm:text-sm focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  पद / भूमिका (Designation / Role) *
                </label>
                <input
                  type="text"
                  required
                  value={founderForm.role}
                  onChange={(e) => setFounderForm({ ...founderForm, role: e.target.value })}
                  placeholder="उदा. Founder & Creator (संस्थापक)"
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs sm:text-sm focus:border-amber-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  आधिकारिक वेबसाइट URL (Official Web Link)
                </label>
                <input
                  type="url"
                  value={founderForm.website}
                  onChange={(e) => setFounderForm({ ...founderForm, website: e.target.value })}
                  placeholder="https://sheikhpuraconnect.web.app"
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs font-mono focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  पोर्टफोलियो या पर्सनल वेबसाइट (Portfolio Link)
                </label>
                <input
                  type="url"
                  value={founderForm.portfolioUrl}
                  onChange={(e) => setFounderForm({ ...founderForm, portfolioUrl: e.target.value })}
                  placeholder="https://surajarya.in"
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs font-mono focus:border-amber-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  संस्थापक ईमेल (Email Address)
                </label>
                <input
                  type="email"
                  value={founderForm.email}
                  onChange={(e) => setFounderForm({ ...founderForm, email: e.target.value })}
                  placeholder="surajarya363@gmail.com"
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs font-mono focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  व्हाट्सएप नंबर (WhatsApp Connect)
                </label>
                <input
                  type="text"
                  value={founderForm.whatsapp}
                  onChange={(e) => setFounderForm({ ...founderForm, whatsapp: e.target.value })}
                  placeholder="919835123456"
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs font-mono focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  स्थान (Location)
                </label>
                <input
                  type="text"
                  value={founderForm.location}
                  onChange={(e) => setFounderForm({ ...founderForm, location: e.target.value })}
                  placeholder="शेखपुरा, बिहार"
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs focus:border-amber-500 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-300 mb-1">
                संस्थापक संदेश एवं विज़न (Founder's Vision / Bio) *
              </label>
              <textarea
                rows={3}
                required
                value={founderForm.bio}
                onChange={(e) => setFounderForm({ ...founderForm, bio: e.target.value })}
                placeholder="शेखपुरा के नागरिकों, दूर-दराज के यात्रियों और मरीजों की सुविधा के लिए इस सम्पूर्ण डिजिटल प्लेटफॉर्म की परिकल्पना और निर्माण सूरज आर्य द्वारा किया गया है..."
                className="w-full p-3 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs leading-relaxed focus:border-amber-500 focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  ऐप वर्शन (App Version)
                </label>
                <input
                  type="text"
                  value={founderForm.version}
                  onChange={(e) => setFounderForm({ ...founderForm, version: e.target.value })}
                  placeholder="v2.5.0 Pro"
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs font-mono focus:border-amber-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">
                  कॉपीराइट वर्ष (Copyright Year)
                </label>
                <input
                  type="text"
                  value={founderForm.copyrightYear}
                  onChange={(e) => setFounderForm({ ...founderForm, copyrightYear: e.target.value })}
                  placeholder="2026"
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs font-mono focus:border-amber-500 focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs sm:text-sm shadow-md active:scale-95 transition-all flex items-center justify-center space-x-1.5"
            >
              <Award className="w-4 h-4" />
              <span>संस्थापक एवं वेबसाइट जानकारी सहेजें (Save Branding Details)</span>
            </button>
          </form>

          {/* Live Preview Card */}
          <div className="p-4 rounded-3xl bg-slate-900/60 border border-slate-800 space-y-2">
            <span className="text-xs font-bold uppercase text-slate-400">
              लाइव प्रीव्यू (यह होमपेज व परिचय में इस प्रकार दिखेगा):
            </span>
            <div className="p-4 rounded-2xl bg-indigo-950/40 border border-indigo-500/30 flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center space-x-3">
                <div className="w-11 h-11 rounded-xl bg-amber-400/20 text-amber-300 border border-amber-400/40 flex items-center justify-center font-black">
                  SK
                </div>
                <div>
                  <h4 className="text-sm font-extrabold text-white flex items-center space-x-1.5">
                    <span>{founderForm.name}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-sky-400" />
                  </h4>
                  <p className="text-xs text-amber-300">{founderForm.role} • {founderForm.location}</p>
                </div>
              </div>
              <div className="flex items-center space-x-2">
                <span className="text-[10px] px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 font-mono">
                  {founderForm.website}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* 10. STUDENTS CORNER MANAGER */}
      {/* ============================================================== */}
      {activeTab === 'students' && (
        <div className="space-y-4 animate-in fade-in">
          {/* Sub Navigation */}
          <div className="flex items-center justify-between flex-wrap gap-2">
            <div className="flex space-x-1.5 overflow-x-auto pb-1 scrollbar-none">
              {[
                { id: 'coaching', label: `कोचिंग (${(studentsCorner?.coaching || []).length})` },
                { id: 'libraries', label: `लाइब्रेरी (${(studentsCorner?.libraries || []).length})` },
                { id: 'cyberCafes', label: `साइबर कैफ़े (${(studentsCorner?.cyberCafes || []).length})` },
                { id: 'examSpecials', label: `परीक्षा परिवहन (${(studentsCorner?.examSpecials || []).length})` },
                { id: 'officialLinks', label: `सरकारी लिंक (${(studentsCorner?.officialLinks || []).length})` },
              ].map(sub => (
                <button
                  key={sub.id}
                  onClick={() => setStudentAdminTab(sub.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all border ${
                    studentAdminTab === sub.id
                      ? 'bg-amber-500 text-slate-950 border-amber-400 font-black'
                      : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
                  }`}
                >
                  {sub.label}
                </button>
              ))}
            </div>

            <button
              onClick={() => setShowAddStudentModal(true)}
              className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-black text-xs shadow-md active:scale-95 transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>नया जोड़ें (Add Item)</span>
            </button>
          </div>

          {/* List of current sub-tab items */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {(studentsCorner?.[studentAdminTab] || []).map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="text-sm font-black text-white">{item.name || item.title}</h4>
                    <button
                      onClick={() => {
                        if (window.confirm("क्या आप इस प्रविष्टि को हटाना चाहते हैं?")) {
                          deleteStudentItem(studentAdminTab, item.id);
                        }
                      }}
                      className="p-1.5 rounded-lg bg-rose-500/20 text-rose-400 hover:bg-rose-500 hover:text-white transition-colors"
                      title="हटाएं (Delete)"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-xs text-amber-300 mt-0.5">{item.specialty || item.services || item.route || item.sub || item.timing}</p>
                  {item.address && <p className="text-[11px] text-slate-400 mt-1">📍 {item.address}</p>}
                  {item.phone && <p className="text-[11px] text-slate-300 mt-0.5">📞 {item.phone}</p>}
                  {item.contact && <p className="text-[11px] text-slate-300 mt-0.5">📞 {item.contact}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* 11. MANDI BHAV & UTILITIES MANAGER */}
      {/* ============================================================== */}
      {activeTab === 'mandi' && (
        <div className="space-y-4 animate-in fade-in">
          {/* Header with Timestamp Update */}
          <div className="p-4 rounded-3xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xl">
            <div className="space-y-1">
              <h3 className="text-sm font-black text-white flex items-center space-x-2">
                <Wheat className="w-4 h-4 text-amber-400" />
                <span>शेखपुरा थोक मंडी भाव नियंत्रण (Mandi Rates Admin)</span>
              </h3>
              <p className="text-xs text-slate-400">
                वर्तमान समय टैग: <span className="text-emerald-400 font-bold">{mandiBhav?.lastUpdated}</span>
              </p>
            </div>

            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={mandiTimeInput}
                onChange={(e) => setMandiTimeInput(e.target.value)}
                placeholder="समय टैग लिखें..."
                className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs w-52"
              />
              <button
                onClick={() => updateMandiTimestamp(mandiTimeInput)}
                className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs active:scale-95"
              >
                समय अपडेट करें
              </button>
            </div>
          </div>

          {/* Quick Add Mandi Item Card */}
          <div className="p-4 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold uppercase text-amber-400 tracking-wider">
                नया मंडी भाव उत्पाद जोड़ें (Add Mandi Item)
              </h4>
              <button
                onClick={() => setShowAddMandiModal(!showAddMandiModal)}
                className="text-xs text-sky-400 font-bold hover:underline"
              >
                {showAddMandiModal ? 'फॉर्म छिपाएं' : '+ नया जोड़ें'}
              </button>
            </div>

            {showAddMandiModal && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newMandiItem.name || !newMandiItem.rate) return;
                  addMandiItem(newMandiItem);
                  setNewMandiItem({ name: '', hindiName: '', category: 'sabzi', rate: 20, unit: 'प्रति किलो', trend: 'stable', note: '' });
                  setShowAddMandiModal(false);
                }}
                className="p-3 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5 text-xs"
              >
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  <div>
                    <label className="block text-slate-400 mb-0.5">नाम (English)</label>
                    <input
                      type="text"
                      required
                      placeholder="उदा. Potato"
                      value={newMandiItem.name}
                      onChange={(e) => setNewMandiItem({ ...newMandiItem, name: e.target.value })}
                      className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-white text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-0.5">नाम (हिन्दी)</label>
                    <input
                      type="text"
                      placeholder="उदा. आलू नया"
                      value={newMandiItem.hindiName}
                      onChange={(e) => setNewMandiItem({ ...newMandiItem, hindiName: e.target.value })}
                      className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-white text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-0.5">श्रेणी (Category)</label>
                    <select
                      value={newMandiItem.category}
                      onChange={(e) => setNewMandiItem({ ...newMandiItem, category: e.target.value })}
                      className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-white text-xs"
                    >
                      <option value="sabzi">सब्जी (Vegetable)</option>
                      <option value="anaj">अनाज व दलहन (Grain)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-0.5">दर (₹ Rate)</label>
                    <input
                      type="number"
                      required
                      value={newMandiItem.rate}
                      onChange={(e) => setNewMandiItem({ ...newMandiItem, rate: e.target.value })}
                      className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-white text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-0.5">इकाई (Unit)</label>
                    <input
                      type="text"
                      value={newMandiItem.unit}
                      onChange={(e) => setNewMandiItem({ ...newMandiItem, unit: e.target.value })}
                      className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-white text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 mb-0.5">ट्रेंड (Trend)</label>
                    <select
                      value={newMandiItem.trend}
                      onChange={(e) => setNewMandiItem({ ...newMandiItem, trend: e.target.value })}
                      className="w-full px-2.5 py-1.5 rounded-lg bg-slate-900 border border-slate-700 text-white text-xs"
                    >
                      <option value="stable">स्थिर (Stable)</option>
                      <option value="up">तेजी (Up)</option>
                      <option value="down">गिरावट (Down)</option>
                    </select>
                  </div>
                </div>

                <button
                  type="submit"
                  className="py-2 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs"
                >
                  सुरक्षित करें (Save Mandi Item)
                </button>
              </form>
            )}
          </div>

          {/* Mandi Items Rates Quick Editor Table */}
          <div className="rounded-3xl bg-slate-900 border border-slate-800 p-4 shadow-xl space-y-3">
            <h4 className="text-xs font-bold uppercase text-slate-400">
              दैनिक भाव त्वरित संपादन (Edit Mandi Rates Directly)
            </h4>

            <div className="space-y-2">
              {(mandiBhav?.items || []).map((it) => (
                <div
                  key={it.id}
                  className="p-3 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between flex-wrap gap-2 text-xs"
                >
                  <div className="min-w-[140px]">
                    <span className="font-bold text-white block">{it.hindiName || it.name}</span>
                    <span className="text-[11px] text-slate-400">{it.unit} • {it.category}</span>
                  </div>

                  <div className="flex items-center space-x-2">
                    <span className="text-slate-400">₹</span>
                    <input
                      type="number"
                      defaultValue={it.rate}
                      id={`mandi-rate-${it.id}`}
                      className="w-20 px-2 py-1 rounded-lg bg-slate-900 border border-slate-700 text-white font-bold font-mono text-xs"
                    />

                    <select
                      defaultValue={it.trend}
                      id={`mandi-trend-${it.id}`}
                      className="px-2 py-1 rounded-lg bg-slate-900 border border-slate-700 text-white text-xs"
                    >
                      <option value="stable">स्थिर</option>
                      <option value="up">तेजी</option>
                      <option value="down">गिरावट</option>
                    </select>

                    <button
                      onClick={() => {
                        const rateEl = document.getElementById(`mandi-rate-${it.id}`);
                        const trendEl = document.getElementById(`mandi-trend-${it.id}`);
                        if (rateEl && trendEl) {
                          updateMandiRate(it.id, rateEl.value, trendEl.value);
                        }
                      }}
                      className="px-3 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs"
                    >
                      सहेजें
                    </button>

                    <button
                      onClick={() => {
                        if (window.confirm("क्या आप इसे हटाना चाहते हैं?")) {
                          deleteMandiItem(it.id);
                        }
                      }}
                      className="p-1.5 rounded-lg bg-rose-500/20 text-rose-400 hover:bg-rose-500 hover:text-white"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* 12. COMMUNITY HELP & LOST AND FOUND MODERATION */}
      {/* ============================================================== */}
      {activeTab === 'help' && (
        <div className="space-y-4 animate-in fade-in">
          {/* Header & Filter */}
          <div className="p-4 rounded-3xl bg-slate-900 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xl">
            <div>
              <h3 className="text-sm font-black text-white flex items-center space-x-2">
                <HelpCircle className="w-4 h-4 text-rose-400" />
                <span>खोया-पाया & आपातकालीन मदद मॉडरेशन ({communityHelp.length})</span>
              </h3>
              <p className="text-xs text-slate-400">
                नागरिकों द्वारा सबमिट की गई सूचनाओं का सत्यापन एवं प्रबंधन।
              </p>
            </div>

            {/* Filter */}
            <div className="flex space-x-1.5">
              {[
                { id: 'all', label: 'सभी' },
                { id: 'pending', label: `प्रतीक्षारत (${pendingHelpCount})` },
                { id: 'approved', label: 'स्वीकृत (Live)' },
                { id: 'rejected', label: 'अस्वीकृत' },
              ].map(f => (
                <button
                  key={f.id}
                  onClick={() => setHelpAdminFilter(f.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border ${
                    helpAdminFilter === f.id
                      ? 'bg-rose-600 text-white border-rose-500 font-black'
                      : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          {/* List of Alerts */}
          <div className="space-y-3">
            {(communityHelp || [])
              .filter(h => helpAdminFilter === 'all' || h.status === helpAdminFilter)
              .map((alert) => (
                <div
                  key={alert.id}
                  className="p-4 rounded-2xl bg-slate-900 border border-slate-800 shadow-md flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${
                          alert.status === 'approved'
                            ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                            : alert.status === 'pending'
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 animate-pulse'
                            : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                        }`}>
                          {alert.status === 'approved' ? 'स्वीकृत (Live)' : alert.status === 'pending' ? 'प्रतीक्षारत (Pending)' : 'अस्वीकृत'}
                        </span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                          {alert.category}
                        </span>
                      </div>
                      <span className="text-[11px] text-slate-400">{alert.date}</span>
                    </div>

                    <h4 className="text-sm font-black text-white">{alert.title}</h4>
                    <p className="text-xs text-rose-300 mt-0.5">📍 {alert.location}</p>
                    <p className="text-xs text-slate-300 mt-1 bg-slate-950/60 p-2.5 rounded-xl border border-slate-800">
                      {alert.description}
                    </p>
                    <p className="text-[11px] text-slate-400 mt-1">
                      संपर्क: <strong className="text-white">{alert.contactName}</strong> (📞 {alert.contactPhone})
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-between border-t border-slate-800 pt-2.5">
                    <div className="flex items-center space-x-2">
                      {alert.status !== 'approved' && (
                        <button
                          onClick={() => approveHelpAlert(alert.id)}
                          className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md active:scale-95"
                        >
                          ✓ स्वीकृत करें (Approve)
                        </button>
                      )}
                      {alert.status !== 'rejected' && (
                        <button
                          onClick={() => rejectHelpAlert(alert.id)}
                          className="px-3 py-1.5 rounded-xl bg-amber-600/30 hover:bg-amber-600 text-amber-200 hover:text-white font-bold text-xs active:scale-95"
                        >
                          अस्वीकृत करें (Reject)
                        </button>
                      )}
                    </div>

                    <button
                      onClick={() => {
                        if (window.confirm("क्या आप इस सूचना को हटाना चाहते हैं?")) {
                          deleteHelpAlert(alert.id);
                        }
                      }}
                      className="p-2 rounded-xl bg-rose-500/20 text-rose-400 hover:bg-rose-500 hover:text-white transition-colors"
                      title="हटाएं"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* MODAL: ADD STUDENT CORNER ITEM */}
      {/* ============================================================== */}
      {showAddStudentModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-5 max-h-[90vh] overflow-y-auto shadow-2xl relative text-xs">
            <button
              onClick={() => setShowAddStudentModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-base font-black text-white mb-3">
              छात्र कॉर्नर में प्रविष्टि जोड़ें ({studentAdminTab})
            </h3>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                addStudentItem(studentAdminTab, newStudentItem);
                setShowAddStudentModal(false);
              }}
              className="space-y-3"
            >
              <div>
                <label className="block font-bold text-slate-300 mb-1">नाम / शीर्षक *</label>
                <input
                  type="text"
                  required
                  value={newStudentItem.name || newStudentItem.title}
                  onChange={(e) => setNewStudentItem({ ...newStudentItem, name: e.target.value, title: e.target.value })}
                  placeholder="उदा. चाणक्य क्लासेज / विद्या भारती लाइब्रेरी"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-300 mb-1">कोर्स / विशेषता / सेवाएं</label>
                <input
                  type="text"
                  value={newStudentItem.specialty || newStudentItem.services}
                  onChange={(e) => setNewStudentItem({ ...newStudentItem, specialty: e.target.value, services: e.target.value })}
                  placeholder="उदा. BSSC स्पेशल / 24x7 AC लाइब्रेरी"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">फोन नंबर</label>
                  <input
                    type="text"
                    value={newStudentItem.phone || newStudentItem.contact}
                    onChange={(e) => setNewStudentItem({ ...newStudentItem, phone: e.target.value, contact: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">स्थान / पता</label>
                  <input
                    type="text"
                    value={newStudentItem.address}
                    onChange={(e) => setNewStudentItem({ ...newStudentItem, address: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs active:scale-95 transition-all mt-2"
              >
                प्रविष्टि सुरक्षित करें (Save Entry)
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* MODAL: EDIT BUS */}
      {/* ============================================================== */}
      <EditBusModal
        bus={editingBus}
        isOpen={Boolean(editingBus)}
        onClose={() => setEditingBus(null)}
        onSave={updateBus}
      />

      {/* ============================================================== */}
      {/* MODAL: ADD BUS */}
      {/* ============================================================== */}
      {showAddBusModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-5 max-h-[90vh] overflow-y-auto shadow-2xl relative">
            <button
              onClick={() => setShowAddBusModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-base font-black text-white mb-3">नई बस जोड़ें (Add Bus)</h3>

            <form onSubmit={handleCreateBus} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">बस का नाम *</label>
                <input
                  type="text"
                  required
                  value={newBus.name}
                  onChange={(e) => setNewBus({ ...newBus, name: e.target.value })}
                  placeholder="उदा. बाबा ट्रेवल्स"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">गाड़ी नंबर</label>
                  <input
                    type="text"
                    value={newBus.busNumber}
                    onChange={(e) => setNewBus({ ...newBus, busNumber: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">किराया (₹) *</label>
                  <input
                    type="number"
                    required
                    value={newBus.price}
                    onChange={(e) => setNewBus({ ...newBus, price: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">कहाँ से (From)</label>
                  <input
                    type="text"
                    value={newBus.from}
                    onChange={(e) => setNewBus({ ...newBus, from: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">कहाँ तक (To)</label>
                  <input
                    type="text"
                    value={newBus.to}
                    onChange={(e) => setNewBus({ ...newBus, to: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">प्रस्थान (Departure)</label>
                  <input
                    type="text"
                    value={newBus.departureTime}
                    onChange={(e) => setNewBus({ ...newBus, departureTime: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">आगमन (Arrival)</label>
                  <input
                    type="text"
                    value={newBus.arrivalTime}
                    onChange={(e) => setNewBus({ ...newBus, arrivalTime: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">बस प्रकार (Type)</label>
                  <input
                    type="text"
                    value={newBus.busType}
                    onChange={(e) => setNewBus({ ...newBus, busType: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">कुल सीटें</label>
                  <input
                    type="number"
                    value={newBus.totalSeats}
                    onChange={(e) => setNewBus({ ...newBus, totalSeats: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">ऑपरेटर मोबाइल नंबर *</label>
                <input
                  type="tel"
                  required
                  value={newBus.operatorPhone}
                  onChange={(e) => setNewBus({ ...newBus, operatorPhone: e.target.value })}
                  placeholder="9430123456"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">बोर्डिंग पॉइंट्स (कॉमा से अलग करें)</label>
                <input
                  type="text"
                  value={newBus.boardingPoints}
                  onChange={(e) => setNewBus({ ...newBus, boardingPoints: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                />
              </div>

              <button
                type="submit"
                className="w-full mt-2 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs sm:text-sm active:scale-95"
              >
                बस सहेजें (Save Bus)
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* MODAL: ADD TRAIN */}
      {/* ============================================================== */}
      {showAddTrainModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-5 max-h-[90vh] overflow-y-auto shadow-2xl relative">
            <button
              onClick={() => setShowAddTrainModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-base font-black text-white mb-3">नई ट्रेन जोड़ें (Add Train)</h3>

            <form onSubmit={handleCreateTrain} className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">ट्रेन नंबर *</label>
                  <input
                    type="text"
                    required
                    value={newTrain.trainNumber}
                    onChange={(e) => setNewTrain({ ...newTrain, trainNumber: e.target.value })}
                    placeholder="13331"
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">प्लेटफ़ॉर्म</label>
                  <input
                    type="text"
                    value={newTrain.platform}
                    onChange={(e) => setNewTrain({ ...newTrain, platform: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">ट्रेन का नाम (English) *</label>
                <input
                  type="text"
                  required
                  value={newTrain.trainName}
                  onChange={(e) => setNewTrain({ ...newTrain, trainName: e.target.value })}
                  placeholder="Dhanbad - Patna Intercity"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">हिंदी नाम</label>
                <input
                  type="text"
                  value={newTrain.hindiName}
                  onChange={(e) => setNewTrain({ ...newTrain, hindiName: e.target.value })}
                  placeholder="धनबाद - पटना इंटरसिटी"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">कहाँ से (From)</label>
                  <input
                    type="text"
                    value={newTrain.fromStation}
                    onChange={(e) => setNewTrain({ ...newTrain, fromStation: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">कहाँ तक (To)</label>
                  <input
                    type="text"
                    value={newTrain.toStation}
                    onChange={(e) => setNewTrain({ ...newTrain, toStation: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">रवानगी (Dep Time)</label>
                  <input
                    type="text"
                    value={newTrain.depTime}
                    onChange={(e) => setNewTrain({ ...newTrain, depTime: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">आगमन (Arr Time)</label>
                  <input
                    type="text"
                    value={newTrain.arrTime}
                    onChange={(e) => setNewTrain({ ...newTrain, arrTime: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">चलने के दिन (Days of Run)</label>
                <input
                  type="text"
                  value={newTrain.daysOfRun}
                  onChange={(e) => setNewTrain({ ...newTrain, daysOfRun: e.target.value })}
                  placeholder="Daily"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                />
              </div>

              <button
                type="submit"
                className="w-full mt-2 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs sm:text-sm active:scale-95"
              >
                ट्रेन शेड्यूल सहेजें (Save Train)
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* MODAL: ADD DIRECTORY ITEM */}
      {/* ============================================================== */}
      {showAddDirectoryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-5 max-h-[90vh] overflow-y-auto shadow-2xl relative">
            <button
              onClick={() => setShowAddDirectoryModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-base font-black text-white mb-3">डायरेक्टरी संपर्क जोड़ें</h3>

            <form onSubmit={handleCreateDirectory} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">श्रेणी (Category)</label>
                <select
                  value={newDirItem.category}
                  onChange={(e) => setNewDirItem({ ...newDirItem, category: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                >
                  <option value="doctors">डॉक्टर व क्लीनिक (Doctors)</option>
                  <option value="medical">24x7 मेडिकल स्टोर (Pharmacy)</option>
                  <option value="services">प्लंबर, इलेक्ट्रीशियन, मैकेनिक</option>
                  <option value="shops">स्थानीय दुकान व व्यवसाय</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">नाम / प्रतिष्ठान का नाम *</label>
                <input
                  type="text"
                  required
                  value={newDirItem.name}
                  onChange={(e) => setNewDirItem({ ...newDirItem, name: e.target.value })}
                  placeholder="उदा. डॉ. आर. के. वर्मा"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">विशेषज्ञता / सेवा विवरण</label>
                <input
                  type="text"
                  value={newDirItem.specialty}
                  onChange={(e) => setNewDirItem({ ...newDirItem, specialty: e.target.value })}
                  placeholder="उदा. हृदय रोग विशेषज्ञ"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">पता / स्थान</label>
                <input
                  type="text"
                  value={newDirItem.address}
                  onChange={(e) => setNewDirItem({ ...newDirItem, address: e.target.value })}
                  placeholder="कटरा चौक, शेखपुरा"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">मोबाइल नंबर *</label>
                  <input
                    type="tel"
                    required
                    value={newDirItem.phone}
                    onChange={(e) => setNewDirItem({ ...newDirItem, phone: e.target.value })}
                    placeholder="9430123456"
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">शुल्क / फीस</label>
                  <input
                    type="text"
                    value={newDirItem.fee}
                    onChange={(e) => setNewDirItem({ ...newDirItem, fee: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full mt-2 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs sm:text-sm active:scale-95"
              >
                संपर्क सहेजें (Save Listing)
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* MODAL: DIRECT PUBLISH NEWS */}
      {/* ============================================================== */}
      {showAddNewsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-5 max-h-[90vh] overflow-y-auto shadow-2xl relative">
            <button
              onClick={() => setShowAddNewsModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-base font-black text-white mb-3">सीधे समाचार प्रकाशित करें</h3>

            <form onSubmit={handleCreateNews} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">समाचार का मुख्य शीर्षक *</label>
                <input
                  type="text"
                  required
                  value={newNews.headline}
                  onChange={(e) => setNewNews({ ...newNews, headline: e.target.value })}
                  placeholder="उदा. शेखपुरा में नए फ्लाईओवर का कार्य शुरू"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">श्रेणी (Category)</label>
                <select
                  value={newNews.category}
                  onChange={(e) => setNewNews({ ...newNews, category: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                >
                  <option value="विकास / Infrastructure">विकास / Infrastructure</option>
                  <option value="यातायात / Roads">यातायात / Roads</option>
                  <option value="स्वास्थ्य / Health">स्वास्थ्य / Health</option>
                  <option value="कृषि / Agriculture">कृषि / Agriculture</option>
                  <option value="शहर का कार्यक्रम / City Event">शहर का कार्यक्रम / City Event</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">पूरा विवरण *</label>
                <textarea
                  required
                  rows={4}
                  value={newNews.description}
                  onChange={(e) => setNewNews({ ...newNews, description: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs resize-none"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">फोटो URL</label>
                <input
                  type="url"
                  value={newNews.imageUrl}
                  onChange={(e) => setNewNews({ ...newNews, imageUrl: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                />
              </div>

              <button
                type="submit"
                className="w-full mt-2 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs sm:text-sm active:scale-95"
              >
                तुरंत प्रकाशित करें (Publish Now)
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
