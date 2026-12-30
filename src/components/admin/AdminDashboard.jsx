import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { EditBusModal } from './EditBusModal';
import { formatTimeAgo } from '../../utils/timeAgo';
import { FacebookIcon } from '../common/FacebookIcon';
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
  HeartPulse,
  Copy,
  Download,
  Ban,
  LayoutDashboard,
  Star,
  Coins,
  AlertCircle,
  CheckSquare,
  Square,
  School,
  Car,
  Search
} from 'lucide-react';

export const AdminDashboard = () => {
  const { 
    adminAuth, 
    logoutAdmin, 
    buses, 
    addBus, 
    updateBus, 
    deleteBus, 
    duplicateBus,
    toggleSeatBlock,
    resetBusSeats,
    resetAllBusSeats,
    bookings,
    updateBookingStatus,
    cancelBooking,
    trains,
    addTrain,
    deleteTrain,
    updateTrainStatus,
    updateTrain,
    trainSettings,
    saveTrainSettings,
    directory,
    addDirectoryItem,
    deleteDirectoryItem,
    toggleDirectoryFeatured,
    toggleDirectoryVerified,
    bloodDonors,
    addBloodDonor,
    deleteBloodDonor,
    news,
    publishNewsDirect,
    approveNews,
    rejectNews,
    deleteNews,
    rssFeeds = [],
    addRssFeed,
    deleteRssFeed,
    toggleRssFeed,
    cityAlert,
    updateCityAlert,
    bulkImport,
    seedToFirestore,
    resetAllToSampleData,
    firebaseStatus,

    // App Features Visibility
    appFeatures,
    toggleAppFeature,
    updateAllAppFeatures,

    // Schools & Colleges
    schoolsColleges = [],
    addSchoolCollege,
    updateSchoolCollege,
    deleteSchoolCollege,
    toggleAdmissionStatus,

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
    updateMandiAllRates,
    addMandiItem,
    deleteMandiItem,
    updateMandiTimestamp,
    goldSilverRates,
    updateGoldSilverRate,
    updateGoldSilverAllRates,
    updateGoldSilverTimestamp,
    autoBullionEnabled,
    setAutoBullionEnabled,
    isSyncingBullion,
    syncBullionRatesNow,
    blockedNumbers,
    addBlockedNumber,
    removeBlockedNumber,
    utilities,
    updateUtilityItem,
    addUtilityItem,
    deleteUtilityItem,

    // Community Help / Khoya-Paya
    communityHelp,
    submitHelpAlert,
    approveHelpAlert,
    rejectHelpAlert,
    deleteHelpAlert,

    // Vehicles & Cabs
    vehicles = [],
    addVehicle,
    updateVehicle,
    deleteVehicle,
    toggleVehicleAvailability,
    toggleVehicleVerified,
    showVehicleRatings = true,
    toggleShowVehicleRatings,

    // Citizen Reports
    wrongInfoReports = [],
    resolveWrongInfoReport,
    deleteWrongInfoReport
  } = useApp();

  // Admin active sub-tab: 'overview', 'modules', 'buses', 'bookings', 'schools', 'mandi', 'directory', 'news', 'help', 'trains', 'students', 'alert', 'security', 'automations', 'bulk', 'branding', 'reports'
  const [activeTab, setActiveTab] = useState('overview');

  // Seat Management modal for counter / offline seat booking
  const [managingSeatsBus, setManagingSeatsBus] = useState(null);

  // Reset all bus seats confirmation modal
  const [showResetSeatsModal, setShowResetSeatsModal] = useState(false);

  // Mandi Bhav bulk editing table state
  const [mandiRatesTable, setMandiRatesTable] = useState(() => (mandiBhav?.items || []));
  React.useEffect(() => {
    if (mandiBhav?.items) {
      setMandiRatesTable(mandiBhav.items);
    }
  }, [mandiBhav?.items]);

  // Gold & Silver rates editing state
  const [goldSilverTable, setGoldSilverTable] = useState(() => (goldSilverRates?.items || []));
  const [goldSilverTimeInput, setGoldSilverTimeInput] = useState(goldSilverRates?.lastUpdated || '');
  React.useEffect(() => {
    if (goldSilverRates?.items) {
      setGoldSilverTable(goldSilverRates.items);
      setGoldSilverTimeInput(goldSilverRates.lastUpdated || '');
    }
  }, [goldSilverRates]);

  // Daily Rates sub-tab in admin: 'mandi' or 'gold'
  const [ratesSubTab, setRatesSubTab] = useState('mandi');

  // Blocked Numbers state
  const [newBlockedPhone, setNewBlockedPhone] = useState('');
  const [newBlockedReason, setNewBlockedReason] = useState('');

  // Quick Live City Alert Banner state for Overview
  const [quickAlertText, setQuickAlertText] = useState(cityAlert?.message || '');
  const [quickAlertTitle, setQuickAlertTitle] = useState(cityAlert?.title || '');
  const [quickAlertActive, setQuickAlertActive] = useState(cityAlert?.active ?? true);
  const [quickAlertPriority, setQuickAlertPriority] = useState(cityAlert?.priority || 'high');
  React.useEffect(() => {
    if (cityAlert) {
      setQuickAlertText(cityAlert.message || '');
      setQuickAlertTitle(cityAlert.title || '');
      setQuickAlertActive(cityAlert.active ?? true);
      setQuickAlertPriority(cityAlert.priority || 'high');
    }
  }, [cityAlert]);

  // Calculations for overview metrics
  const todayStr = new Date().toISOString().split('T')[0];
  const pendingBookings = bookings.filter(b => b.status === 'Pending' || b.status === 'pending');
  const pendingBookingsCount = pendingBookings.length;
  const todayBookings = bookings.filter(b => b.journeyDate === todayStr || (b.bookedAt && b.bookedAt.startsWith(todayStr)));
  const todayBookingsCount = todayBookings.length;
  const todayRevenue = todayBookings.reduce((sum, b) => sum + (Number(b.totalAmount) || 0), 0);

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

  // RSS Feed Admin state
  const [showAddRssModal, setShowAddRssModal] = useState(false);
  const [newRssName, setNewRssName] = useState('');
  const [newRssUrl, setNewRssUrl] = useState('');

  // Train Management states
  const [railwayApiKeyInput, setRailwayApiKeyInput] = useState(trainSettings?.apiKey || '');
  const [editingTrainCancellation, setEditingTrainCancellation] = useState(null); // train object being edited for cancellation

  // Schools & Colleges Admin state
  const [showAddSchoolModal, setShowAddSchoolModal] = useState(false);
  const [editingSchool, setEditingSchool] = useState(null);
  const [schoolFilter, setSchoolFilter] = useState('all');
  const [schoolSearch, setSchoolSearch] = useState('');
  const [newSchoolForm, setNewSchoolForm] = useState({
    name: '',
    hindiName: '',
    type: 'College',
    category: 'college',
    affiliation: '',
    courses: '',
    address: 'शेखपुरा, बिहार',
    area: 'शेखपुरा',
    admissionStatus: 'open',
    admissionNote: 'सत्र 2026-27 में प्रवेश चालू',
    phone: '',
    whatsapp: '',
    mapUrl: 'https://maps.google.com/?q=Sheikhpura',
    established: '2000',
    facilities: 'स्मार्ट क्लास, खेल मैदान, पुस्तकालय',
    featured: false
  });

  // Filtered Schools calculation
  const filteredSchools = (schoolsColleges || []).filter(sch => {
    const q = (schoolSearch || '').trim().toLowerCase();
    const matchesSearch = !q ||
      sch.name.toLowerCase().includes(q) ||
      (sch.hindiName && sch.hindiName.toLowerCase().includes(q)) ||
      (sch.courses && sch.courses.toLowerCase().includes(q)) ||
      (sch.address && sch.address.toLowerCase().includes(q));

    let matchesFilter = true;
    if (schoolFilter === 'college') matchesFilter = sch.type === 'College' || sch.category === 'college';
    else if (schoolFilter === 'school') matchesFilter = sch.type !== 'College';
    else if (schoolFilter === 'cbse') matchesFilter = sch.type === 'CBSE' || sch.category === 'cbse';
    else if (schoolFilter === 'bihar_board') matchesFilter = sch.type === 'Bihar Board' || sch.category === 'bihar_board';
    else if (schoolFilter === 'open') matchesFilter = sch.admissionStatus === 'open';

    return matchesSearch && matchesFilter;
  });

  // Vehicles & Cabs Admin state
  const [showAddVehicleModal, setShowAddVehicleModal] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState(null);
  const [vehicleFilter, setVehicleFilter] = useState('all');
  const [vehicleSearch, setVehicleSearch] = useState('');
  const [newVehicleForm, setNewVehicleForm] = useState({
    driverName: '',
    driverPhone: '',
    type: 'erickshaw',
    model: '',
    plateNumber: '',
    seats: '4',
    stand: 'कटरा चौक, शेखपुरा',
    route: 'शेखपुरा ➔ बरबीघा ➔ सरारी',
    fare: '₹10-20 प्रति सवारी',
    ac: false,
    available: true,
    verified: true
  });

  const filteredVehicles = (vehicles || []).filter(v => {
    const q = (vehicleSearch || '').trim().toLowerCase();
    const matchesSearch = !q ||
      v.driverName.toLowerCase().includes(q) ||
      v.model.toLowerCase().includes(q) ||
      v.plateNumber.toLowerCase().includes(q) ||
      (v.stand && v.stand.toLowerCase().includes(q)) ||
      (v.route && v.route.toLowerCase().includes(q));

    let matchesFilter = true;
    if (vehicleFilter === 'erickshaw') matchesFilter = v.type === 'erickshaw';
    else if (vehicleFilter === 'auto') matchesFilter = v.type === 'auto';
    else if (vehicleFilter === 'car5') matchesFilter = v.type === 'car5';
    else if (vehicleFilter === 'car7') matchesFilter = v.type === 'car7';
    else if (vehicleFilter === 'available') matchesFilter = v.available === true;
    else if (vehicleFilter === 'verified') matchesFilter = v.verified === true;

    return matchesSearch && matchesFilter;
  });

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
    sourceName: 'District Administration Sheikhpura (Official Facebook Page)',
    sourceUrl: 'https://www.facebook.com/districtadmin.sheikhpura',
    isTrustedSource: true,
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

  const handleQuickAlertSave = async (e) => {
    if (e) e.preventDefault();
    await updateCityAlert({
      ...cityAlert,
      active: quickAlertActive,
      priority: quickAlertPriority,
      title: quickAlertTitle.trim() || 'शहर अलर्ट',
      message: quickAlertText.trim(),
      issuedAt: `${new Date().toLocaleDateString('hi-IN')}, ${new Date().toLocaleTimeString('hi-IN', { hour: '2-digit', minute: '2-digit' })}`
    });
  };

  const handleSaveAllMandiRates = async (e) => {
    if (e) e.preventDefault();
    await updateMandiAllRates(mandiRatesTable, mandiTimeInput);
  };

  const handleSaveAllGoldSilverRates = async (e) => {
    if (e) e.preventDefault();
    await updateGoldSilverAllRates(goldSilverTable, goldSilverTimeInput);
  };

  const handleAddBlockedNumber = (e) => {
    e.preventDefault();
    if (!newBlockedPhone) return;
    try {
      addBlockedNumber(newBlockedPhone, newBlockedReason);
      setNewBlockedPhone('');
      setNewBlockedReason('');
    } catch (err) {
      alert(err.message);
    }
  };

  const handleExportJSON = () => {
    const fullBackup = {
      exportedAt: new Date().toISOString(),
      sheikhpuraConnectVersion: "2.5.0",
      buses,
      trains,
      directory,
      bloodDonors,
      news,
      bookings,
      emergencyContacts,
      cityAlert,
      studentsCorner,
      mandiBhav,
      goldSilverRates,
      utilities,
      communityHelp,
      blockedNumbers
    };
    const blob = new Blob([JSON.stringify(fullBackup, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `sheikhpura_connect_backup_${todayStr}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleExportBookingsCSV = () => {
    if (bookings.length === 0) {
      alert("कोई बुकिंग रिकॉर्ड नहीं है।");
      return;
    }
    const headers = ["Booking ID", "Passenger Name", "Phone", "Bus Name", "From", "To", "Journey Date", "Seats", "Total Fare", "Payment Mode", "Status", "Booked At"];
    const rows = bookings.map(b => [
      `"${b.id}"`,
      `"${b.passengerName}"`,
      `"${b.passengerPhone}"`,
      `"${b.busName}"`,
      `"${b.from}"`,
      `"${b.to}"`,
      `"${b.journeyDate}"`,
      `"${(b.seats || []).join(';')}"`,
      `"${b.totalAmount}"`,
      `"${b.paymentMode}"`,
      `"${b.status}"`,
      `"${b.bookedAt}"`
    ]);
    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `sheikhpura_bookings_${todayStr}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleExportBusesCSV = () => {
    if (buses.length === 0) {
      alert("कोई बस रिकॉर्ड नहीं है।");
      return;
    }
    const headers = ["Bus ID", "Bus Name", "Bus Number", "From", "To", "Departure", "Arrival", "Fare", "Total Seats", "Booked Seats Count", "Operator Phone"];
    const rows = buses.map(b => [
      `"${b.id}"`,
      `"${b.name}"`,
      `"${b.busNumber}"`,
      `"${b.from}"`,
      `"${b.to}"`,
      `"${b.departureTime}"`,
      `"${b.arrivalTime}"`,
      `"${b.price}"`,
      `"${b.totalSeats}"`,
      `"${(b.bookedSeats || []).length}"`,
      `"${b.operatorPhone}"`
    ]);
    const csvContent = [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `sheikhpura_buses_${todayStr}.csv`;
    link.click();
    URL.revokeObjectURL(url);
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
  const pendingReportsCount = (wrongInfoReports || []).filter(r => r.status === 'Pending').length;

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

  const adminNavItems = [
    { id: 'overview', label: 'ओवरव्यू & अलर्ट', icon: LayoutDashboard, badge: 0 },
    { id: 'modules', label: 'फ़ीचर ऑन/ऑफ (App Modules)', icon: Sliders, badge: 0 },
    { id: 'buses', label: `बसें & सीटें (${buses.length})`, icon: Bus, badge: 0 },
    { id: 'bookings', label: `बुकिंग सूची (${bookings.length})`, icon: Ticket, badge: pendingBookingsCount },
    { id: 'vehicles', label: `गाड़ी & ड्राइवर (${(vehicles || []).length})`, icon: Car, badge: 0 },
    { id: 'schools', label: `स्कूल-कॉलेज (${(schoolsColleges || []).length})`, icon: School, badge: 0 },
    { id: 'mandi', label: 'दैनिक भाव (मंडी + सर्राफा)', icon: Wheat, badge: 0 },
    { id: 'directory', label: `डायरेक्टरी (${directory.length})`, icon: BookOpen, badge: 0 },
    { id: 'news', label: 'समाचार मॉडरेशन', icon: Newspaper, badge: pendingNewsCount },
    { id: 'help', label: 'खोया-पाया', icon: HelpCircle, badge: pendingHelpCount },
    { id: 'reports', label: `सुधार सुझाव (${(wrongInfoReports || []).length})`, icon: AlertCircle, badge: pendingReportsCount },
    { id: 'trains', label: `ट्रेनें (${trains.length})`, icon: Train, badge: 0 },
    { id: 'students', label: 'छात्र कॉर्नर', icon: GraduationCap, badge: 0 },
    { id: 'alert', label: 'शहर अलर्ट बैनर', icon: AlertTriangle, badge: 0 },
    { id: 'security', label: `स्पैम & बैकअप (${(blockedNumbers || []).length})`, icon: Shield, badge: 0 },
    { id: 'automations', label: '🤖 AI ऑटोमेशन', icon: Bot, badge: 0 },
    { id: 'bulk', label: 'बल्क इम्पोर्ट', icon: Upload, badge: 0 },
    { id: 'branding', label: 'संस्थापक व ब्रांडिंग', icon: Award, badge: 0 }
  ];

  return (
    <div className="space-y-4 pb-24 px-3 sm:px-4 lg:px-6 pt-2 max-w-7xl mx-auto">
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
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md active:scale-95 transition-all min-h-[38px]"
                title="Push all data to Live Firebase Firestore"
              >
                <CloudUpload className="w-3.5 h-3.5" />
                <span>Sync to Firestore</span>
              </button>
            ) : (
              <button
                onClick={resetAllToSampleData}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-medium border border-slate-700 active:scale-95 min-h-[38px]"
                title="Reset sample data"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset Sample Data</span>
              </button>
            )}

            <button
              onClick={logoutAdmin}
              className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-rose-600/20 hover:bg-rose-600/30 text-rose-300 border border-rose-500/30 text-xs font-bold active:scale-95 transition-all min-h-[38px]"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>

        {/* Mobile Horizontal Sub Navigation (< md) */}
        <div className="md:hidden mt-3 flex space-x-1.5 overflow-x-auto pb-1 scrollbar-none border-t border-slate-800/80 pt-3 text-xs font-bold">
          {adminNavItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex items-center space-x-1.5 px-3 py-2 rounded-xl whitespace-nowrap transition-all border min-h-[44px] ${
                activeTab === item.id
                  ? 'bg-amber-500 text-slate-950 border-amber-400 font-black shadow-md'
                  : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
              }`}
            >
              <item.icon className="w-4 h-4" />
              <span>{item.label}</span>
              {item.badge > 0 && (
                <span className="ml-1 px-1.5 py-0.2 rounded-full bg-rose-600 text-white text-[10px]">
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* TABLET & DESKTOP SPLIT-PANE CONTAINER */}
      <div className="flex flex-col md:flex-row md:items-start gap-4 lg:gap-6">
        {/* Left Navigation Sidebar for Tablet / Desktop (Split-Pane) */}
        <div className="hidden md:block md:w-64 md:shrink-0 sticky top-4 bg-slate-900 border border-slate-800 rounded-3xl p-3 shadow-xl space-y-1.5 max-h-[calc(100vh-2rem)] overflow-y-auto">
          <div className="px-3 py-2 text-[11px] font-black uppercase tracking-wider text-slate-400 border-b border-slate-800 mb-1 flex items-center justify-between">
            <span>एडमिन नेविगेशन</span>
            <Shield className="w-3.5 h-3.5 text-amber-400" />
          </div>
          {adminNavItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl text-xs font-bold transition-all min-h-[44px] text-left active:scale-95 ${
                activeTab === item.id
                  ? 'bg-amber-500 text-slate-950 font-black shadow-md shadow-amber-500/20'
                  : 'text-slate-300 hover:bg-slate-800 hover:text-white'
              }`}
            >
              <div className="flex items-center space-x-2.5">
                <item.icon className={`w-4 h-4 ${activeTab === item.id ? 'text-slate-950' : 'text-amber-400'}`} />
                <span>{item.label}</span>
              </div>
              {item.badge > 0 && (
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-black ${
                  activeTab === item.id ? 'bg-slate-950 text-amber-400' : 'bg-rose-600 text-white animate-pulse'
                }`}>
                  {item.badge}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Right Main Content Area */}
        <div className="flex-1 min-w-0 space-y-4">
          {/* ============================================================== */}
          {/* 0. ADMIN OVERVIEW & QUICK CONTROLS */}
          {/* ============================================================== */}
          {activeTab === 'overview' && (
            <div className="space-y-4 animate-in fade-in">
              {/* 1. THREE TOP SUMMARY CARDS */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* Pending Bus Bookings Card */}
                <div 
                  onClick={() => { setActiveTab('bookings'); setBookingFilterStatus('Pending'); }}
                  className="p-4 rounded-3xl bg-slate-900 border border-slate-800 hover:border-amber-500/50 cursor-pointer shadow-lg transition-all active:scale-95 group"
                >
                  <div className="flex items-center justify-between">
                    <span className="p-2.5 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30 group-hover:scale-110 transition-transform">
                      <Ticket className="w-5 h-5" />
                    </span>
                    <span className="text-[10px] uppercase font-black px-2 py-0.5 rounded bg-amber-500/10 text-amber-300">
                      Pending
                    </span>
                  </div>
                  <div className="mt-3">
                    <span className="text-2xl sm:text-3xl font-black text-white">{pendingBookingsCount}</span>
                    <h4 className="text-xs font-bold text-slate-300 mt-0.5">लंबित बस बुकिंग्स (Pending)</h4>
                    <p className="text-[11px] text-slate-400 mt-1">स्वीकृति एवं WhatsApp टिकट भेजने हेतु टैप करें ➔</p>
                  </div>
                </div>

                {/* Pending News & Community Alerts Card */}
                <div 
                  onClick={() => setActiveTab(pendingNewsCount > 0 ? 'news' : 'help')}
                  className="p-4 rounded-3xl bg-slate-900 border border-slate-800 hover:border-rose-500/50 cursor-pointer shadow-lg transition-all active:scale-95 group"
                >
                  <div className="flex items-center justify-between">
                    <span className="p-2.5 rounded-2xl bg-rose-500/20 text-rose-400 border border-rose-500/30 group-hover:scale-110 transition-transform">
                      <Newspaper className="w-5 h-5" />
                    </span>
                    <span className="text-[10px] uppercase font-black px-2 py-0.5 rounded bg-rose-500/10 text-rose-300">
                      Review
                    </span>
                  </div>
                  <div className="mt-3">
                    <span className="text-2xl sm:text-3xl font-black text-white">{pendingNewsCount + pendingHelpCount}</span>
                    <h4 className="text-xs font-bold text-slate-300 mt-0.5">लंबित समाचार व सहायता पोस्ट्स</h4>
                    <p className="text-[11px] text-slate-400 mt-1">
                      {pendingNewsCount} समाचार • {pendingHelpCount} खोया-पाया अलर्ट
                    </p>
                  </div>
                </div>

                {/* Today's Total Bookings & Revenue Card */}
                <div 
                  onClick={() => setActiveTab('bookings')}
                  className="p-4 rounded-3xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 cursor-pointer shadow-lg transition-all active:scale-95 group"
                >
                  <div className="flex items-center justify-between">
                    <span className="p-2.5 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 group-hover:scale-110 transition-transform">
                      <CheckCircle2 className="w-5 h-5" />
                    </span>
                    <span className="text-[10px] uppercase font-black px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300">
                      Today
                    </span>
                  </div>
                  <div className="mt-3">
                    <div className="flex items-baseline space-x-2">
                      <span className="text-2xl sm:text-3xl font-black text-white">{todayBookingsCount}</span>
                      <span className="text-xs font-bold text-emerald-400">(₹{todayRevenue.toLocaleString('en-IN')})</span>
                    </div>
                    <h4 className="text-xs font-bold text-slate-300 mt-0.5">आज की कुल बुकिंग्स (Today)</h4>
                    <p className="text-[11px] text-slate-400 mt-1">आज की यात्रा एवं बुक टिकट सूची ➔</p>
                  </div>
                </div>
              </div>

              {/* 2. QUICK "LIVE CITY ALERT BANNER" EDITOR WITH ON/OFF TOGGLE */}
              <div className="p-4 sm:p-5 rounded-3xl bg-gradient-to-br from-amber-950/40 via-slate-900 to-slate-900 border border-amber-500/40 shadow-xl space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                  <div className="flex items-center space-x-2">
                    <span className="p-2 rounded-xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
                      <AlertTriangle className="w-5 h-5" />
                    </span>
                    <div>
                      <h3 className="text-sm sm:text-base font-black text-white">
                        लाइव शहर अलर्ट बैनर (Live City Announcement)
                      </h3>
                      <p className="text-xs text-slate-400">
                        होम स्क्रीन पर बिजली कटौती, सड़क मरम्मत या आपातकालीन सूचना तुरंत लाइव करें
                      </p>
                    </div>
                  </div>

                  {/* ON / OFF Toggle Switch */}
                  <div className="flex items-center space-x-3 bg-slate-950 p-2 rounded-2xl border border-slate-800 self-start sm:self-auto">
                    <span className="text-xs font-bold text-slate-300">बैनर स्थिति:</span>
                    <button
                      type="button"
                      onClick={() => setQuickAlertActive(!quickAlertActive)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all flex items-center space-x-1.5 min-h-[36px] ${
                        quickAlertActive
                          ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/30'
                          : 'bg-rose-900/60 text-rose-300 border border-rose-700/50'
                      }`}
                    >
                      <span className={`w-2 h-2 rounded-full ${quickAlertActive ? 'bg-white animate-pulse' : 'bg-rose-400'}`}></span>
                      <span>{quickAlertActive ? 'बैनर चालू (ON)' : 'बैनर बंद (OFF)'}</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
                  <div>
                    <label className="block text-xs font-bold text-slate-300 mb-1">अलर्ट प्राथमिकता (Priority):</label>
                    <select
                      value={quickAlertPriority}
                      onChange={(e) => setQuickAlertPriority(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                    >
                      <option value="high">🚨 High Priority (आपातकाल / बिजली / ब्रेकडाउन)</option>
                      <option value="info">ℹ️ Normal Notice (सामान्य नगर सूचना)</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-bold text-slate-300 mb-1">अलर्ट शीर्षक (Title):</label>
                    <input
                      type="text"
                      value={quickAlertTitle}
                      onChange={(e) => setQuickAlertTitle(e.target.value)}
                      placeholder="उदा. 33KV ग्रिड लाइन मरम्मत - बिजली कटौती सूचना"
                      className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs sm:text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1">अलर्ट का पूरा संदेश (Message):</label>
                  <textarea
                    rows={2}
                    value={quickAlertText}
                    onChange={(e) => setQuickAlertText(e.target.value)}
                    placeholder="उदा. 33KV शेखपुरा ग्रिड में लाइन मरम्मत कार्य के कारण आज दोपहर 2:00 बजे से शाम 5:00 बजे तक कटरा, चांदनी चौक में बिजली बंद रहेगी।"
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs resize-none"
                  />
                </div>

                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] text-slate-400">
                    अंतिम अपडेट: {cityAlert?.issuedAt || 'हाल ही में'}
                  </span>
                  <button
                    onClick={handleQuickAlertSave}
                    className="px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs shadow-md shadow-amber-500/20 active:scale-95 transition-all flex items-center space-x-1.5 min-h-[44px]"
                  >
                    <Check className="w-4 h-4" />
                    <span>तुरंत शहर बैनर पर लागू करें (Publish Alert)</span>
                  </button>
                </div>
              </div>

              {/* 3. QUICK ACTION BUTTONS: RESET DAILY BUS SEATS */}
              <div className="p-4 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h4 className="text-sm font-bold text-white flex items-center space-x-2">
                    <RotateCcw className="w-4 h-4 text-amber-400" />
                    <span>कल के लिए बस सीटें रीसेट (Daily Seat Clear)</span>
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    रात 12 बजे के बाद या अगले दिन की यात्रा के लिए सभी 14+ बसों की सीटें एक क्लिक में खाली करें।
                  </p>
                </div>

                <button
                  onClick={() => setShowResetSeatsModal(true)}
                  className="px-4 py-2.5 rounded-xl bg-rose-600/20 hover:bg-rose-600 text-rose-300 hover:text-white border border-rose-500/40 text-xs font-black active:scale-95 transition-all flex items-center justify-center space-x-2 min-h-[44px] shrink-0"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>कल के लिए सभी सीटें खाली करें (Reset Seats)</span>
                </button>
              </div>

              {/* 4. QUICK SHORTCUTS GRID */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {[
                  { label: '🚌 नई बस जोड़ें', action: () => { setActiveTab('buses'); setShowAddBusModal(true); } },
                  { label: '🌾 मंडी भाव अपडेट', action: () => setActiveTab('mandi') },
                  { label: '🪙 सोना-चांदी भाव', action: () => { setActiveTab('mandi'); setRatesSubTab('gold'); } },
                  { label: '🚫 स्पैम नंबर ब्लॉक', action: () => setActiveTab('security') },
                ].map((btn, idx) => (
                  <button
                    key={idx}
                    onClick={btn.action}
                    className="p-3 rounded-2xl bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-xs font-bold text-slate-200 text-center shadow-md active:scale-95 transition-all min-h-[44px]"
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* 0B. APP FEATURES & VISIBILITY MANAGER */}
          {/* ============================================================== */}
          {activeTab === 'modules' && (
            <div className="space-y-4 animate-in fade-in">
              {/* Header Box */}
              <div className="p-4 sm:p-5 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
                  <div className="flex items-center space-x-2.5">
                    <span className="p-2.5 rounded-2xl bg-amber-500/20 text-amber-400 border border-amber-500/30">
                      <Sliders className="w-5 h-5" />
                    </span>
                    <div>
                      <h2 className="text-sm sm:text-base font-black text-white">
                        ऐप फ़ीचर्स एवं दृश्यता प्रबंधक (Features & Visibility Manager)
                      </h2>
                      <p className="text-xs text-slate-400">
                        किसी भी सेक्शन को 1-टैप में चालू/बंद करें। यह सेटिंग Firebase Firestore (<code className="text-amber-400 font-mono">settings/app_config</code>) में तुरंत लाइव सिंक होती है।
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => {
                        const allOn = {
                          buses: true,
                          trains: true,
                          directory: true,
                          localRides: true,
                          showVehicleRatings: true,
                          schools: true,
                          news: true,
                          students: true,
                          mandi: true,
                          goldSilver: true,
                          help: true,
                          emergencySOS: true,
                          cityAlert: true
                        };
                        updateAllAppFeatures(allOn);
                      }}
                      className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-bold active:scale-95 transition-all min-h-[40px]"
                    >
                      सभी चालू करें (Enable All)
                    </button>
                    {firebaseStatus.configured && (
                      <button
                        onClick={seedToFirestore}
                        className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md active:scale-95 transition-all flex items-center space-x-1.5 min-h-[40px]"
                      >
                        <CloudUpload className="w-4 h-4" />
                        <span>Firestore सिंक</span>
                      </button>
                    )}
                  </div>
                </div>

                <div className="p-3 rounded-2xl bg-slate-950/70 border border-slate-800/80 text-xs text-slate-300 flex items-center justify-between flex-wrap gap-2">
                  <span className="flex items-center space-x-2 text-slate-300 font-medium">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                    <span>
                      सक्रिय फ़ीचर्स: <strong className="text-emerald-400 font-mono">{Object.values(appFeatures || {}).filter(v => v !== false).length} / 13</strong>
                    </span>
                  </span>
                  <span className="text-[11px] text-slate-400">
                    💡 जब कोई फ़ीचर OFF होता है, तो वह होम स्क्रीन, नेविगेशन मेन्यू और डायरेक्टरी से बिना लेआउट तोड़े स्वतः छिप जाता है।
                  </span>
                </div>
              </div>

              {/* 13 Module Toggles Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {[
                  { key: 'localRides', label: 'लोकल सवारी व कैब बुकिंग (ई-रिक्शा, ऑटो, कार)', desc: 'ई-रिक्शा (टोटो), ऑटो, 5-सीटर AC कार एवं 7-सीटर SUV (स्कॉर्पियो/बोलेरो) बुकिंग व ड्राइवर डायरेक्टरी।', icon: Car },
                  { key: 'showVehicleRatings', label: 'वाहनों की स्टार रेटिंग व समीक्षाएं (Show Ratings)', desc: 'सवारियों द्वारा दी गई 1-5 स्टार रेटिंग और समीक्षाएं पब्लिक कार्ड्स पर दिखाना या छिपाना।', icon: Star },
                  { key: 'buses', label: 'बस समय सारिणी एवं सीट आरक्षण', desc: 'नेक्स्ट बस स्मार्ट कार्ड, बस रूट लिस्ट, सीट चयन, यात्री बुकिंग फॉर्म एवं टिकट रसीद।', icon: Bus },
                  { key: 'trains', label: 'ट्रेन समय सारिणी (शेखपुरा जंक्शन)', desc: 'किऊल-गया रेलखंड की ट्रेनें, समय, दिन, Where is My Train लाइव खोज व बॉटम मेन्यू टैब।', icon: Train },
                  { key: 'directory', label: 'नागरिक सेवाएं & स्थानीय डायरेक्टरी', desc: 'स्थानीय डॉक्टर्स, 24x7 मेडिकल स्टोर, आपातकालीन ब्लड डोनर्स, प्लंबर, इलेक्ट्रीशियन व दुकानें।', icon: BookOpen },
                  { key: 'schools', label: 'स्कूल एवं कॉलेज डायरेक्टरी', desc: 'आर.डी. कॉलेज, नवोदय, केंद्रीय विद्यालय, महिला कॉलेज, सरकारी व निजी स्कूल, कोर्स व एडमिशन स्थिति।', icon: School },
                  { key: 'news', label: 'स्थानीय ताज़ा समाचार & रिपोर्टिंग', desc: 'शेखपुरा जिला समाचार, फोटो, विवरण, नागरिक न्यूज़ पोस्टिंग फॉर्म एवं व्हाट्सएप शेयर।', icon: Newspaper },
                  { key: 'students', label: 'छात्र एवं परीक्षा स्पेशल कॉर्नर', desc: 'परीक्षा स्पेशल सुबह की बसें/ट्रेनें, 24x7 स्टडी लाइब्रेरी, कोचिंग संस्थान व सरकारी जॉब पोर्टल लिंक।', icon: GraduationCap },
                  { key: 'mandi', label: 'दैनिक मंडी भाव (सब्जी व अनाज)', desc: 'कटरा चौक मंडी के ताज़ा आलू, प्याज, टमाटर, गेहूं दरें तथा गैस बुकिंग व जल आपूर्ति हेल्पलाइन।', icon: Wheat },
                  { key: 'goldSilver', label: 'सोना एवं चांदी का ताज़ा सर्राफा भाव', desc: 'शेखपुरा सर्राफा बाजार के 24K, 22K, 18K सोना एवं चांदी के दैनिक रेट्स व उतार-चढ़ाव।', icon: Sparkles },
                  { key: 'help', label: 'खोया-पाया & सामुदायिक मदद बोर्ड', desc: 'नागरिकों द्वारा खोए/पाए सामान की रिपोर्ट, तत्काल रक्त आवश्यकता एवं व्हाट्सएप अलर्ट शेयर।', icon: HelpCircle },
                  { key: 'emergencySOS', label: 'आपातकालीन एसओएस बटन व क्विक डायल', desc: 'हेडर में लाल रंग का SOS बटन तथा होम स्क्रीन पर 112 (पुलिस), 102 (एम्बुलेंस), 101 (फायर) कार्ड्स।', icon: HeartPulse },
                  { key: 'cityAlert', label: 'शीर्ष शहर अलर्ट बैनर (Live City Alert)', desc: 'होम स्क्रीन के शीर्ष पर बिजली कटौती, सड़क मरम्मत या प्रशासनिक चेतावनी का पिन किया गया बैनर।', icon: AlertTriangle }
                ].map((mod) => {
                  const Icon = mod.icon;
                  const isEnabled = appFeatures?.[mod.key] !== false;

                  return (
                    <div
                      key={mod.key}
                      className={`p-4 rounded-3xl border transition-all flex flex-col justify-between ${
                        isEnabled
                          ? 'bg-gradient-to-br from-slate-900 via-slate-900 to-slate-950 border-emerald-500/30 shadow-md'
                          : 'bg-slate-950/90 border-slate-800/80 opacity-70'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start space-x-3">
                          <span className={`p-2.5 rounded-2xl border flex-shrink-0 mt-0.5 ${
                            isEnabled
                              ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
                              : 'bg-slate-900 text-slate-500 border-slate-800'
                          }`}>
                            <Icon className="w-5 h-5" />
                          </span>
                          <div>
                            <div className="flex items-center space-x-2 flex-wrap">
                              <h3 className="text-sm font-bold text-white">{mod.label}</h3>
                              <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                                isEnabled
                                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                                  : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                              }`}>
                                {isEnabled ? '🟢 चालू (ON)' : '🔴 बंद (OFF)'}
                              </span>
                            </div>
                            <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                              {mod.desc}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Interactive Toggle Switch Bar */}
                      <div className="mt-3.5 pt-3 border-t border-slate-800 flex items-center justify-between">
                        <span className="text-[11px] text-slate-400">
                          {isEnabled ? 'ऐप में प्रदर्शित हो रहा है' : 'ऐप में छिपा हुआ है'}
                        </span>

                        <button
                          type="button"
                          onClick={() => toggleAppFeature(mod.key)}
                          className={`relative inline-flex h-8 w-16 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none min-h-[32px] ${
                            isEnabled ? 'bg-emerald-500' : 'bg-slate-700'
                          }`}
                          role="switch"
                          aria-checked={isEnabled}
                        >
                          <span
                            aria-hidden="true"
                            className={`pointer-events-none inline-block h-7 w-7 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                              isEnabled ? 'translate-x-8' : 'translate-x-0'
                            }`}
                          />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* 0C. SCHOOLS & COLLEGES MANAGER */}
          {/* ============================================================== */}
          {activeTab === 'schools' && (
            <div className="space-y-4 animate-in fade-in">
              {/* Header Box */}
              <div className="p-4 sm:p-5 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
                  <div className="flex items-center space-x-2.5">
                    <span className="p-2.5 rounded-2xl bg-blue-500/20 text-blue-400 border border-blue-500/30">
                      <School className="w-5 h-5" />
                    </span>
                    <div>
                      <h2 className="text-sm sm:text-base font-black text-white">
                        स्कूल एवं कॉलेज प्रबंधन (Schools & Colleges Manager)
                      </h2>
                      <p className="text-xs text-slate-400">
                        शेखपुरा के कॉलेज, सीबीएसई, बिहार बोर्ड एवं उत्कृष्ट विद्यालयों का विवरण तथा 1-टैप एडमिशन स्थिति बदलें।
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      setNewSchoolForm({
                        name: '',
                        hindiName: '',
                        type: 'College',
                        category: 'college',
                        affiliation: '',
                        courses: '',
                        address: 'शेखपुरा, बिहार',
                        area: 'शेखपुरा',
                        admissionStatus: 'open',
                        admissionNote: 'सत्र 2026-27 में प्रवेश चालू',
                        phone: '',
                        whatsapp: '',
                        mapUrl: 'https://maps.google.com/?q=Sheikhpura',
                        established: '2000',
                        facilities: 'स्मार्ट क्लास, खेल मैदान, पुस्तकालय',
                        featured: false
                      });
                      setShowAddSchoolModal(true);
                    }}
                    className="flex items-center space-x-1.5 px-4 py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-black text-xs shadow-lg shadow-blue-600/30 active:scale-95 transition-all min-h-[44px] self-start sm:self-auto"
                  >
                    <Plus className="w-4 h-4" />
                    <span>+ नया स्कूल/कॉलेज जोड़ें</span>
                  </button>
                </div>

                {/* Stats & Search Bar */}
                <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={schoolSearch}
                      onChange={(e) => setSchoolSearch(e.target.value)}
                      placeholder="स्कूल, कॉलेज, कोर्स या इलाका खोजें..."
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  {/* Filter Pills */}
                  <div className="flex space-x-1.5 overflow-x-auto pb-1 scrollbar-none">
                    {[
                      { id: 'all', label: 'सभी (All)' },
                      { id: 'college', label: 'कॉलेज (Colleges)' },
                      { id: 'school', label: 'स्कूल (Schools)' },
                      { id: 'cbse', label: 'CBSE' },
                      { id: 'bihar_board', label: 'बिहार बोर्ड' },
                      { id: 'open', label: '🟢 एडमिशन चालू' }
                    ].map(f => (
                      <button
                        key={f.id}
                        onClick={() => setSchoolFilter(f.id)}
                        className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all border min-h-[40px] ${
                          schoolFilter === f.id
                            ? 'bg-blue-600 text-white border-blue-500 shadow-md'
                            : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Institutions List */}
              <div className="space-y-3">
                {filteredSchools.length === 0 ? (
                  <div className="text-center py-12 bg-slate-900 rounded-3xl border border-slate-800 p-6">
                    <School className="w-12 h-12 text-slate-600 mx-auto mb-2" />
                    <h3 className="text-sm font-bold text-white">कोई स्कूल या कॉलेज नहीं मिला</h3>
                    <p className="text-xs text-slate-400 mt-1">कृपया दूसरा फ़िल्टर चुनें या नया संस्थान जोड़ें।</p>
                  </div>
                ) : (
                  filteredSchools.map((sch) => (
                    <div
                      key={sch.id}
                      className="p-4 sm:p-5 rounded-3xl bg-slate-900 border border-slate-800 hover:border-blue-500/30 shadow-lg transition-all space-y-3"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                        <div className="space-y-1">
                          <div className="flex items-center space-x-2 flex-wrap gap-y-1">
                            <span className="text-xs font-bold px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30">
                              {sch.type}
                            </span>
                            {sch.affiliation && (
                              <span className="text-[11px] text-slate-400">
                                • {sch.affiliation}
                              </span>
                            )}
                            {sch.established && (
                              <span className="text-[11px] text-slate-500">
                                (स्थापना: {sch.established})
                              </span>
                            )}
                          </div>

                          <h3 className="text-base sm:text-lg font-black text-white">
                            {sch.hindiName || sch.name}
                          </h3>
                          {sch.hindiName && (
                            <p className="text-xs text-slate-400 font-medium">{sch.name}</p>
                          )}
                          <p className="text-xs text-indigo-300 font-semibold mt-1">
                            📚 पाठ्यक्रम: {sch.courses}
                          </p>
                          <p className="text-xs text-slate-400 flex items-center space-x-1 mt-0.5">
                            <MapPin className="w-3.5 h-3.5 text-slate-400 flex-shrink-0" />
                            <span>{sch.address}</span>
                          </p>
                          {sch.admissionNote && (
                            <p className="text-[11px] text-amber-300/90 mt-1">
                              ℹ️ {sch.admissionNote}
                            </p>
                          )}
                        </div>

                        {/* Admission Status 1-Tap Toggle Badge */}
                        <div className="flex flex-col items-start sm:items-end gap-1.5 self-start sm:self-auto">
                          <button
                            type="button"
                            onClick={() => toggleAdmissionStatus(sch.id)}
                            className={`px-3 py-1.5 rounded-full text-xs font-black border transition-all active:scale-95 flex items-center space-x-1.5 min-h-[36px] ${
                              sch.admissionStatus === 'open'
                                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 hover:bg-emerald-500/30'
                                : 'bg-slate-800 text-slate-400 border-slate-700 hover:bg-slate-700'
                            }`}
                            title="एडमिशन स्थिति बदलने हेतु टैप करें"
                          >
                            <span className={`w-2 h-2 rounded-full ${sch.admissionStatus === 'open' ? 'bg-emerald-400 animate-pulse' : 'bg-slate-500'}`}></span>
                            <span>{sch.admissionStatus === 'open' ? '🟢 एडमिशन चालू (Open)' : '🔴 प्रवेश बंद (Closed)'}</span>
                          </button>
                          <span className="text-[10px] text-slate-500">स्थिति बदलने हेतु टैप करें</span>
                        </div>
                      </div>

                      {/* Action Bar */}
                      <div className="pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center space-x-2 flex-wrap gap-y-1">
                          <a
                            href={`tel:${sch.phone}`}
                            className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-400 text-xs font-bold border border-slate-700 flex items-center space-x-1"
                          >
                            <PhoneCall className="w-3.5 h-3.5" />
                            <span>कॉल ({sch.phone})</span>
                          </a>
                          {sch.whatsapp && (
                            <a
                              href={`https://wa.me/91${sch.whatsapp}?text=${encodeURIComponent(`नमस्ते ${sch.name}, मुझे आपके संस्थान में नामांकन संबंधी जानकारी चाहिए।`)}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-300 text-xs font-bold border border-slate-700 flex items-center space-x-1"
                            >
                              <MessageSquare className="w-3.5 h-3.5" />
                              <span>WhatsApp</span>
                            </a>
                          )}
                          {sch.mapUrl && (
                            <a
                              href={sch.mapUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-300 text-xs font-bold border border-slate-700 flex items-center space-x-1"
                            >
                              <MapPin className="w-3.5 h-3.5" />
                              <span>गूगल मैप</span>
                            </a>
                          )}
                        </div>

                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => setEditingSchool(sch)}
                            className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 text-xs font-bold border border-slate-700 flex items-center space-x-1 active:scale-95"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>संपादित करें</span>
                          </button>
                          <button
                            onClick={() => {
                              if (confirm(`क्या आप "${sch.name}" को हटाना चाहते हैं?`)) {
                                deleteSchoolCollege(sch.id);
                              }
                            }}
                            className="p-1.5 rounded-xl bg-rose-500/20 text-rose-400 hover:bg-rose-500 hover:text-white transition-colors"
                            title="हटाएं"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* 0D. LOCAL RIDES & VEHICLE MANAGER */}
          {/* ============================================================== */}
          {activeTab === 'vehicles' && (
            <div className="space-y-4 animate-in fade-in">
              {/* Header Box */}
              <div className="p-4 sm:p-5 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
                  <div className="flex items-center space-x-2.5">
                    <span className="p-2.5 rounded-2xl bg-emerald-500/20 text-emerald-400 border border-emerald-500/30">
                      <Car className="w-5 h-5" />
                    </span>
                    <div>
                      <h2 className="text-sm sm:text-base font-black text-white">
                        गाड़ी एवं ड्राइवर प्रबंधन (Local Cabs & Vehicles Manager)
                      </h2>
                      <p className="text-xs text-slate-400">
                        ई-रिक्शा (टोटो), ऑटो, 5-सीटर AC कार एवं 7-सीटर SUV जोड़ें, एडिट करें या उपलब्धता व रेटिंग नियंत्रित करें।
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 flex-wrap gap-y-2">
                    {/* Rating Visibility Toggle */}
                    <div className="flex items-center space-x-2 bg-slate-950 px-3 py-1.5 rounded-2xl border border-slate-800">
                      <span className="text-xs font-bold text-slate-300">पब्लिक रेटिंग:</span>
                      <button
                        type="button"
                        onClick={() => toggleShowVehicleRatings()}
                        className={`px-2.5 py-1 rounded-xl text-xs font-black transition-all flex items-center space-x-1 ${
                          showVehicleRatings
                            ? 'bg-emerald-600 text-white shadow-sm'
                            : 'bg-rose-950 text-rose-300 border border-rose-800'
                        }`}
                      >
                        <span className={`w-1.5 h-1.5 rounded-full ${showVehicleRatings ? 'bg-white animate-pulse' : 'bg-rose-400'}`}></span>
                        <span>{showVehicleRatings ? 'चालू (ON)' : 'बंद (OFF)'}</span>
                      </button>
                    </div>

                    <button
                      onClick={() => {
                        setNewVehicleForm({
                          driverName: '',
                          driverPhone: '',
                          type: 'erickshaw',
                          model: '',
                          plateNumber: 'BR-52-',
                          seats: '4',
                          stand: 'कटरा चौक, शेखपुरा',
                          route: 'शेखपुरा ➔ बरबीघा ➔ सरारी',
                          fare: '₹10-20 प्रति सवारी',
                          ac: false,
                          available: true,
                          verified: true
                        });
                        setShowAddVehicleModal(true);
                      }}
                      className="flex items-center space-x-1.5 px-4 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs shadow-lg shadow-emerald-600/30 active:scale-95 transition-all min-h-[40px]"
                    >
                      <Plus className="w-4 h-4" />
                      <span>+ नया वाहन/ड्राइवर जोड़ें</span>
                    </button>
                  </div>
                </div>

                {/* 5 Stats Cards */}
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 pt-1">
                  <div className="p-3 rounded-2xl bg-slate-950/70 border border-slate-800 text-center">
                    <span className="text-xs text-slate-400 block">कुल गाड़ियां</span>
                    <span className="text-lg font-black text-white">{vehicles.length}</span>
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-950/70 border border-slate-800 text-center">
                    <span className="text-xs text-slate-400 block">🛺 ई-रिक्शा (टोटो)</span>
                    <span className="text-lg font-black text-emerald-400">
                      {vehicles.filter(v => v.type === 'erickshaw').length}
                    </span>
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-950/70 border border-slate-800 text-center">
                    <span className="text-xs text-slate-400 block">🛺 ऑटो रिक्शा</span>
                    <span className="text-lg font-black text-amber-400">
                      {vehicles.filter(v => v.type === 'auto').length}
                    </span>
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-950/70 border border-slate-800 text-center">
                    <span className="text-xs text-slate-400 block">🚗 5-सीटर कार</span>
                    <span className="text-lg font-black text-sky-400">
                      {vehicles.filter(v => v.type === 'car5').length}
                    </span>
                  </div>
                  <div className="p-3 rounded-2xl bg-slate-950/70 border border-slate-800 text-center col-span-2 sm:col-span-1">
                    <span className="text-xs text-slate-400 block">🚙 7-सीटर SUV</span>
                    <span className="text-lg font-black text-indigo-400">
                      {vehicles.filter(v => v.type === 'car7').length}
                    </span>
                  </div>
                </div>

                {/* Search & Filters */}
                <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                  <div className="relative flex-1">
                    <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      type="text"
                      value={vehicleSearch}
                      onChange={(e) => setVehicleSearch(e.target.value)}
                      placeholder="ड्राइवर नाम, नंबर प्लेट, गाड़ी मॉडल, रूट या स्टैंड खोजें..."
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder-slate-400 text-xs sm:text-sm focus:outline-none focus:border-emerald-500"
                    />
                  </div>

                  {/* Filter Pills */}
                  <div className="flex space-x-1.5 overflow-x-auto pb-1 scrollbar-none">
                    {[
                      { id: 'all', label: 'सभी गाड़ियां' },
                      { id: 'erickshaw', label: '🛺 ई-रिक्शा' },
                      { id: 'auto', label: '🛺 ऑटो' },
                      { id: 'car5', label: '🚗 5-सीटर' },
                      { id: 'car7', label: '🚙 7-सीटर' },
                      { id: 'available', label: '🟢 ड्यूटी पर' },
                      { id: 'verified', label: '🛡️ सत्यापित' }
                    ].map(f => (
                      <button
                        key={f.id}
                        onClick={() => setVehicleFilter(f.id)}
                        className={`px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all border min-h-[40px] ${
                          vehicleFilter === f.id
                            ? 'bg-emerald-600 text-white border-emerald-500 shadow-md'
                            : 'bg-slate-950 text-slate-300 border-slate-800 hover:bg-slate-800'
                        }`}
                      >
                        {f.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Drivers & Vehicles Cards List */}
              <div className="space-y-3">
                {filteredVehicles.length === 0 ? (
                  <div className="text-center py-12 bg-slate-900 rounded-3xl border border-slate-800 p-6">
                    <Car className="w-12 h-12 text-slate-600 mx-auto mb-2" />
                    <h3 className="text-sm font-bold text-white">कोई गाड़ी या ड्राइवर नहीं मिला</h3>
                    <p className="text-xs text-slate-400 mt-1">कृपया दूसरा फ़िल्टर चुनें या नया वाहन जोड़ें।</p>
                  </div>
                ) : (
                  filteredVehicles.map((v) => (
                    <div
                      key={v.id}
                      className="p-4 sm:p-5 rounded-3xl bg-slate-900 border border-slate-800 hover:border-emerald-500/30 shadow-lg transition-all space-y-3"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                        <div className="flex items-start space-x-3">
                          <div className="w-12 h-12 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center text-2xl flex-shrink-0 shadow-inner">
                            {v.type === 'erickshaw' ? '🛺' : v.type === 'auto' ? '🛺' : v.type === 'car7' ? '🚙' : '🚗'}
                          </div>

                          <div className="space-y-1 min-w-0">
                            <div className="flex items-center space-x-2 flex-wrap gap-y-1">
                              <span className="text-xs font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                                {v.type === 'erickshaw' ? 'ई-रिक्शा (टोटो)' : v.type === 'auto' ? 'ऑटो रिक्शा' : v.type === 'car7' ? '7-सीटर SUV' : '5-सीटर कार'}
                              </span>
                              <span className="text-xs font-mono font-bold text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
                                {v.plateNumber}
                              </span>
                              {v.ac && (
                                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-500/30">
                                  ❄️ AC Car
                                </span>
                              )}
                              <span className="text-[11px] text-slate-400">
                                • {v.seats} सीटर
                              </span>
                            </div>

                            <div className="flex items-center space-x-2">
                              <h3 className="text-base sm:text-lg font-black text-white">
                                {v.driverName}
                              </h3>
                              {v.verified && (
                                <span className="flex items-center space-x-0.5 text-[11px] font-bold text-sky-400 bg-sky-950 px-2 py-0.5 rounded-full border border-sky-800">
                                  <CheckCircle2 className="w-3 h-3" />
                                  <span>सत्यापित</span>
                                </span>
                              )}
                            </div>

                            <p className="text-xs text-slate-300 font-semibold">
                              🚘 मॉडल: {v.model}
                            </p>
                            <p className="text-xs text-slate-400 flex items-center space-x-1 mt-0.5">
                              <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                              <span>स्टैंड: {v.stand}</span>
                            </p>
                            <p className="text-xs text-slate-400">
                              🛣️ रूट: {v.route}
                            </p>
                            <p className="text-xs text-emerald-400 font-bold">
                              💰 किराया अनुमान: {v.fare}
                            </p>
                          </div>
                        </div>

                        {/* Right side status badges & rating */}
                        <div className="flex flex-col items-start sm:items-end space-y-1.5 shrink-0">
                          {/* Duty toggle button */}
                          <button
                            onClick={() => toggleVehicleAvailability(v.id)}
                            className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all flex items-center space-x-1.5 min-h-[36px] ${
                              v.available !== false
                                ? 'bg-emerald-600/20 text-emerald-300 border border-emerald-500/40 hover:bg-emerald-600 hover:text-white'
                                : 'bg-rose-950 text-rose-300 border border-rose-800 hover:bg-rose-900'
                            }`}
                            title="क्लिक करके स्थिति बदलें"
                          >
                            <span className={`w-2 h-2 rounded-full ${v.available !== false ? 'bg-emerald-400 animate-pulse' : 'bg-rose-400'}`}></span>
                            <span>{v.available !== false ? '🟢 ड्यूटी पर (On Duty)' : '🔴 ऑफ-ड्यूटी (Off Duty)'}</span>
                          </button>

                          {/* Verified toggle button */}
                          <button
                            onClick={() => toggleVehicleVerified(v.id)}
                            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-all border ${
                              v.verified
                                ? 'bg-sky-950 text-sky-300 border-sky-800 hover:bg-sky-900'
                                : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-white'
                            }`}
                          >
                            {v.verified ? '✓ सत्यापित (Verified)' : '✕ अपुष्ट (Unverified)'}
                          </button>

                          {/* Ratings Overview */}
                          <div className="flex items-center space-x-1 text-xs font-bold text-amber-400 bg-slate-950 px-2.5 py-1 rounded-xl border border-slate-800">
                            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                            <span>{v.rating || 5.0} / 5.0</span>
                            <span className="text-slate-400 text-[10px]">({v.ratingCount || 1} समीक्षाएं)</span>
                          </div>
                        </div>
                      </div>

                      {/* Customer Reviews Preview (if any) */}
                      {v.reviews && v.reviews.length > 0 && (
                        <div className="p-2.5 rounded-2xl bg-slate-950/80 border border-slate-800/80 space-y-1.5 text-xs">
                          <p className="text-[11px] font-bold text-slate-400 flex items-center space-x-1">
                            <MessageSquare className="w-3 h-3 text-amber-400" />
                            <span>सवारियों की हालिया समीक्षाएं ({v.reviews.length}):</span>
                          </p>
                          <div className="space-y-1">
                            {v.reviews.slice(0, 2).map((rev, rIdx) => (
                              <div key={rIdx} className="p-1.5 rounded-lg bg-slate-900/60 border border-slate-800/60 flex items-start justify-between text-[11px]">
                                <div>
                                  <span className="font-bold text-white">{rev.userName || 'यात्री'}: </span>
                                  <span className="text-slate-300">"{rev.comment}"</span>
                                </div>
                                <span className="text-amber-400 font-bold ml-2 shrink-0">⭐ {rev.rating}/5</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Action Bar */}
                      <div className="pt-3 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center space-x-2 flex-wrap gap-y-1">
                          <a
                            href={`tel:${v.driverPhone}`}
                            className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-400 text-xs font-bold border border-slate-700 flex items-center space-x-1"
                          >
                            <PhoneCall className="w-3.5 h-3.5" />
                            <span>कॉल ({v.driverPhone})</span>
                          </a>
                          <a
                            href={`https://wa.me/91${v.driverPhone}?text=${encodeURIComponent(`नमस्ते ${v.driverName} जी, शेखपुरा कनेक्ट एडमिन पैनल से संपर्क किया जा रहा है।`)}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-300 text-xs font-bold border border-slate-700 flex items-center space-x-1"
                          >
                            <MessageSquare className="w-3.5 h-3.5" />
                            <span>WhatsApp</span>
                          </a>
                        </div>

                        <div className="flex items-center space-x-2">
                          <button
                            onClick={() => setEditingVehicle(v)}
                            className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 text-xs font-bold border border-slate-700 flex items-center space-x-1 active:scale-95"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                            <span>संपादित करें</span>
                          </button>
                          <button
                            onClick={() => {
                              if (confirm(`क्या आप ड्राइवर "${v.driverName}" (${v.model}) को हटाना चाहते हैं?`)) {
                                deleteVehicle(v.id);
                              }
                            }}
                            className="p-1.5 rounded-xl bg-rose-500/20 text-rose-400 hover:bg-rose-500 hover:text-white transition-colors"
                            title="हटाएं"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>
          )}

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

                    <div className="flex items-center space-x-1.5 flex-wrap gap-y-1.5">
                      {/* SEAT MANAGER: BLOCK / UNBLOCK SPECIFIC SEATS */}
                      <button
                        onClick={() => setManagingSeatsBus(bus)}
                        className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500 text-amber-300 hover:text-slate-950 border border-amber-500/40 text-xs font-bold transition-all active:scale-95 min-h-[38px]"
                        title="Block or Unblock Seats for Offline / Counter Bookings"
                      >
                        <CheckSquare className="w-3.5 h-3.5" />
                        <span>सीटें ब्लॉक/खोलें</span>
                      </button>

                      {/* DUPLICATE BUS SCHEDULE BUTTON */}
                      <button
                        onClick={() => duplicateBus(bus.id)}
                        className="flex items-center space-x-1 px-2.5 py-1.5 rounded-lg bg-emerald-600/20 hover:bg-emerald-600 text-emerald-300 hover:text-white border border-emerald-500/40 text-xs font-bold transition-all active:scale-95 min-h-[38px]"
                        title="Duplicate this bus schedule to create similar route"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        <span>डुप्लिकेट</span>
                      </button>

                      {/* EDIT BUS DETAILS BUTTON */}
                      <button
                        onClick={() => setEditingBus(bus)}
                        className="flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-sky-600/20 hover:bg-sky-600 text-sky-300 hover:text-white border border-sky-500/40 text-xs font-bold transition-all active:scale-95 min-h-[38px]"
                        title="Edit Bus Timings, Fare, Route and Seats"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>

                      <button
                        onClick={() => resetBusSeats(bus.id)}
                        className="flex items-center space-x-1 px-2.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 text-xs font-bold min-h-[38px]"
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
                        className="p-2 rounded-lg bg-rose-600/20 hover:bg-rose-600 text-rose-300 hover:text-white transition-colors min-h-[38px]"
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

                  {/* Action Bar for Admin with WhatsApp Ticket Dispatch */}
                  <div className="pt-2.5 border-t border-slate-800 flex items-center justify-between flex-wrap gap-2">
                    <div className="flex items-center space-x-2 flex-wrap gap-y-2">
                      <a
                        href={`tel:${bk.passengerPhone}`}
                        className="flex items-center space-x-1 px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold active:scale-95 min-h-[40px] border border-slate-700"
                      >
                        <PhoneCall className="w-3.5 h-3.5 text-emerald-400" />
                        <span>कॉल ({bk.passengerPhone})</span>
                      </a>

                      {/* CONFIRM & SEND WHATSAPP TICKET BUTTON */}
                      <button
                        onClick={() => {
                          if (bk.status !== 'Confirmed') {
                            updateBookingStatus(bk.id, 'Confirmed');
                          }
                          const cleanPhone = (bk.passengerPhone || '').replace(/\D/g, '');
                          const ticketMsg = `🎫 *शेखपुरा कनेक्ट - बस ई-टिकट कन्फर्मेशन* 🎫
----------------------------------------
यात्री का नाम: *${bk.passengerName}*
बुकिंग आईडी: *${bk.id}*
बस: *${bk.busName}*
मार्ग: *${bk.from} ➔ ${bk.to}*
यात्रा तिथि: *${bk.journeyDate}*
सीट संख्या: *${(bk.seats || []).join(', ')}*
बोर्डिंग पॉइंट: *${bk.boardingPoint || 'शेखपुरा बस स्टैंड'}*
कुल किराया: *₹${bk.totalAmount}* (${bk.paymentMode || 'Cash'})
स्थिति: *Confirmed (स्वीकृत)*
----------------------------------------
आपकी यात्रा सुखद व सुरक्षित रहे!
🔗 शेखपुरा कनेक्ट पोर्टल: https://sheikhpura.vercel.app/
📞 सहायता नंबर: +91 6201558789 (सूरज कुमार)`;
                          window.open(`https://wa.me/91${cleanPhone}?text=${encodeURIComponent(ticketMsg)}`, '_blank');
                        }}
                        className="flex items-center space-x-1.5 px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black shadow-md shadow-emerald-600/30 active:scale-95 transition-all min-h-[42px]"
                        title="Confirm Booking and Send Formatted WhatsApp E-Ticket"
                      >
                        <MessageSquare className="w-4 h-4" />
                        <span>{bk.status === 'Confirmed' ? 'WhatsApp टिकट पुनः भेजें' : 'कन्फर्म & WhatsApp टिकट भेजें'}</span>
                      </button>
                    </div>

                    <div className="flex items-center space-x-2">
                      {bk.status !== 'Confirmed' && (
                        <button
                          onClick={() => updateBookingStatus(bk.id, 'Confirmed')}
                          className="px-3 py-2 rounded-xl bg-emerald-600/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold min-h-[40px] hover:bg-emerald-600 hover:text-white"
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
                          className="px-3 py-2 rounded-xl bg-rose-600/20 text-rose-300 border border-rose-500/30 text-xs font-bold min-h-[40px] hover:bg-rose-600 hover:text-white"
                        >
                          Cancel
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
      {/* CITIZEN INACCURACY & CORRECTION REPORTS MODERATION */}
      {/* ============================================================== */}
      {activeTab === 'reports' && (
        <div className="space-y-4 animate-in fade-in">
          <div className="p-4 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl flex items-center justify-between flex-wrap gap-3">
            <div>
              <h2 className="text-base sm:text-lg font-black text-white flex items-center space-x-2">
                <AlertCircle className="w-5 h-5 text-amber-400" />
                <span>नागरिक सुझाव व त्रुटि रिपोर्ट (Citizen Correction Reports)</span>
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                बस समय, बंद क्लीनिक, दुकान या अन्य त्रुटि सुधार हेतु नागरिकों द्वारा भेजे गए सुझाव।
              </p>
            </div>
            <span className="text-xs font-bold px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
              कुल रिपोर्ट्स: {(wrongInfoReports || []).length}
            </span>
          </div>

          {(wrongInfoReports || []).length === 0 ? (
            <div className="text-center py-12 bg-slate-900/60 rounded-3xl border border-slate-800 p-6">
              <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto mb-2" />
              <h3 className="text-sm font-bold text-white">कोई लंबित सुझाव रिपोर्ट नहीं है</h3>
              <p className="text-xs text-slate-400 mt-1">सभी जानकारी सत्यापित एवं सटीक हैं।</p>
            </div>
          ) : (
            <div className="space-y-3">
              {(wrongInfoReports || []).map((rep) => (
                <div
                  key={rep.id}
                  className={`p-4 rounded-2xl border transition-all ${
                    rep.status === 'Resolved'
                      ? 'bg-slate-900/50 border-slate-800 opacity-70'
                      : 'bg-slate-900 border-amber-500/40 shadow-lg'
                  }`}
                >
                  <div className="flex items-start justify-between flex-wrap gap-2">
                    <div>
                      <div className="flex items-center space-x-2 flex-wrap gap-y-1">
                        <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-500/30">
                          {rep.entityType}
                        </span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/30">
                          {rep.issueType}
                        </span>
                        <span className="text-[11px] font-semibold text-slate-400">
                          {rep.reportedAt}
                        </span>
                      </div>
                      <h4 className="text-sm font-black text-white mt-1.5">{rep.entityTitle}</h4>
                    </div>

                    <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded-full border ${
                      rep.status === 'Resolved'
                        ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                        : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                    }`}>
                      {rep.status === 'Resolved' ? '✓ Resolved (सुलझा लिया गया)' : 'Pending (लंबित)'}
                    </span>
                  </div>

                  <div className="mt-3 p-3 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-200">
                    <span className="text-slate-400 block text-[10px] uppercase font-bold mb-0.5">नागरिक का विवरण / सही जानकारी:</span>
                    <p className="leading-relaxed font-medium">{rep.details}</p>
                  </div>

                  <div className="mt-3 pt-2.5 border-t border-slate-800/80 flex items-center justify-between flex-wrap gap-2">
                    {rep.reporterPhone ? (
                      <a
                        href={`tel:${rep.reporterPhone}`}
                        className="flex items-center space-x-1.5 text-xs text-sky-400 hover:text-sky-300 font-bold"
                      >
                        <PhoneCall className="w-3.5 h-3.5" />
                        <span>कॉल करें: +91 {rep.reporterPhone}</span>
                      </a>
                    ) : (
                      <span className="text-[11px] text-slate-500 italic">नागरिक ने फोन नंबर नहीं दिया</span>
                    )}

                    <div className="flex items-center space-x-2">
                      {rep.status !== 'Resolved' && (
                        <button
                          onClick={() => resolveWrongInfoReport(rep.id)}
                          className="flex items-center space-x-1 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-md active:scale-95"
                        >
                          <Check className="w-3.5 h-3.5" />
                          <span>सुलझा लिया गया</span>
                        </button>
                      )}
                      <button
                        onClick={() => deleteWrongInfoReport(rep.id)}
                        className="p-1.5 rounded-xl bg-slate-800 hover:bg-rose-600/30 text-slate-400 hover:text-rose-300 border border-slate-700 active:scale-95 transition-colors"
                        title="हटाएं"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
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
              <p className="text-xs text-slate-400">Google News & Facebook RSS ऑटो-सिंक, नागरिक रिपोर्ट मॉडरेशन</p>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => autoFetchNewsNow(true)}
                disabled={isAutoSyncingNews}
                className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold shadow-md active:scale-95 disabled:opacity-50"
              >
                <Zap className="w-3.5 h-3.5" />
                <span>{isAutoSyncingNews ? 'सिंक हो रहा...' : 'ऑटो-सिंक चलाएं'}</span>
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

          {/* External RSS Feeds & Auto-Remove Sync Controls */}
          <div className="p-4 rounded-3xl bg-slate-900 border border-slate-800 space-y-3 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-center space-x-2">
                <Globe className="w-4 h-4 text-sky-400" />
                <h3 className="text-xs sm:text-sm font-black text-white">
                  बाहरी RSS & फेसबुक पेज फीड्स (External Feeds & Auto-Remove)
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAddRssModal(!showAddRssModal)}
                className="text-xs text-sky-400 hover:text-sky-300 font-bold hover:underline flex items-center space-x-1"
              >
                <span>{showAddRssModal ? 'फॉर्म बंद करें' : '+ नया RSS फीड जोड़ें'}</span>
              </button>
            </div>

            {/* Explanation of Auto-Remove Sync Logic */}
            <div className="p-3 rounded-2xl bg-sky-950/40 border border-sky-800/40 text-[11px] text-sky-200 flex items-start space-x-2">
              <Sparkles className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                <strong>ऑटो-रिमूव सिंक (Auto-Remove Sync):</strong> हर 30-60 मिनट में Vercel Cron Job द्वारा और जब आप "ऑटो-सिंक चलाएं" दबाते हैं, तो Google News और सक्रिय Facebook RSS फीड्स से ताज़ा समाचार आ जाते हैं। यदि स्रोत पेज से कोई पोस्ट हटा दी जाती है, तो वह शेखपुरा कनेक्ट से भी स्वतः हट जाती है। <em>(नोट: एडमिन द्वारा मैनुअल पोस्ट की गई खबरें सुरक्षित रहेंगी)।</em>
              </p>
            </div>

            {/* Add Feed Collapsible Form */}
            {showAddRssModal && (
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!newRssUrl.trim()) return;
                  addRssFeed({
                    name: newRssName.trim() || 'Custom RSS Feed',
                    url: newRssUrl.trim(),
                    active: true,
                    type: 'custom_rss'
                  });
                  setNewRssName('');
                  setNewRssUrl('');
                  setShowAddRssModal(false);
                }}
                className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5 text-xs"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div>
                    <label className="block text-slate-400 font-bold mb-1">फीड / फेसबुक पेज नाम</label>
                    <input
                      type="text"
                      value={newRssName}
                      onChange={(e) => setNewRssName(e.target.value)}
                      placeholder="उदा. शेखपुरा लाइव न्यूज़ (FB Page)"
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-slate-400 font-bold mb-1">RSS / RSS-Bridge URL</label>
                    <input
                      type="url"
                      value={newRssUrl}
                      onChange={(e) => setNewRssUrl(e.target.value)}
                      placeholder="https://openrss.org/facebook/..."
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white font-mono text-xs"
                      required
                    />
                  </div>
                </div>
                <div className="flex justify-end space-x-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setShowAddRssModal(false)}
                    className="px-3 py-1.5 rounded-xl bg-slate-800 text-slate-300 font-bold"
                  >
                    रद्द करें
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-1.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-black"
                  >
                    फीड सहेजें
                  </button>
                </div>
              </form>
            )}

            {/* List of Configured RSS Feeds */}
            <div className="space-y-2">
              {rssFeeds.map((feed) => (
                <div
                  key={feed.id}
                  className="p-3 rounded-2xl bg-slate-950 border border-slate-800/80 flex items-center justify-between flex-wrap gap-2 text-xs"
                >
                  <div className="space-y-0.5 max-w-md sm:max-w-xl">
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-white">{feed.name}</span>
                      <span className={`text-[10px] font-black px-2 py-0.5 rounded-full border ${
                        feed.active 
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'
                          : 'bg-slate-800 text-slate-400 border-slate-700'
                      }`}>
                        {feed.active ? '🟢 सक्रिय (Active)' : '⚪ बंद (Off)'}
                      </span>
                    </div>
                    <p className="text-[11px] text-slate-400 font-mono truncate">{feed.url}</p>
                  </div>

                  <div className="flex items-center space-x-2">
                    <button
                      type="button"
                      onClick={() => toggleRssFeed(feed.id)}
                      className={`px-2.5 py-1 rounded-xl text-xs font-bold border transition-all ${
                        feed.active
                          ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 hover:bg-amber-500/30'
                          : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 hover:bg-emerald-500/30'
                      }`}
                    >
                      {feed.active ? 'रोकें' : 'सक्रिय करें'}
                    </button>
                    {feed.id !== 'feed-google-news' && (
                      <button
                        type="button"
                        onClick={() => {
                          if (confirm(`क्या आप ${feed.name} फीड को हटाना चाहते हैं?`)) {
                            deleteRssFeed(feed.id);
                          }
                        }}
                        className="p-1.5 rounded-xl bg-rose-600/20 text-rose-400 hover:bg-rose-600 hover:text-white transition-colors"
                        title="फीड हटाएं"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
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
                      <div className="flex items-center flex-wrap gap-1.5">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/20 text-amber-300">
                          {item.category}
                        </span>
                        <span className="text-amber-400 font-bold flex items-center space-x-1 bg-amber-950/40 px-2 py-0.5 rounded border border-amber-800/40 text-[10px]">
                          <Clock className="w-3 h-3 text-amber-400" />
                          <span>{formatTimeAgo(item.publishedAt || item.date)}</span>
                        </span>
                        <span className="text-xs text-slate-400">प्रेषक: {item.author}</span>
                      </div>

                      {item.sourceName && (
                        <div className="flex items-center space-x-1.5 text-xs text-sky-300 mt-1">
                          <FacebookIcon className="w-3.5 h-3.5 text-[#1877F2] flex-shrink-0" />
                          <span>स्रोत: <strong>{item.sourceName}</strong></span>
                          {item.sourceUrl && (
                            <a 
                              href={item.sourceUrl} 
                              target="_blank" 
                              rel="noopener noreferrer" 
                              className="text-sky-400 hover:text-sky-200 underline text-[11px] ml-1"
                            >
                              पोस्ट लिंक देखें ↗
                            </a>
                          )}
                        </div>
                      )}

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
                  <p className="text-[11px] text-slate-400 flex items-center flex-wrap gap-1.5 mt-0.5">
                    <span className="text-amber-300 font-bold flex items-center space-x-0.5">
                      <Clock className="w-2.5 h-2.5 text-amber-400" />
                      <span>{formatTimeAgo(item.publishedAt || item.date)}</span>
                    </span>
                    <span>•</span>
                    <span>{item.date}</span>
                    <span>•</span>
                    <span>{item.category}</span>
                    {item.sourceName && (
                      <>
                        <span>•</span>
                        <span className="text-sky-300 flex items-center space-x-0.5">
                          <FacebookIcon className="w-2.5 h-2.5 text-[#1877F2]" />
                          <span>{item.sourceName.split('(')[0]}</span>
                        </span>
                      </>
                    )}
                    {item.isAutoFetched && <span className="text-sky-400 font-bold ml-1">• ऑटो-अपडेट</span>}
                  </p>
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
      {/* 5. TRAINS MANAGER WITH RUNNING / CANCELLED 1-TAP CONTROLS */}
      {/* ============================================================== */}
      {activeTab === 'trains' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-black text-white">शेखपुरा जंक्शन ट्रेन परिचालन एवं स्थिति प्रबंधन</h2>
              <p className="text-xs text-slate-400">ट्रेनों की दैनिक परिचालन स्थिति (Running vs Cancelled) और प्रभावित रूट 1-टैप में नियंत्रित करें</p>
            </div>
            <button
              onClick={() => setShowAddTrainModal(true)}
              className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-black shadow-md active:scale-95 shrink-0"
            >
              <Plus className="w-4 h-4" />
              <span>नई ट्रेन जोड़ें</span>
            </button>
          </div>

          {/* Quick Metrics Bar: Total, Running, Cancelled */}
          <div className="grid grid-cols-3 gap-2.5">
            <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800 text-center">
              <span className="text-[11px] font-bold text-slate-400 block">कुल SHK ट्रेनें</span>
              <span className="text-lg sm:text-xl font-black text-white font-mono mt-0.5 block">{trains.length}</span>
            </div>
            <div className="p-3 rounded-2xl bg-emerald-950/40 border border-emerald-500/40 text-center">
              <span className="text-[11px] font-bold text-emerald-400 block">🟢 चल रही हैं</span>
              <span className="text-lg sm:text-xl font-black text-emerald-300 font-mono mt-0.5 block">
                {trains.filter(t => (t.status || 'running') === 'running').length}
              </span>
            </div>
            <div className="p-3 rounded-2xl bg-rose-950/40 border border-rose-500/40 text-center">
              <span className="text-[11px] font-bold text-rose-400 block">🔴 आज रद्द ट्रेनें</span>
              <span className="text-lg sm:text-xl font-black text-rose-300 font-mono mt-0.5 block">
                {trains.filter(t => t.status === 'cancelled').length}
              </span>
            </div>
          </div>

          {/* Optional Indian Railways / NTES API Key Settings Slot */}
          <div className="p-4 rounded-3xl bg-slate-900 border border-slate-800 space-y-2 shadow-xl">
            <div className="flex items-center space-x-2">
              <Train className="w-4 h-4 text-indigo-400" />
              <h3 className="text-xs sm:text-sm font-black text-white">
                Indian Railways / NTES API Key (वैकल्पिक / Optional)
              </h3>
            </div>
            <p className="text-[11px] text-slate-400">
              भविष्य में NTES / CRIS रेलवे सर्वर से ऑटो-कैंसिलेशन सिंक करने के लिए अपना API Key यहां सहेजें। वर्तमान में आप नीचे दिए गए 1-टैप टॉगल से किसी भी ट्रेन को सीधे "रद्द" या "चालू" कर सकते हैं।
            </p>
            <div className="flex items-center space-x-2 pt-1">
              <input
                type="text"
                value={railwayApiKeyInput}
                onChange={(e) => setRailwayApiKeyInput(e.target.value)}
                placeholder="उदा. IR_API_KEY_xxxxxxxxxxxx (वैकल्पिक)"
                className="flex-1 px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs font-mono"
              />
              <button
                type="button"
                onClick={() => saveTrainSettings({ apiKey: railwayApiKeyInput.trim() })}
                className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all active:scale-95 shadow-md shrink-0"
              >
                Key सहेजें
              </button>
            </div>
          </div>

          {/* Train List with 1-Tap Running / Cancelled Toggle */}
          <div className="space-y-3">
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-400">
              दैनिक ट्रेन स्टेटस नियंत्रक (Fast 1-Tap Running vs Cancelled)
            </h3>

            {trains.map((t) => {
              const isCancelled = t.status === 'cancelled';
              const isEditing = editingTrainCancellation?.id === t.id;

              return (
                <div
                  key={t.id}
                  className={`p-4 rounded-3xl border transition-all space-y-3 ${
                    isCancelled
                      ? 'bg-rose-950/20 border-rose-500/50 shadow-lg'
                      : 'bg-slate-900 border-slate-800'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="flex items-center space-x-2 flex-wrap gap-1">
                        <span className="text-xs font-mono font-black text-indigo-400 px-2 py-0.5 rounded bg-indigo-500/20 border border-indigo-500/30">
                          #{t.trainNumber}
                        </span>
                        <h4 className="text-sm font-extrabold text-white">
                          {t.hindiName || t.trainName}
                        </h4>
                        <span className="text-xs text-slate-400">({t.trainName})</span>
                      </div>
                      <p className="text-xs text-slate-300 mt-1">
                        {t.fromStation} ➔ {t.toStation} ({t.depTime} - {t.arrTime}) • {t.platform}
                      </p>
                    </div>

                    {/* Fast 1-Tap Toggle: Running vs Cancelled */}
                    <div className="flex items-center space-x-2 self-start sm:self-auto shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          if (isCancelled) {
                            updateTrainStatus(t.id, 'running');
                          }
                        }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-1 border ${
                          !isCancelled
                            ? 'bg-emerald-600 text-white border-emerald-500 shadow-md shadow-emerald-900/30 font-black ring-2 ring-emerald-500/30'
                            : 'bg-slate-950 text-slate-400 border-slate-800 hover:bg-slate-800'
                        }`}
                        title="ट्रेन को सामान्य परिचालन में रखें"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>🟢 चालू (Running)</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          if (!isCancelled) {
                            setEditingTrainCancellation({
                              id: t.id,
                              cancelledRoute: t.cancelledRoute || 'किऊल - शेखपुरा - गया रेलखंड पर रद्द',
                              cancellationReason: t.cancellationReason || 'ट्रैक दोहरीकरण व सेफ्टी ब्लॉक',
                              cancellationDate: t.cancellationDate || 'आज'
                            });
                            updateTrainStatus(
                              t.id, 
                              'cancelled', 
                              t.cancelledRoute || 'किऊल - शेखपुरा - गया रेलखंड पर रद्द',
                              t.cancellationReason || 'सुरक्षा एवं तकनीकी कारण',
                              t.cancellationDate || 'आज'
                            );
                          } else {
                            // Toggle open/close editor
                            setEditingTrainCancellation(isEditing ? null : {
                              id: t.id,
                              cancelledRoute: t.cancelledRoute || 'किऊल - शेखपुरा - गया रेलखंड पर रद्द',
                              cancellationReason: t.cancellationReason || 'ट्रैक दोहरीकरण व सेफ्टी ब्लॉक',
                              cancellationDate: t.cancellationDate || 'आज'
                            });
                          }
                        }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-1 border ${
                          isCancelled
                            ? 'bg-rose-600 text-white border-rose-500 shadow-md shadow-rose-900/30 font-black ring-2 ring-rose-500/40 animate-pulse'
                            : 'bg-slate-950 text-rose-400 border-rose-900/40 hover:bg-rose-950/40'
                        }`}
                        title="ट्रेन को आज रद्द घोषित करें"
                      >
                        <X className="w-3.5 h-3.5" />
                        <span>🔴 आज रद्द (Cancelled)</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          if (confirm(`क्या आप ${t.trainName} को हटाना चाहते हैं?`)) {
                            deleteTrain(t.id);
                          }
                        }}
                        className="p-2 rounded-xl text-slate-400 hover:text-rose-400 hover:bg-slate-800 transition-colors"
                        title="ट्रेन हटाएं"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Highlighted Cancellation Editor (Visible when cancelled or editing) */}
                  {isCancelled && (
                    <div className="p-3.5 rounded-2xl bg-rose-950/40 border border-rose-500/40 text-xs space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-rose-300 font-black flex items-center space-x-1">
                          <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />
                          <span>कैंसिलेशन कारण एवं प्रभावित सेक्शन:</span>
                        </span>
                        <span className="text-[11px] text-rose-400 font-bold">
                          यह जानकारी यूज़र ऐप में हाईलाइट होगी
                        </span>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 mb-0.5">प्रभावित रूट (Cancelled Route)</label>
                          <input
                            type="text"
                            value={isEditing ? editingTrainCancellation.cancelledRoute : (t.cancelledRoute || '')}
                            onChange={(e) => {
                              const val = e.target.value;
                              setEditingTrainCancellation(prev => ({
                                ...(prev || { id: t.id }),
                                id: t.id,
                                cancelledRoute: val,
                                cancellationReason: prev?.cancellationReason || t.cancellationReason || '',
                                cancellationDate: prev?.cancellationDate || t.cancellationDate || 'आज'
                              }));
                            }}
                            placeholder="उदा. किऊल - शेखपुरा - गया रूट पर"
                            className="w-full px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 mb-0.5">रद्द होने का कारण (Reason)</label>
                          <input
                            type="text"
                            value={isEditing ? editingTrainCancellation.cancellationReason : (t.cancellationReason || '')}
                            onChange={(e) => {
                              const val = e.target.value;
                              setEditingTrainCancellation(prev => ({
                                ...(prev || { id: t.id }),
                                id: t.id,
                                cancelledRoute: prev?.cancelledRoute || t.cancelledRoute || '',
                                cancellationReason: val,
                                cancellationDate: prev?.cancellationDate || t.cancellationDate || 'आज'
                              }));
                            }}
                            placeholder="उदा. ट्रैक दोहरीकरण कार्य / कोहरा"
                            className="w-full px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
                          />
                        </div>

                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 mb-0.5">तारीख (Date)</label>
                          <div className="flex items-center space-x-1.5">
                            <input
                              type="text"
                              value={isEditing ? editingTrainCancellation.cancellationDate : (t.cancellationDate || 'आज')}
                              onChange={(e) => {
                                const val = e.target.value;
                                setEditingTrainCancellation(prev => ({
                                  ...(prev || { id: t.id }),
                                  id: t.id,
                                  cancelledRoute: prev?.cancelledRoute || t.cancelledRoute || '',
                                  cancellationReason: prev?.cancellationReason || t.cancellationReason || '',
                                  cancellationDate: val
                                }));
                              }}
                              placeholder="आज (Today)"
                              className="w-full px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs"
                            />
                            <button
                              type="button"
                              onClick={() => {
                                const obj = editingTrainCancellation || t;
                                updateTrainStatus(
                                  t.id, 
                                  'cancelled', 
                                  obj.cancelledRoute || 'किऊल - शेखपुरा - गया रेलखंड पर रद्द',
                                  obj.cancellationReason || 'सुरक्षा एवं तकनीकी कारण',
                                  obj.cancellationDate || 'आज'
                                );
                                setEditingTrainCancellation(null);
                              }}
                              className="px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shrink-0"
                            >
                              सहेजें
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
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
            <div className="space-y-2.5">
              {directory.map((item) => (
                <div
                  key={item.id}
                  className={`p-3.5 rounded-2xl bg-slate-900 border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-3 ${
                    item.featured ? 'border-amber-500/50 bg-gradient-to-r from-amber-950/20 to-slate-900' : 'border-slate-800'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center space-x-2 flex-wrap gap-y-1">
                      <h4 className="text-xs sm:text-sm font-black text-white">{item.name}</h4>
                      {item.featured && (
                        <span className="flex items-center space-x-1 px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-[10px] font-black">
                          <Star className="w-3 h-3 fill-amber-400" />
                          <span>Featured • प्रमुख</span>
                        </span>
                      )}
                      {item.verified && (
                        <span className="flex items-center space-x-0.5 px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-bold">
                          <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                          <span>सत्यापित</span>
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-300">{item.specialty} • {item.address}</p>
                    <p className="text-[11px] text-slate-400">
                      फोन: <strong className="text-slate-200">{item.phone}</strong> {item.fee && `• शुल्क: ${item.fee}`}
                    </p>
                  </div>

                  {/* Toggle Controls: Featured & Verified */}
                  <div className="flex items-center space-x-2 flex-wrap gap-y-2">
                    <button
                      type="button"
                      onClick={() => toggleDirectoryFeatured(item.id)}
                      className={`flex items-center space-x-1 px-3 py-1.5 rounded-xl text-xs font-bold transition-all min-h-[38px] active:scale-95 ${
                        item.featured
                          ? 'bg-amber-500 text-slate-950 font-black shadow-md shadow-amber-500/20'
                          : 'bg-slate-800 text-slate-400 hover:text-white border border-slate-700'
                      }`}
                      title="Toggle Featured status"
                    >
                      <Star className={`w-3.5 h-3.5 ${item.featured ? 'fill-slate-950 text-slate-950' : 'text-slate-400'}`} />
                      <span>{item.featured ? 'Featured ON' : 'Make Featured'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => toggleDirectoryVerified(item.id)}
                      className={`flex items-center space-x-1 px-3 py-1.5 rounded-xl text-xs font-bold transition-all min-h-[38px] active:scale-95 ${
                        item.verified
                          ? 'bg-emerald-600 text-white font-black'
                          : 'bg-slate-800 text-slate-400 hover:text-white border border-slate-700'
                      }`}
                      title="Toggle Verified badge"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{item.verified ? 'Verified' : 'Unverified'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        if (confirm(`क्या आप ${item.name} को डायरेक्टरी से हटाना चाहते हैं?`)) {
                          deleteDirectoryItem(item.id);
                        }
                      }}
                      className="p-2 rounded-xl bg-rose-600/20 hover:bg-rose-600 text-rose-300 hover:text-white transition-colors min-h-[38px]"
                      title="Delete Listing"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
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
      {/* 7.5 SPAM MODERATION, BLOCKED NUMBERS & DATABASE BACKUP */}
      {/* ============================================================== */}
      {activeTab === 'security' && (
        <div className="space-y-4 animate-in fade-in">
          {/* Header */}
          <div className="p-4 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 rounded-2xl bg-rose-500/20 text-rose-400 border border-rose-500/30">
                <Shield className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-base font-black text-white">
                  स्पैम नियंत्रण, ब्लैकलिस्ट एवं डेटा बैकअप
                </h2>
                <p className="text-xs text-slate-400">
                  फर्जी बुकिंग या फेक न्यूज पोस्ट करने वाले नंबरों को ब्लॉक करें तथा सम्पूर्ण डेटा सुरक्षित डाउनलोड करें
                </p>
              </div>
            </div>

            <span className="text-xs font-mono font-bold px-3 py-1 rounded-xl bg-slate-950 border border-slate-800 text-rose-300 self-start sm:self-auto">
              ब्लॉक नंबर: {(blockedNumbers || []).length}
            </span>
          </div>

          {/* Section 1: Add Number to Blocklist */}
          <div className="p-4 sm:p-5 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-3">
            <h3 className="text-sm font-black text-white flex items-center space-x-2">
              <Ban className="w-4 h-4 text-rose-400" />
              <span>नया स्पैम नंबर ब्लॉक करें (Add to Blocklist)</span>
            </h3>
            <p className="text-xs text-slate-400">
              ब्लॉक किया गया नंबर शेखपुरा कनेक्ट पर बस सीट बुक नहीं कर सकेगा और न ही नागरिक समाचार या खोया-पाया अलर्ट पोस्ट कर सकेगा।
            </p>

            <form onSubmit={handleAddBlockedNumber} className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">10-अंकीय मोबाइल नंबर *</label>
                <input
                  type="tel"
                  required
                  pattern="[0-9]{10}"
                  value={newBlockedPhone}
                  onChange={(e) => setNewBlockedPhone(e.target.value)}
                  placeholder="उदा. 9876543210"
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs font-mono"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1">ब्लॉक करने का कारण (Reason)</label>
                <input
                  type="text"
                  value={newBlockedReason}
                  onChange={(e) => setNewBlockedReason(e.target.value)}
                  placeholder="उदा. बार-बार फर्जी बुकिंग, स्पैम मैसेज"
                  className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                />
              </div>

              <div className="flex items-end">
                <button
                  type="submit"
                  className="w-full py-2.5 px-4 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-black text-xs shadow-md shadow-rose-600/30 active:scale-95 transition-all flex items-center justify-center space-x-1.5 min-h-[44px]"
                >
                  <Ban className="w-4 h-4" />
                  <span>ब्लॉक सूची में जोड़ें</span>
                </button>
              </div>
            </form>
          </div>

          {/* Section 2: Active Blocklist Table */}
          <div className="p-4 sm:p-5 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-3">
            <h3 className="text-sm font-black text-white flex items-center space-x-2">
              <Shield className="w-4 h-4 text-amber-400" />
              <span>सक्रिय ब्लॉक सूची (Blocked Numbers List)</span>
            </h3>

            {(blockedNumbers || []).length === 0 ? (
              <div className="p-6 text-center bg-slate-950 rounded-2xl border border-slate-800 text-xs text-slate-400">
                कोई नंबर ब्लॉक नहीं है। सभी नागरिक सेवाएं सुचारू रूप से चालू हैं।
              </div>
            ) : (
              <div className="space-y-2">
                {blockedNumbers.map((item) => (
                  <div
                    key={item.id || item.phone}
                    className="p-3 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between flex-wrap gap-2 text-xs"
                  >
                    <div>
                      <div className="flex items-center space-x-2">
                        <span className="font-mono font-black text-rose-400 text-sm">{item.phone}</span>
                        <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30">
                          Blocked
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        कारण: <span className="text-slate-300">{item.reason || 'स्पैम गतिविधि'}</span> • दिनांक: {item.blockedAt || 'हाल ही में'}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        if (confirm(`क्या आप ${item.phone} को अनब्लॉक करना चाहते हैं?`)) {
                          removeBlockedNumber(item.id || item.phone);
                        }
                      }}
                      className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700 text-xs font-bold active:scale-95 transition-all min-h-[38px]"
                    >
                      अनब्लॉक करें (Remove)
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Section 3: Data Export & Offline Backup */}
          <div className="p-4 sm:p-5 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-3">
            <div className="flex items-center space-x-2">
              <Database className="w-4 h-4 text-emerald-400" />
              <h3 className="text-sm font-black text-white">
                डेटाबेस बैकअप एवं CSV/JSON एक्सपोर्ट (Download Database Backup)
              </h3>
            </div>
            <p className="text-xs text-slate-400">
              शेखपुरा कनेक्ट का सम्पूर्ण डेटा (बसें, ट्रेनें, बुकिंग्स, डायरेक्टरी, मंडी भाव, सोना-चांदी भाव, समाचार) अपने कंप्यूटर या मोबाइल में सुरक्षित डाउनलोड करें।
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              {/* Full JSON Backup */}
              <button
                type="button"
                onClick={handleExportJSON}
                className="p-4 rounded-2xl bg-slate-950 hover:bg-slate-800/80 border border-slate-800 hover:border-slate-700 text-left space-y-2 group transition-all min-h-[44px] active:scale-95"
              >
                <div className="flex items-center justify-between">
                  <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400 group-hover:scale-110 transition-transform">
                    <Download className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono font-black text-amber-300 px-2 py-0.5 rounded bg-amber-500/10">
                    JSON Backup
                  </span>
                </div>
                <div>
                  <h4 className="text-xs font-black text-white">पूर्ण डेटाबेस डाउनलोड (Full JSON)</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">सभी 12+ टेबल्स और सेटिंग्स का कम्प्लीट बैकअप</p>
                </div>
              </button>

              {/* Bookings CSV */}
              <button
                type="button"
                onClick={handleExportBookingsCSV}
                className="p-4 rounded-2xl bg-slate-950 hover:bg-slate-800/80 border border-slate-800 hover:border-slate-700 text-left space-y-2 group transition-all min-h-[44px] active:scale-95"
              >
                <div className="flex items-center justify-between">
                  <div className="p-2 rounded-xl bg-emerald-500/20 text-emerald-400 group-hover:scale-110 transition-transform">
                    <FileText className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono font-black text-emerald-300 px-2 py-0.5 rounded bg-emerald-500/10">
                    CSV Excel
                  </span>
                </div>
                <div>
                  <h4 className="text-xs font-black text-white">बुकिंग सूची (Bookings CSV)</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">{bookings.length} यात्रियों के नाम, फोन, किराया डेटा</p>
                </div>
              </button>

              {/* Buses CSV */}
              <button
                type="button"
                onClick={handleExportBusesCSV}
                className="p-4 rounded-2xl bg-slate-950 hover:bg-slate-800/80 border border-slate-800 hover:border-slate-700 text-left space-y-2 group transition-all min-h-[44px] active:scale-95"
              >
                <div className="flex items-center justify-between">
                  <div className="p-2 rounded-xl bg-sky-500/20 text-sky-400 group-hover:scale-110 transition-transform">
                    <Bus className="w-5 h-5" />
                  </div>
                  <span className="text-[10px] font-mono font-black text-sky-300 px-2 py-0.5 rounded bg-sky-500/10">
                    CSV Excel
                  </span>
                </div>
                <div>
                  <h4 className="text-xs font-black text-white">बस समय-सारणी (Buses CSV)</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">{buses.length} बसों का रूट, समय, किराया सूची</p>
                </div>
              </button>
            </div>
          </div>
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
      {/* 11. MANDI BHAV & GOLD-SILVER BULLION RATES MANAGER */}
      {/* ============================================================== */}
      {activeTab === 'mandi' && (
        <div className="space-y-4 animate-in fade-in">
          {/* Main Subtab Switcher: Mandi Bhav vs Gold & Silver */}
          <div className="flex items-center space-x-2 p-1.5 rounded-2xl bg-slate-900 border border-slate-800">
            <button
              type="button"
              onClick={() => setRatesSubTab('mandi')}
              className={`flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-black transition-all flex items-center justify-center space-x-2 min-h-[44px] ${
                ratesSubTab === 'mandi'
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Wheat className="w-4 h-4" />
              <span>सब्जी एवं अनाज मंडी भाव ({(mandiBhav?.items || []).length})</span>
            </button>

            <button
              type="button"
              onClick={() => setRatesSubTab('gold')}
              className={`flex-1 py-2.5 px-4 rounded-xl text-xs sm:text-sm font-black transition-all flex items-center justify-center space-x-2 min-h-[44px] ${
                ratesSubTab === 'gold'
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800'
              }`}
            >
              <Coins className="w-4 h-4 text-amber-900" />
              <span>सोना एवं चांदी भाव (Bullion Rates)</span>
            </button>
          </div>

          {/* ============================================================== */}
          {/* 11A. MANDI BHAV FAST INLINE SINGLE TABLE VIEW */}
          {/* ============================================================== */}
          {ratesSubTab === 'mandi' && (
            <div className="space-y-4">
              {/* Header with Timestamp Update and Single "Save All Rates" Button */}
              <div className="p-4 sm:p-5 rounded-3xl bg-slate-900 border border-slate-800 shadow-xl space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm sm:text-base font-black text-white flex items-center space-x-2">
                      <Wheat className="w-4 h-4 text-amber-400" />
                      <span>शेखपुरा थोक मंडी भाव - फास्ट टेबल एडिटर</span>
                    </h3>
                    <p className="text-xs text-slate-400">
                      सभी वस्तुओं की कीमतें एक ही टेबल में बदलें और एक क्लिक में सभी दरें सहेजें।
                    </p>
                  </div>

                  {/* ONE-TAP SAVE ALL MANDI RATES BUTTON */}
                  <button
                    type="button"
                    onClick={handleSaveAllMandiRates}
                    className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs sm:text-sm shadow-md shadow-emerald-600/30 active:scale-95 transition-all flex items-center justify-center space-x-1.5 min-h-[44px] shrink-0"
                  >
                    <Check className="w-4 h-4" />
                    <span>सभी मंडी दरें सहेजें (Save All Rates)</span>
                  </button>
                </div>

                {/* Timestamp Bar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-slate-800/80">
                  <div className="text-xs text-slate-400">
                    वर्तमान समय टैग: <span className="text-emerald-400 font-bold">{mandiBhav?.lastUpdated}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="text"
                      value={mandiTimeInput}
                      onChange={(e) => setMandiTimeInput(e.target.value)}
                      placeholder="समय टैग लिखें..."
                      className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs w-48 sm:w-60"
                    />
                    <button
                      type="button"
                      onClick={() => updateMandiTimestamp(mandiTimeInput)}
                      className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 font-bold text-xs active:scale-95"
                    >
                      समय सहेजें
                    </button>
                  </div>
                </div>
              </div>

              {/* Single Table View for Fast Multi-Price Editing */}
              <div className="rounded-3xl bg-slate-900 border border-slate-800 p-4 shadow-xl space-y-3">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold uppercase text-amber-400 tracking-wider">
                    मंडी दर सूची (फास्ट टेबल संपादन)
                  </h4>
                  <button
                    type="button"
                    onClick={() => setShowAddMandiModal(!showAddMandiModal)}
                    className="text-xs text-sky-400 font-bold hover:underline"
                  >
                    {showAddMandiModal ? 'फॉर्म छिपाएं' : '+ नया उत्पाद जोड़ें'}
                  </button>
                </div>

                {/* Add Item Collapsible */}
                {showAddMandiModal && (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      if (!newMandiItem.name || !newMandiItem.rate) return;
                      addMandiItem(newMandiItem);
                      setNewMandiItem({ name: '', hindiName: '', category: 'sabzi', rate: 20, unit: 'प्रति किलो', trend: 'stable', note: '' });
                      setShowAddMandiModal(false);
                    }}
                    className="p-3.5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5 text-xs"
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
                      className="py-2 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs min-h-[40px]"
                    >
                      सुरक्षित करें (Save Mandi Item)
                    </button>
                  </form>
                )}

                {/* Table of items bound to mandiRatesTable */}
                <div className="space-y-2.5">
                  {mandiRatesTable.map((it, idx) => (
                    <div
                      key={it.id || idx}
                      className="p-3 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between flex-wrap gap-2 text-xs"
                    >
                      <div className="min-w-[130px] sm:w-44">
                        <span className="font-bold text-white block text-sm">{it.hindiName || it.name}</span>
                        <span className="text-[11px] text-slate-400">{it.name} • {it.category}</span>
                      </div>

                      <div className="flex items-center space-x-2 flex-wrap gap-y-2">
                        {/* Rate Input */}
                        <div className="flex items-center space-x-1">
                          <span className="text-slate-400 font-bold">₹</span>
                          <input
                            type="number"
                            value={it.rate}
                            onChange={(e) => {
                              const updated = [...mandiRatesTable];
                              updated[idx] = { ...updated[idx], rate: Number(e.target.value) || 0 };
                              setMandiRatesTable(updated);
                            }}
                            className="w-20 px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-emerald-400 font-black font-mono text-sm"
                          />
                        </div>

                        {/* Unit Input */}
                        <input
                          type="text"
                          value={it.unit}
                          onChange={(e) => {
                            const updated = [...mandiRatesTable];
                            updated[idx] = { ...updated[idx], unit: e.target.value };
                            setMandiRatesTable(updated);
                          }}
                          className="w-24 px-2 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-slate-300 text-xs"
                        />

                        {/* Trend Select */}
                        <select
                          value={it.trend || 'stable'}
                          onChange={(e) => {
                            const updated = [...mandiRatesTable];
                            updated[idx] = { ...updated[idx], trend: e.target.value };
                            setMandiRatesTable(updated);
                          }}
                          className="px-2 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs font-bold"
                        >
                          <option value="stable">स्थिर ➔</option>
                          <option value="up">तेजी ▲</option>
                          <option value="down">गिरावट ▼</option>
                        </select>

                        {/* Delete row */}
                        <button
                          type="button"
                          onClick={() => {
                            if (window.confirm(`क्या आप ${it.hindiName || it.name} को हटाना चाहते हैं?`)) {
                              deleteMandiItem(it.id);
                            }
                          }}
                          className="p-2 rounded-xl bg-rose-600/20 text-rose-400 hover:bg-rose-600 hover:text-white transition-colors"
                          title="हटाएं"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Bottom Save All Button */}
                <div className="pt-3 border-t border-slate-800 flex justify-end">
                  <button
                    type="button"
                    onClick={handleSaveAllMandiRates}
                    className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs sm:text-sm shadow-md shadow-emerald-600/30 active:scale-95 transition-all flex items-center justify-center space-x-2 min-h-[44px]"
                  >
                    <Check className="w-4 h-4" />
                    <span>सभी मंडी दरें सहेजें (Save All Rates)</span>
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* ============================================================== */}
          {/* 11B. GOLD & SILVER BULLION RATES INLINE EDITOR */}
          {/* ============================================================== */}
          {ratesSubTab === 'gold' && (
            <div className="space-y-4">
              {/* Header */}
              <div className="p-4 sm:p-5 rounded-3xl bg-gradient-to-br from-amber-950/40 via-slate-900 to-slate-900 border border-amber-500/40 shadow-xl space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h3 className="text-sm sm:text-base font-black text-white flex items-center space-x-2">
                      <Coins className="w-4 h-4 text-amber-400" />
                      <span>सोना एवं चांदी दैनिक सर्राफा दर (Bullion Rates)</span>
                    </h3>
                    <p className="text-xs text-slate-400">
                      स्पॉट मार्केट लाइव फेच करें या शेखपुरा सर्राफा बाजार के दैनिक सोने (24K, 22K, 18K) एवं चांदी के भाव मैनुअल फाइन-ट्यून करें
                    </p>
                  </div>

                  {/* Actions: Auto-Toggle, Fetch Live, and Save All */}
                  <div className="flex items-center space-x-2 flex-wrap gap-y-2">
                    {/* Auto-Update ON/OFF Toggle */}
                    <button
                      type="button"
                      onClick={() => setAutoBullionEnabled(!autoBullionEnabled)}
                      className={`px-3 py-2 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 border active:scale-95 ${
                        autoBullionEnabled
                          ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40 shadow-sm'
                          : 'bg-slate-800 text-slate-400 border-slate-700 hover:bg-slate-750'
                      }`}
                      title="दैनिक Vercel Cron ऑटो-अपडेट को चालू/बंद करें"
                    >
                      <span className={`w-2 h-2 rounded-full ${autoBullionEnabled ? 'bg-emerald-400 animate-pulse' : 'bg-slate-500'}`}></span>
                      <span>{autoBullionEnabled ? '🟢 ऑटो-सिंक चालू' : '⚪ केवल मैनुअल'}</span>
                    </button>

                    {/* FETCH LIVE RATE NOW BUTTON */}
                    <button
                      type="button"
                      onClick={async () => {
                        const synced = await syncBullionRatesNow(true);
                        if (synced && synced.items) {
                          setGoldSilverTable(synced.items);
                          if (synced.lastUpdated) {
                            setGoldSilverTimeInput(synced.lastUpdated);
                          }
                        }
                      }}
                      disabled={isSyncingBullion}
                      className="px-3.5 py-2 rounded-xl bg-sky-600/30 hover:bg-sky-600 text-sky-200 hover:text-white border border-sky-500/40 font-black text-xs shadow-md active:scale-95 transition-all flex items-center space-x-1.5 disabled:opacity-50"
                      title="स्पॉट एक्सचेंज और USD-INR से लाइव भारतीय भाव फेच करें"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isSyncingBullion ? 'animate-spin text-amber-400' : 'text-sky-300'}`} />
                      <span>{isSyncingBullion ? 'फेच हो रहा...' : '⚡ लाइव भाव फेच करें'}</span>
                    </button>

                    {/* ONE-TAP SAVE BULLION RATES BUTTON */}
                    <button
                      type="button"
                      onClick={handleSaveAllGoldSilverRates}
                      className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs shadow-md shadow-amber-500/20 active:scale-95 transition-all flex items-center justify-center space-x-1.5 shrink-0"
                    >
                      <Check className="w-4 h-4" />
                      <span>भाव सहेजें (Save)</span>
                    </button>
                  </div>
                </div>

                {/* Calculation Info Banner */}
                <div className="p-3 rounded-2xl bg-slate-950/60 border border-slate-800 text-[11px] text-slate-300 flex items-start space-x-2">
                  <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <p className="leading-relaxed">
                    <strong>ऑटो-कैलकुलेशन नियम:</strong> "लाइव भाव फेच करें" दबाने पर अंतरराष्ट्रीय XAU/XAG स्पॉट और USD-INR एक्सचेंज दर लेकर, भारतीय आयात शुल्क (6%) + GST (3%) और रिटेल मार्जिन जोड़कर 24K, 22K, 18K व चांदी की दरें नीचे टेबल में भर दी जाती हैं। आप किसी भी दर को अपनी स्थानीय दुकान के अनुसार बदलकर "भाव सहेजें" पर क्लिक कर सकते हैं।
                  </p>
                </div>

                {/* Timestamp Bar */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-2 border-t border-slate-800/80">
                  <div className="text-xs text-slate-400">
                    स्रोत: <span className="text-amber-300 font-bold">{goldSilverRates?.source || 'शेखपुरा सर्राफा एसोसिएशन'}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <input
                      type="text"
                      value={goldSilverTimeInput}
                      onChange={(e) => setGoldSilverTimeInput(e.target.value)}
                      placeholder="समय टैग लिखें (उदा. 28 दिसम्बर 2026, 11:30 AM)..."
                      className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs w-56 sm:w-72"
                    />
                    <button
                      type="button"
                      onClick={() => updateGoldSilverTimestamp(goldSilverTimeInput)}
                      className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 font-bold text-xs active:scale-95"
                    >
                      समय सहेजें
                    </button>
                  </div>
                </div>
              </div>

              {/* Bullion Rates Table */}
              <div className="rounded-3xl bg-slate-900 border border-slate-800 p-4 shadow-xl space-y-3">
                <div className="space-y-3">
                  {goldSilverTable.map((item, idx) => (
                    <div
                      key={item.id || idx}
                      className="p-4 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between flex-wrap gap-3 text-xs"
                    >
                      <div className="min-w-[160px] sm:w-56 space-y-0.5">
                        <div className="flex items-center space-x-2">
                          <span className="font-black text-white text-sm">{item.nameHindi}</span>
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                            {item.purity}
                          </span>
                        </div>
                        <p className="text-[11px] text-slate-400">{item.name} • {item.unit}</p>
                      </div>

                      <div className="flex items-center space-x-2.5 flex-wrap gap-y-2">
                        {/* Rate Input */}
                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 mb-0.5">दर (₹ Rate)</label>
                          <div className="flex items-center space-x-1">
                            <span className="text-amber-400 font-bold">₹</span>
                            <input
                              type="number"
                              value={item.rate}
                              onChange={(e) => {
                                const updated = [...goldSilverTable];
                                updated[idx] = { ...updated[idx], rate: Number(e.target.value) || 0 };
                                setGoldSilverTable(updated);
                              }}
                              className="w-28 px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-amber-300 font-black font-mono text-sm"
                            />
                          </div>
                        </div>

                        {/* Trend Select */}
                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 mb-0.5">ट्रेंड (Trend)</label>
                          <select
                            value={item.trend || 'stable'}
                            onChange={(e) => {
                              const updated = [...goldSilverTable];
                              updated[idx] = { ...updated[idx], trend: e.target.value };
                              setGoldSilverTable(updated);
                            }}
                            className="px-2.5 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs font-bold"
                          >
                            <option value="stable">स्थिर ➔</option>
                            <option value="up">तेजी ▲</option>
                            <option value="down">गिरावट ▼</option>
                          </select>
                        </div>

                        {/* Daily Change */}
                        <div>
                          <label className="block text-[10px] font-bold text-slate-400 mb-0.5">बदलाव (Change)</label>
                          <input
                            type="text"
                            value={item.change || ''}
                            onChange={(e) => {
                              const updated = [...goldSilverTable];
                              updated[idx] = { ...updated[idx], change: e.target.value };
                              setGoldSilverTable(updated);
                            }}
                            placeholder="+350 / -100"
                            className="w-24 px-2 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs font-mono"
                          />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Bottom Save Button */}
                <div className="pt-3 border-t border-slate-800 flex justify-end">
                  <button
                    type="button"
                    onClick={handleSaveAllGoldSilverRates}
                    className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs sm:text-sm shadow-md shadow-amber-500/20 active:scale-95 transition-all flex items-center justify-center space-x-2 min-h-[44px]"
                  >
                    <Check className="w-4 h-4" />
                    <span>सोना-चांदी भाव सहेजें (Save Bullion Rates)</span>
                  </button>
                </div>
              </div>
            </div>
          )}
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
                      <div className="flex items-center space-x-2 text-[11px]">
                        <span className="text-amber-400 font-bold flex items-center space-x-1 bg-amber-950/40 px-2 py-0.5 rounded border border-amber-800/40 text-[10px]">
                          <Clock className="w-3 h-3 text-amber-400" />
                          <span>{formatTimeAgo(alert.publishedAt || alert.date)}</span>
                        </span>
                        <span className="text-slate-400">{alert.date}</span>
                      </div>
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
        </div>
      </div>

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
      {/* MODAL: ADD SCHOOL / COLLEGE */}
      {/* ============================================================== */}
      {showAddSchoolModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl p-5 max-h-[90vh] overflow-y-auto shadow-2xl relative text-xs">
            <button
              onClick={() => setShowAddSchoolModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-base font-black text-white mb-3 flex items-center space-x-2">
              <School className="w-5 h-5 text-blue-400" />
              <span>नया स्कूल/कॉलेज जोड़ें (Add School/College)</span>
            </h3>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                addSchoolCollege(newSchoolForm);
                setShowAddSchoolModal(false);
              }}
              className="space-y-3"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">संस्थान का नाम (English) *</label>
                  <input
                    type="text"
                    required
                    value={newSchoolForm.name}
                    onChange={(e) => setNewSchoolForm({ ...newSchoolForm, name: e.target.value })}
                    placeholder="e.g. R.D. College Sheikhpura"
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">हिंदी नाम</label>
                  <input
                    type="text"
                    value={newSchoolForm.hindiName}
                    onChange={(e) => setNewSchoolForm({ ...newSchoolForm, hindiName: e.target.value })}
                    placeholder="उदा. रामाधीन कॉलेज, शेखपुरा"
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">प्रकार (Type) *</label>
                  <select
                    value={newSchoolForm.type}
                    onChange={(e) => {
                      const val = e.target.value;
                      let cat = 'college';
                      if (val === 'CBSE') cat = 'cbse';
                      else if (val === 'Bihar Board') cat = 'bihar_board';
                      else if (val === 'Government') cat = 'govt';
                      else if (val === 'Private') cat = 'cbse';
                      setNewSchoolForm({ ...newSchoolForm, type: val, category: cat });
                    }}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  >
                    <option value="College">College (महाविद्यालय)</option>
                    <option value="Government">Government (सरकारी +2)</option>
                    <option value="CBSE">CBSE Board</option>
                    <option value="Bihar Board">Bihar Board (BSEB)</option>
                    <option value="Private">Private School</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-300 mb-1">नामांकन स्थिति *</label>
                  <select
                    value={newSchoolForm.admissionStatus}
                    onChange={(e) => setNewSchoolForm({ ...newSchoolForm, admissionStatus: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  >
                    <option value="open">🟢 एडमिशन चालू (Open)</option>
                    <option value="closed">🔴 प्रवेश बंद (Closed)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">संबद्धता (Affiliation/Board)</label>
                  <input
                    type="text"
                    value={newSchoolForm.affiliation}
                    onChange={(e) => setNewSchoolForm({ ...newSchoolForm, affiliation: e.target.value })}
                    placeholder="मुंगेर वि.वि. / CBSE नई दिल्ली"
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">स्थापना वर्ष (Established)</label>
                  <input
                    type="text"
                    value={newSchoolForm.established}
                    onChange={(e) => setNewSchoolForm({ ...newSchoolForm, established: e.target.value })}
                    placeholder="1969"
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-300 mb-1">कक्षाएं / उपलब्ध पाठ्यक्रम (Courses Offered) *</label>
                <input
                  type="text"
                  required
                  value={newSchoolForm.courses}
                  onChange={(e) => setNewSchoolForm({ ...newSchoolForm, courses: e.target.value })}
                  placeholder="उदा. इंटर (+2 कला, विज्ञान, वाणिज्य), BA, BSc, BCom, BCA"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">पूरा पता (Address) *</label>
                  <input
                    type="text"
                    required
                    value={newSchoolForm.address}
                    onChange={(e) => setNewSchoolForm({ ...newSchoolForm, address: e.target.value })}
                    placeholder="कॉलेज रोड, शेखपुरा"
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">इलाका (Area)</label>
                  <input
                    type="text"
                    value={newSchoolForm.area}
                    onChange={(e) => setNewSchoolForm({ ...newSchoolForm, area: e.target.value })}
                    placeholder="सदर शेखपुरा / बरबीघा"
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">ऑफिस फोन नंबर *</label>
                  <input
                    type="tel"
                    required
                    value={newSchoolForm.phone}
                    onChange={(e) => setNewSchoolForm({ ...newSchoolForm, phone: e.target.value })}
                    placeholder="9431822000"
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">WhatsApp नंबर</label>
                  <input
                    type="tel"
                    value={newSchoolForm.whatsapp}
                    onChange={(e) => setNewSchoolForm({ ...newSchoolForm, whatsapp: e.target.value })}
                    placeholder="9431822000"
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-300 mb-1">नामांकन संबंधी विशेष नोट (Admission Note)</label>
                <input
                  type="text"
                  value={newSchoolForm.admissionNote}
                  onChange={(e) => setNewSchoolForm({ ...newSchoolForm, admissionNote: e.target.value })}
                  placeholder="उदा. सत्र 2026-27 हेतु स्नातक एवं इंटरमीडिएट में नामांकन जारी"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-300 mb-1">Google Maps URL</label>
                <input
                  type="url"
                  value={newSchoolForm.mapUrl}
                  onChange={(e) => setNewSchoolForm({ ...newSchoolForm, mapUrl: e.target.value })}
                  placeholder="https://maps.google.com/?q=..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-300 mb-1">उपलब्ध सुविधाएं (कॉमा से अलग करें)</label>
                <input
                  type="text"
                  value={newSchoolForm.facilities}
                  onChange={(e) => setNewSchoolForm({ ...newSchoolForm, facilities: e.target.value })}
                  placeholder="स्मार्ट क्लास, कंप्यूटर लैब, खेल मैदान, पुस्तकालय"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-black text-xs sm:text-sm active:scale-95 transition-all mt-2 min-h-[44px]"
              >
                संस्थान सुरक्षित करें (Save School/College)
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* MODAL: EDIT SCHOOL / COLLEGE */}
      {/* ============================================================== */}
      {editingSchool && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl p-5 max-h-[90vh] overflow-y-auto shadow-2xl relative text-xs">
            <button
              onClick={() => setEditingSchool(null)}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-base font-black text-white mb-3 flex items-center space-x-2">
              <Edit3 className="w-5 h-5 text-amber-400" />
              <span>संस्थान विवरण संपादित करें: {editingSchool.name}</span>
            </h3>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                updateSchoolCollege(editingSchool.id, editingSchool);
                setEditingSchool(null);
              }}
              className="space-y-3"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">संस्थान का नाम (English) *</label>
                  <input
                    type="text"
                    required
                    value={editingSchool.name || ''}
                    onChange={(e) => setEditingSchool({ ...editingSchool, name: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">हिंदी नाम</label>
                  <input
                    type="text"
                    value={editingSchool.hindiName || ''}
                    onChange={(e) => setEditingSchool({ ...editingSchool, hindiName: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">प्रकार (Type)</label>
                  <select
                    value={editingSchool.type || 'College'}
                    onChange={(e) => setEditingSchool({ ...editingSchool, type: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  >
                    <option value="College">College (महाविद्यालय)</option>
                    <option value="Government">Government (सरकारी +2)</option>
                    <option value="CBSE">CBSE Board</option>
                    <option value="Bihar Board">Bihar Board (BSEB)</option>
                    <option value="Private">Private School</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-300 mb-1">नामांकन स्थिति</label>
                  <select
                    value={editingSchool.admissionStatus || 'open'}
                    onChange={(e) => setEditingSchool({ ...editingSchool, admissionStatus: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  >
                    <option value="open">🟢 एडमिशन चालू (Open)</option>
                    <option value="closed">🔴 प्रवेश बंद (Closed)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">संबद्धता (Affiliation)</label>
                  <input
                    type="text"
                    value={editingSchool.affiliation || ''}
                    onChange={(e) => setEditingSchool({ ...editingSchool, affiliation: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">स्थापना वर्ष</label>
                  <input
                    type="text"
                    value={editingSchool.established || ''}
                    onChange={(e) => setEditingSchool({ ...editingSchool, established: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-300 mb-1">कक्षाएं / उपलब्ध पाठ्यक्रम *</label>
                <input
                  type="text"
                  required
                  value={editingSchool.courses || ''}
                  onChange={(e) => setEditingSchool({ ...editingSchool, courses: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">पता *</label>
                  <input
                    type="text"
                    required
                    value={editingSchool.address || ''}
                    onChange={(e) => setEditingSchool({ ...editingSchool, address: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">इलाका</label>
                  <input
                    type="text"
                    value={editingSchool.area || ''}
                    onChange={(e) => setEditingSchool({ ...editingSchool, area: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">फोन नंबर *</label>
                  <input
                    type="tel"
                    required
                    value={editingSchool.phone || ''}
                    onChange={(e) => setEditingSchool({ ...editingSchool, phone: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">WhatsApp</label>
                  <input
                    type="tel"
                    value={editingSchool.whatsapp || ''}
                    onChange={(e) => setEditingSchool({ ...editingSchool, whatsapp: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-300 mb-1">नामांकन संबंधी विशेष नोट</label>
                <input
                  type="text"
                  value={editingSchool.admissionNote || ''}
                  onChange={(e) => setEditingSchool({ ...editingSchool, admissionNote: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-300 mb-1">Google Maps URL</label>
                <input
                  type="url"
                  value={editingSchool.mapUrl || ''}
                  onChange={(e) => setEditingSchool({ ...editingSchool, mapUrl: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs sm:text-sm active:scale-95 transition-all mt-2 min-h-[44px]"
              >
                परिवर्तन सहेजें (Update School)
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* MODAL: ADD VEHICLE / DRIVER */}
      {/* ============================================================== */}
      {showAddVehicleModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl p-5 max-h-[90vh] overflow-y-auto shadow-2xl relative text-xs">
            <button
              onClick={() => setShowAddVehicleModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-base font-black text-white mb-3 flex items-center space-x-2">
              <Car className="w-5 h-5 text-emerald-400" />
              <span>नया वाहन एवं ड्राइवर जोड़ें (Add Vehicle & Driver)</span>
            </h3>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                addVehicle(newVehicleForm);
                setShowAddVehicleModal(false);
              }}
              className="space-y-3"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">ड्राइवर का नाम *</label>
                  <input
                    type="text"
                    required
                    value={newVehicleForm.driverName}
                    onChange={(e) => setNewVehicleForm({ ...newVehicleForm, driverName: e.target.value })}
                    placeholder="उदा. संजय पासवान / अमित शर्मा"
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">मोबाइल नंबर (WhatsApp/Call) *</label>
                  <input
                    type="tel"
                    required
                    value={newVehicleForm.driverPhone}
                    onChange={(e) => setNewVehicleForm({ ...newVehicleForm, driverPhone: e.target.value })}
                    placeholder="9431822000"
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">गाड़ी की श्रेणी (Category) *</label>
                  <select
                    value={newVehicleForm.type}
                    onChange={(e) => {
                      const t = e.target.value;
                      let defaultSeats = '4';
                      let defaultAc = false;
                      if (t === 'erickshaw') { defaultSeats = '4'; defaultAc = false; }
                      else if (t === 'auto') { defaultSeats = '6'; defaultAc = false; }
                      else if (t === 'car5') { defaultSeats = '4'; defaultAc = true; }
                      else if (t === 'car7') { defaultSeats = '6-7'; defaultAc = true; }
                      setNewVehicleForm({ ...newVehicleForm, type: t, seats: defaultSeats, ac: defaultAc });
                    }}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  >
                    <option value="erickshaw">🛺 ई-रिक्शा (टोटो - 4 सीटर)</option>
                    <option value="auto">🛺 ऑटो रिक्शा (6 सीटर)</option>
                    <option value="car5">🚗 5-सीटर कार (Dzire / Tiago)</option>
                    <option value="car7">🚙 7-सीटर SUV (Scorpio / Bolero)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-300 mb-1">नंबर प्लेट (Plate No.) *</label>
                  <input
                    type="text"
                    required
                    value={newVehicleForm.plateNumber}
                    onChange={(e) => setNewVehicleForm({ ...newVehicleForm, plateNumber: e.target.value })}
                    placeholder="BR-52-ER-1420"
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">वाहन मॉडल (Model Name) *</label>
                  <input
                    type="text"
                    required
                    value={newVehicleForm.model}
                    onChange={(e) => setNewVehicleForm({ ...newVehicleForm, model: e.target.value })}
                    placeholder="उदा. Mayuri Pro / Swift Dzire / Scorpio"
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-300 mb-1">सीट क्षमता (Seats)</label>
                  <input
                    type="text"
                    value={newVehicleForm.seats}
                    onChange={(e) => setNewVehicleForm({ ...newVehicleForm, seats: e.target.value })}
                    placeholder="4 सीटर / 6+1"
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">स्टैंड / मुख्य ठहराव *</label>
                  <input
                    type="text"
                    required
                    value={newVehicleForm.stand}
                    onChange={(e) => setNewVehicleForm({ ...newVehicleForm, stand: e.target.value })}
                    placeholder="उदा. कटरा चौक / स्टेशन रोड"
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-300 mb-1">ऑपरेटिंग रूट *</label>
                  <input
                    type="text"
                    required
                    value={newVehicleForm.route}
                    onChange={(e) => setNewVehicleForm({ ...newVehicleForm, route: e.target.value })}
                    placeholder="शेखपुरा ➔ बरबीघा ➔ सरारी"
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-300 mb-1">किराया विवरण (Fare Guide)</label>
                <input
                  type="text"
                  value={newVehicleForm.fare}
                  onChange={(e) => setNewVehicleForm({ ...newVehicleForm, fare: e.target.value })}
                  placeholder="₹10-20 लोकल शेयरिंग / ₹12/किमी आउटस्टेशन"
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                />
              </div>

              {/* Toggles */}
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-300">❄️ AC युक्त वाहन:</span>
                  <input
                    type="checkbox"
                    checked={newVehicleForm.ac}
                    onChange={(e) => setNewVehicleForm({ ...newVehicleForm, ac: e.target.checked })}
                    className="w-4 h-4 rounded text-emerald-500 focus:ring-emerald-400"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-300">🟢 ड्यूटी पर उपलब्ध (Available Now):</span>
                  <input
                    type="checkbox"
                    checked={newVehicleForm.available}
                    onChange={(e) => setNewVehicleForm({ ...newVehicleForm, available: e.target.checked })}
                    className="w-4 h-4 rounded text-emerald-500 focus:ring-emerald-400"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-300">🛡️ सत्यापित ड्राइवर (Verified Badge):</span>
                  <input
                    type="checkbox"
                    checked={newVehicleForm.verified}
                    onChange={(e) => setNewVehicleForm({ ...newVehicleForm, verified: e.target.checked })}
                    className="w-4 h-4 rounded text-emerald-500 focus:ring-emerald-400"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs sm:text-sm shadow-lg shadow-emerald-600/30 active:scale-95 transition-all mt-2 min-h-[44px]"
              >
                वाहन एवं ड्राइवर जोड़ें (Save Driver)
              </button>
            </form>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* MODAL: EDIT VEHICLE / DRIVER */}
      {/* ============================================================== */}
      {editingVehicle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-sm">
          <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl p-5 max-h-[90vh] overflow-y-auto shadow-2xl relative text-xs">
            <button
              onClick={() => setEditingVehicle(null)}
              className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <h3 className="text-base font-black text-white mb-3 flex items-center space-x-2">
              <Edit3 className="w-5 h-5 text-amber-400" />
              <span>वाहन विवरण संपादित करें: {editingVehicle.driverName}</span>
            </h3>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                updateVehicle(editingVehicle.id, editingVehicle);
                setEditingVehicle(null);
              }}
              className="space-y-3"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">ड्राइवर का नाम *</label>
                  <input
                    type="text"
                    required
                    value={editingVehicle.driverName || ''}
                    onChange={(e) => setEditingVehicle({ ...editingVehicle, driverName: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-300 mb-1">मोबाइल नंबर *</label>
                  <input
                    type="tel"
                    required
                    value={editingVehicle.driverPhone || ''}
                    onChange={(e) => setEditingVehicle({ ...editingVehicle, driverPhone: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">श्रेणी (Category)</label>
                  <select
                    value={editingVehicle.type || 'erickshaw'}
                    onChange={(e) => setEditingVehicle({ ...editingVehicle, type: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  >
                    <option value="erickshaw">🛺 ई-रिक्शा (टोटो)</option>
                    <option value="auto">🛺 ऑटो रिक्शा</option>
                    <option value="car5">🚗 5-सीटर कार</option>
                    <option value="car7">🚙 7-सीटर SUV</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-300 mb-1">नंबर प्लेट (Plate No.)</label>
                  <input
                    type="text"
                    value={editingVehicle.plateNumber || ''}
                    onChange={(e) => setEditingVehicle({ ...editingVehicle, plateNumber: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs font-mono"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">मॉडल (Model Name)</label>
                  <input
                    type="text"
                    value={editingVehicle.model || ''}
                    onChange={(e) => setEditingVehicle({ ...editingVehicle, model: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-300 mb-1">सीट क्षमता (Seats)</label>
                  <input
                    type="text"
                    value={editingVehicle.seats || ''}
                    onChange={(e) => setEditingVehicle({ ...editingVehicle, seats: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">स्टैंड / मुख्य ठहराव</label>
                  <input
                    type="text"
                    value={editingVehicle.stand || ''}
                    onChange={(e) => setEditingVehicle({ ...editingVehicle, stand: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-300 mb-1">ऑपरेटिंग रूट</label>
                  <input
                    type="text"
                    value={editingVehicle.route || ''}
                    onChange={(e) => setEditingVehicle({ ...editingVehicle, route: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-300 mb-1">किराया विवरण (Fare Guide)</label>
                <input
                  type="text"
                  value={editingVehicle.fare || ''}
                  onChange={(e) => setEditingVehicle({ ...editingVehicle, fare: e.target.value })}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs"
                />
              </div>

              {/* Toggles */}
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-300">❄️ AC युक्त वाहन:</span>
                  <input
                    type="checkbox"
                    checked={editingVehicle.ac || false}
                    onChange={(e) => setEditingVehicle({ ...editingVehicle, ac: e.target.checked })}
                    className="w-4 h-4 rounded text-emerald-500 focus:ring-emerald-400"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-300">🟢 ड्यूटी पर उपलब्ध:</span>
                  <input
                    type="checkbox"
                    checked={editingVehicle.available !== false}
                    onChange={(e) => setEditingVehicle({ ...editingVehicle, available: e.target.checked })}
                    className="w-4 h-4 rounded text-emerald-500 focus:ring-emerald-400"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <span className="font-bold text-slate-300">🛡️ सत्यापित ड्राइवर (Verified):</span>
                  <input
                    type="checkbox"
                    checked={editingVehicle.verified || false}
                    onChange={(e) => setEditingVehicle({ ...editingVehicle, verified: e.target.checked })}
                    className="w-4 h-4 rounded text-emerald-500 focus:ring-emerald-400"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs sm:text-sm active:scale-95 transition-all mt-2 min-h-[44px]"
              >
                परिवर्तन सहेजें (Update Vehicle)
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

              <div className="p-3 rounded-2xl bg-slate-950 border border-slate-800 space-y-2.5">
                <div className="flex items-center space-x-1.5 text-xs font-bold text-sky-400">
                  <FacebookIcon className="w-3.5 h-3.5 text-[#1877F2]" />
                  <span>Facebook पेज & सत्यापित स्रोत सेटिंग्स</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                      स्रोत / Facebook पेज का नाम *
                    </label>
                    <input
                      type="text"
                      required
                      value={newNews.sourceName}
                      onChange={(e) => setNewNews({ ...newNews, sourceName: e.target.value })}
                      placeholder="उदा. District Administration Sheikhpura (Official Page)"
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs placeholder-slate-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-300 mb-1">
                      मूल फेसबुक पोस्ट / पेज URL
                    </label>
                    <input
                      type="url"
                      value={newNews.sourceUrl}
                      onChange={(e) => setNewNews({ ...newNews, sourceUrl: e.target.value })}
                      placeholder="https://www.facebook.com/..."
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-700 text-white text-xs placeholder-slate-500"
                    />
                  </div>
                </div>

                <label className="flex items-center space-x-2 text-xs text-slate-300 cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={newNews.isTrustedSource}
                    onChange={(e) => setNewNews({ ...newNews, isTrustedSource: e.target.checked })}
                    className="w-4 h-4 rounded text-sky-600 focus:ring-0 bg-slate-900 border-slate-700"
                  />
                  <span className="font-bold flex items-center space-x-1 text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>सत्यापित / आधिकारिक स्रोत (Verified Trusted Source)</span>
                  </span>
                </label>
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

      {/* ============================================================== */}
      {/* MODAL: SEAT MANAGER (BLOCK / UNBLOCK SEATS FOR COUNTER BOOKINGS) */}
      {/* ============================================================== */}
      {managingSeatsBus && (() => {
        const currentBus = buses.find(b => b.id === managingSeatsBus.id) || managingSeatsBus;
        const totalSeats = currentBus.totalSeats || 36;
        const bookedList = currentBus.bookedSeats || [];

        return (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/80 backdrop-blur-sm">
            <div className="w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl p-5 max-h-[90vh] overflow-y-auto shadow-2xl relative">
              <button
                onClick={() => setManagingSeatsBus(null)}
                className="absolute top-4 right-4 p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center space-x-2.5 mb-1">
                <span className="p-2 rounded-xl bg-amber-500/20 text-amber-400">
                  <CheckSquare className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="text-base font-black text-white">
                    बस सीट नियंत्रण: {currentBus.name}
                  </h3>
                  <p className="text-xs text-slate-400">
                    {currentBus.busNumber} • {currentBus.from} ➔ {currentBus.to} ({currentBus.departureTime})
                  </p>
                </div>
              </div>

              {/* Instructions */}
              <div className="p-3 my-3 rounded-2xl bg-slate-950 border border-slate-800 text-xs text-slate-300 space-y-1">
                <p className="font-bold text-amber-300">💡 निर्देश (Seat Block Guide):</p>
                <p>
                  किसी भी सीट पर टैप करके उसे <strong>ऑफ़लाइन / काउंटर बुकिंग हेतु ब्लॉक</strong> करें। ब्लॉक की गई सीट ऑनलाइन यात्रियों को बुक करने हेतु नहीं दिखेगी।
                </p>
                <div className="flex items-center space-x-4 pt-1 text-[11px]">
                  <span className="flex items-center space-x-1.5">
                    <span className="w-3.5 h-3.5 rounded bg-slate-900 border border-slate-700 inline-block"></span>
                    <span className="text-emerald-400 font-bold">उपलब्ध (Available)</span>
                  </span>
                  <span className="flex items-center space-x-1.5">
                    <span className="w-3.5 h-3.5 rounded bg-amber-500 text-slate-950 inline-block"></span>
                    <span className="text-amber-300 font-bold">ब्लॉक / बुक (Blocked)</span>
                  </span>
                </div>
              </div>

              {/* Seat Matrix Grid */}
              <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 p-3 bg-slate-950 rounded-2xl border border-slate-800 my-3">
                {Array.from({ length: totalSeats }, (_, i) => i + 1).map((seatNum) => {
                  const isBlocked = bookedList.includes(seatNum);
                  return (
                    <button
                      key={seatNum}
                      type="button"
                      onClick={() => toggleSeatBlock(currentBus.id, seatNum)}
                      className={`p-3 rounded-xl font-bold text-xs flex flex-col items-center justify-center transition-all min-h-[44px] active:scale-90 ${
                        isBlocked
                          ? 'bg-amber-500 text-slate-950 font-black shadow-md shadow-amber-500/20'
                          : 'bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-700'
                      }`}
                      title={isBlocked ? `सीट ${seatNum} अनब्लॉक करें` : `सीट ${seatNum} ब्लॉक करें`}
                    >
                      <span className="text-sm">{seatNum}</span>
                      <span className="text-[9px] uppercase tracking-tighter">
                        {isBlocked ? 'Blocked' : 'Free'}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Summary & Actions */}
              <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-xs">
                <span className="text-slate-400">
                  कुल बुक/ब्लॉक: <strong className="text-amber-400 font-mono">{bookedList.length}</strong> / {totalSeats}
                </span>

                <div className="flex space-x-2">
                  <button
                    type="button"
                    onClick={() => {
                      if (confirm(`क्या आप ${currentBus.name} की सभी सीटें खाली करना चाहते हैं?`)) {
                        resetBusSeats(currentBus.id);
                      }
                    }}
                    className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/30 text-xs font-bold active:scale-95 min-h-[38px]"
                  >
                    सभी सीटें खाली करें
                  </button>
                  <button
                    type="button"
                    onClick={() => setManagingSeatsBus(null)}
                    className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-black text-xs active:scale-95 min-h-[38px]"
                  >
                    पूर्ण (Done)
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* ============================================================== */}
      {/* MODAL: CONFIRM RESET ALL BUS SEATS */}
      {/* ============================================================== */}
      {showResetSeatsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/85 backdrop-blur-sm">
          <div className="w-full max-w-md bg-slate-900 border border-rose-500/40 rounded-3xl p-6 shadow-2xl space-y-4 text-center">
            <div className="w-14 h-14 rounded-2xl bg-rose-500/20 text-rose-400 border border-rose-500/30 mx-auto flex items-center justify-center">
              <RotateCcw className="w-7 h-7" />
            </div>

            <div>
              <h3 className="text-lg font-black text-white">
                कल के लिए सभी बस सीटें रीसेट करें?
              </h3>
              <p className="text-xs text-slate-300 mt-2 leading-relaxed">
                यह कार्रवाई सभी <strong>{buses.length} बसों की बुक की गई सीटों को 0 कर देगी</strong> ताकि अगले दिन के यात्री नई सीटें बुक कर सकें। मौजूदा बुकिंग इतिहास सुरक्षित रहेगा।
              </p>
            </div>

            <div className="flex items-center space-x-3 pt-2">
              <button
                type="button"
                onClick={() => setShowResetSeatsModal(false)}
                className="flex-1 py-3 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs active:scale-95 min-h-[44px]"
              >
                रद्द करें (Cancel)
              </button>
              <button
                type="button"
                onClick={() => {
                  resetAllBusSeats();
                  setShowResetSeatsModal(false);
                  alert("सफलतापूर्वक सभी बसों की सीटें कल के लिए खाली कर दी गईं!");
                }}
                className="flex-1 py-3 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-black text-xs shadow-lg shadow-rose-600/30 active:scale-95 min-h-[44px]"
              >
                हाँ, सीटें रीसेट करें
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
