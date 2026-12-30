export const initialCityAlert = {
  id: "alert-01",
  active: true,
  priority: "high", // high, warning, info
  title: "बिजली आपूर्ति सूचना (Power Cut Notice)",
  message: "33KV शेखपुरा ग्रिड में लाइन मरम्मत कार्य के कारण आज दोपहर 2:00 बजे से शाम 5:00 बजे तक कटरा, चांदनी चौक, गिरिहिंडा एवं बाईपास फीडर में बिजली बंद रहेगी।",
  issuedAt: "2026-12-28 09:00 AM",
  issuedBy: "सहायक अभियंता, विद्युत आपूर्ति प्रशाखा, शेखपुरा (SBPDCL)"
};

export const initialEmergencyContacts = [
  { id: "em-1", name: "Bihar Emergency (पुलिस / एम्बुलेंस)", number: "112", category: "police", isTollFree: true, note: "24x7 All-in-one Emergency Helpline" },
  { id: "em-2", name: "Sadar Hospital Ambulance (एम्बुलेंस)", number: "102", category: "ambulance", isTollFree: true, note: "सरकारी एम्बुलेंस सेवा (सदर अस्पताल)" },
  { id: "em-3", name: "Fire Brigade Sheikhpura (अग्निशमन दल)", number: "101", category: "fire", isTollFree: true, note: "आग बुझाने हेतु तुरंत संपर्क करें" },
  { id: "em-4", name: "Electricity Complaint (विद्युत शिकायत)", number: "1912", category: "electricity", isTollFree: true, note: "बिजली गुल या तार टूटने पर 1912 डायल करें" },
  { id: "em-5", name: "Sadar Police Station Sheikhpura", number: "9431822550", category: "police", isTollFree: false, note: "थाना प्रभारी सदर, शेखपुरा" },
  { id: "em-6", name: "Barbigha Police Station (बरबीघा थाना)", number: "9431822551", category: "police", isTollFree: false, note: "थाना प्रभारी, बरबीघा" },
  { id: "em-7", name: "Sadar Hospital Emergency Ward", number: "06341223108", category: "hospital", isTollFree: false, note: "आपातकालीन चिकित्सा कक्ष, सदर अस्पताल" },
  { id: "em-8", name: "Electricity JE Sheikhpura Town", number: "9264455888", category: "electricity", isTollFree: false, note: "कनीय अभियंता (विद्युत टाउन), शेखपुरा" },
  { id: "em-9", name: "District Control Room (जिला नियंत्रण कक्ष)", number: "06341223333", category: "admin", isTollFree: false, note: "डीएम कार्यालय नियंत्रण कक्ष" },
  { id: "em-10", name: "Women Helpline (महिला सहायता)", number: "181", category: "help", isTollFree: true, note: "महिला एवं बाल सुरक्षा" }
];

export const initialBuses = [
  {
    id: "bus-01",
    name: "Baba Travels (Royal Pushback)",
    busNumber: "BR-52-P-1122",
    from: "Sheikhpura",
    to: "Patna (ISBT Bairiya / Patliputra Bus Terminal)",
    departureTime: "06:00 AM",
    arrivalTime: "09:30 AM",
    duration: "3h 30m",
    busType: "AC Seater 2x2",
    price: 220,
    totalSeats: 36,
    bookedSeats: [3, 4, 11, 12, 19, 20],
    operatorName: "Baba Transport Co.",
    operatorPhone: "9430123456",
    boardingPoints: ["Sheikhpura Bus Stand (06:00 AM)", "Barbigha Bypass Mor (06:25 AM)", "Sarmera (06:45 AM)"],
    droppingPoints: ["Fatuha Mor", "Zero Mile Patna", "Patna (ISBT Bairiya / Patliputra Bus Terminal)"],
    amenities: ["AC", "Charging Port", "Pushback Seats", "Water Bottle"],
    isLastBus: false
  },
  {
    id: "bus-02",
    name: "Maa Jagdamba Express",
    busNumber: "BR-21-A-4590",
    from: "Sheikhpura",
    to: "Bihar Sharif",
    departureTime: "07:15 AM",
    arrivalTime: "08:30 AM",
    duration: "1h 15m",
    busType: "Non-AC Deluxe 2x2",
    price: 80,
    totalSeats: 40,
    bookedSeats: [1, 2, 9, 10],
    operatorName: "Jagdamba Bus Service",
    operatorPhone: "9835678901",
    boardingPoints: ["Sheikhpura Main Bus Stand (07:15 AM)", "Barbigha Chowk (07:40 AM)"],
    droppingPoints: ["Asthawan", "Ranchi Road Bihar Sharif", "Khandakpar Bus Stand"],
    amenities: ["Clean Seats", "Luggage Space"],
    isLastBus: true
  },
  {
    id: "bus-03",
    name: "Magadh Queen Superfast",
    busNumber: "BR-27-B-7788",
    from: "Sheikhpura",
    to: "Nawada",
    departureTime: "08:30 AM",
    arrivalTime: "10:00 AM",
    duration: "1h 30m",
    busType: "Non-AC Express",
    price: 90,
    totalSeats: 36,
    bookedSeats: [5, 6, 15],
    operatorName: "Magadh Transport",
    operatorPhone: "9122345678",
    boardingPoints: ["Sheikhpura Bus Stand (08:30 AM)", "Girihinda Chowk (08:40 AM)"],
    droppingPoints: ["Warsaliganj", "Nawada Sadar Bus Stand"],
    amenities: ["Music System", "Fast Passenger"],
    isLastBus: true
  },
  {
    id: "bus-04",
    name: "Rajdhani Connect (Air Conditioned)",
    busNumber: "BR-01-PK-9009",
    from: "Sheikhpura",
    to: "Patna (ISBT Bairiya / Patliputra Bus Terminal)",
    departureTime: "11:00 AM",
    arrivalTime: "02:40 PM",
    duration: "3h 40m",
    busType: "AC Seater 2x2",
    price: 240,
    totalSeats: 36,
    bookedSeats: [7, 8, 13, 14, 21, 22],
    operatorName: "Rajdhani Express Travels",
    operatorPhone: "9934123890",
    boardingPoints: ["Sheikhpura Bus Stand (11:00 AM)", "Barbigha Bypass (11:25 AM)"],
    droppingPoints: ["Fatuha", "Kumhrar Patna", "Patna (ISBT Bairiya / Patliputra Bus Terminal)", "Gandhi Maidan"],
    amenities: ["AC", "Mobile Charger", "Pushback Seats"],
    isLastBus: false
  },
  {
    id: "bus-05",
    name: "Kisan Rath Express",
    busNumber: "BR-52-T-3321",
    from: "Sheikhpura",
    to: "Jamui",
    departureTime: "01:30 PM",
    arrivalTime: "03:45 PM",
    duration: "2h 15m",
    busType: "Non-AC Seater",
    price: 130,
    totalSeats: 38,
    bookedSeats: [2, 18],
    operatorName: "Kisan Roadways",
    operatorPhone: "9709812345",
    boardingPoints: ["Sheikhpura Bus Stand (01:30 PM)"],
    droppingPoints: ["Sikandra Mor", "Jamui Station Mor", "Jamui Bus Stand"],
    amenities: ["Budget Friendly", "Spacious"],
    isLastBus: true
  },
  {
    id: "bus-06",
    name: "Gaya Deluxe Star",
    busNumber: "BR-02-G-6712",
    from: "Sheikhpura",
    to: "Gaya (Railway Station / Bodhgaya Mor)",
    departureTime: "02:15 PM",
    arrivalTime: "05:45 PM",
    duration: "3h 30m",
    busType: "AC Deluxe 2x2",
    price: 210,
    totalSeats: 40,
    bookedSeats: [1, 2, 3, 4, 11, 12],
    operatorName: "Gaya City Lines",
    operatorPhone: "9631245678",
    boardingPoints: ["Sheikhpura Bus Stand (02:15 PM)", "Katra Chowk (02:25 PM)"],
    droppingPoints: ["Warsaliganj", "Nawada Bypass", "Hisua", "Gaya Bus Stand"],
    amenities: ["AC", "Reading Lights", "Suspension Ride"],
    isLastBus: true
  },
  {
    id: "bus-07",
    name: "Lakhisarai / Kiul Shuttle",
    busNumber: "BR-53-M-1100",
    from: "Sheikhpura",
    to: "Lakhisarai (Kiul Jn)",
    departureTime: "04:30 PM",
    arrivalTime: "05:45 PM",
    duration: "1h 15m",
    busType: "Non-AC Seater",
    price: 75,
    totalSeats: 42,
    bookedSeats: [7, 8],
    operatorName: "Kiul Valley Transport",
    operatorPhone: "9470123987",
    boardingPoints: ["Sheikhpura Bus Stand (04:30 PM)"],
    droppingPoints: ["Sirari Mor", "Lakhisarai Bus Stand", "Kiul Railway Station"],
    amenities: ["Frequent Connection"],
    isLastBus: true
  },
  {
    id: "bus-08",
    name: "Patna Night Sleeper Express",
    busNumber: "BR-52-NS-8844",
    from: "Sheikhpura",
    to: "Patna (ISBT Bairiya / Patliputra Bus Terminal)",
    departureTime: "08:45 PM",
    arrivalTime: "11:55 PM",
    duration: "3h 10m",
    busType: "AC Sleeper / Seater",
    price: 280,
    totalSeats: 30,
    bookedSeats: [1, 2, 5, 6],
    operatorName: "Patliputra Night Coach",
    operatorPhone: "9835112233",
    boardingPoints: ["Sheikhpura Main Bus Stand (08:45 PM)", "Barbigha Bypass (09:10 PM)"],
    droppingPoints: ["Patna (ISBT Bairiya / Patliputra Bus Terminal)", "Zero Mile Patna", "Kankarbagh", "Patna Jn Terminal"],
    amenities: ["AC Sleeper", "Blanket", "USB Charging", "Emergency SOS"],
    isLastBus: true
  }
];

export const initialTrains = [
  {
    id: "trn-1",
    trainNumber: "13024",
    trainName: "Gaya - Howrah Express (via SHK)",
    hindiName: "गया - हावड़ा एक्सप्रेस",
    fromStation: "Sheikhpura Jn (SHK)",
    toStation: "Howrah Jn (HWH)",
    depTime: "01:20 PM",
    arrTime: "03:50 AM (Next Day)",
    platform: "Platform 1",
    daysOfRun: "Daily (प्रतिदिन)",
    classes: "SL, 3A, 2A, 2S",
    status: "running",
    cancelledRoute: "",
    cancellationReason: "",
    cancellationDate: "",
    routeStops: ["Sheikhpura", "Kiul Jn", "Bhagalpur", "Sahibganj", "Barharwa", "Rampurhat", "Barddhaman", "Howrah"]
  },
  {
    id: "trn-2",
    trainNumber: "13023",
    trainName: "Howrah - Gaya Express (via SHK)",
    hindiName: "हावड़ा - गया एक्सप्रेस",
    fromStation: "Sheikhpura Jn (SHK)",
    toStation: "Gaya Jn (GAYA)",
    depTime: "04:45 AM",
    arrTime: "07:10 AM",
    platform: "Platform 2",
    daysOfRun: "Daily (प्रतिदिन)",
    classes: "SL, 3A, 2A, 2S",
    status: "running",
    cancelledRoute: "",
    cancellationReason: "",
    cancellationDate: "",
    routeStops: ["Sheikhpura", "Warsaliganj", "Nawada", "Tilaiya", "Gaya Jn"]
  },
  {
    id: "trn-3",
    trainNumber: "03615",
    trainName: "Kiul - Gaya Passenger Special (MEMU)",
    hindiName: "किऊल - गया मेमू पैसेंजर स्पेशल",
    fromStation: "Sheikhpura Jn (SHK)",
    toStation: "Gaya Jn (GAYA)",
    depTime: "09:24 AM",
    arrTime: "12:15 PM",
    platform: "Platform 2",
    daysOfRun: "Daily (रोजाना)",
    classes: "General Unreserved",
    status: "running",
    cancelledRoute: "",
    cancellationReason: "",
    cancellationDate: "",
    routeStops: ["Sheikhpura", "Kashichak", "Warsaliganj", "Nawada", "Tilaiya", "Wazirganj", "Gaya Jn"]
  },
  {
    id: "trn-4",
    trainNumber: "03616",
    trainName: "Gaya - Kiul Passenger Special (MEMU)",
    hindiName: "गया - किऊल मेमू पैसेंजर स्पेशल",
    fromStation: "Sheikhpura Jn (SHK)",
    toStation: "Kiul Jn (KIUL)",
    depTime: "04:20 PM",
    arrTime: "05:25 PM",
    platform: "Platform 1",
    daysOfRun: "Daily (रोजाना)",
    classes: "General Unreserved",
    status: "running",
    cancelledRoute: "",
    cancellationReason: "",
    cancellationDate: "",
    routeStops: ["Sheikhpura", "Sirari", "Kiul Jn"]
  },
  {
    id: "trn-5",
    trainNumber: "03629",
    trainName: "Kiul - Gaya Local MEMU Special",
    hindiName: "किऊल - गया लोकल मेमू स्पेशल",
    fromStation: "Sheikhpura Jn (SHK)",
    toStation: "Gaya Jn (via Nawada)",
    depTime: "06:45 AM",
    arrTime: "09:30 AM",
    platform: "Platform 2",
    daysOfRun: "Mon, Tue, Wed, Thu, Fri, Sat",
    classes: "General Unreserved",
    status: "running",
    cancelledRoute: "",
    cancellationReason: "",
    cancellationDate: "",
    routeStops: ["Sheikhpura", "Kashichak", "Warsaliganj", "Nawada", "Gaya Jn"]
  },
  {
    id: "trn-6",
    trainNumber: "03630",
    trainName: "Gaya - Kiul Local MEMU Special",
    hindiName: "गया - किऊल लोकल मेमू स्पेशल",
    fromStation: "Sheikhpura Jn (SHK)",
    toStation: "Kiul Jn (KIUL)",
    depTime: "08:35 PM",
    arrTime: "09:40 PM",
    platform: "Platform 1",
    daysOfRun: "Mon, Tue, Wed, Thu, Fri, Sat",
    classes: "General Unreserved",
    status: "running",
    cancelledRoute: "",
    cancellationReason: "",
    cancellationDate: "",
    routeStops: ["Sheikhpura", "Sirari", "Kiul Jn"]
  },
  {
    id: "trn-7",
    trainNumber: "03713",
    trainName: "Jasidih - Gaya MEMU Passenger",
    hindiName: "जसीडीह - गया मेमू पैसेंजर",
    fromStation: "Sheikhpura Jn (SHK)",
    toStation: "Gaya Jn (GAYA)",
    depTime: "02:15 PM",
    arrTime: "05:00 PM",
    platform: "Platform 2",
    daysOfRun: "Daily (प्रतिदिन)",
    classes: "General Unreserved",
    status: "cancelled",
    cancelledRoute: "किऊल - शेखपुरा - गया रेलखंड पर रद्द (Cancelled on Kiul–Sheikhpura–Gaya section)",
    cancellationReason: "ट्रैक दोहरीकरण एवं नॉन-इंटरलॉकिंग कार्य (Track Doubling & Safety Work)",
    cancellationDate: "आज (Today)",
    routeStops: ["Sheikhpura", "Kashichak", "Warsaliganj", "Nawada", "Gaya Jn"]
  },
  {
    id: "trn-8",
    trainNumber: "03714",
    trainName: "Gaya - Jasidih MEMU Passenger",
    hindiName: "गया - जसीडीह मेमू पैसेंजर",
    fromStation: "Sheikhpura Jn (SHK)",
    toStation: "Jasidih Jn (via Kiul)",
    depTime: "11:30 AM",
    arrTime: "03:45 PM",
    platform: "Platform 1",
    daysOfRun: "Daily (प्रतिदिन)",
    classes: "General Unreserved",
    status: "running",
    cancelledRoute: "",
    cancellationReason: "",
    cancellationDate: "",
    routeStops: ["Sheikhpura", "Sirari", "Kiul Jn", "Jhajha", "Jasidih Jn"]
  },
  {
    id: "trn-9",
    trainNumber: "03385",
    trainName: "Jhajha - Gaya MEMU Special",
    hindiName: "झाझा - गया मेमू स्पेशल",
    fromStation: "Sheikhpura Jn (SHK)",
    toStation: "Gaya Jn (GAYA)",
    depTime: "07:15 PM",
    arrTime: "10:00 PM",
    platform: "Platform 2",
    daysOfRun: "Daily",
    classes: "General Unreserved",
    status: "running",
    cancelledRoute: "",
    cancellationReason: "",
    cancellationDate: "",
    routeStops: ["Sheikhpura", "Warsaliganj", "Nawada", "Tilaiya", "Gaya Jn"]
  },
  {
    id: "trn-10",
    trainNumber: "03386",
    trainName: "Gaya - Jhajha MEMU Special",
    hindiName: "गया - झाझा मेमू स्पेशल",
    fromStation: "Sheikhpura Jn (SHK)",
    toStation: "Jhajha (via Kiul)",
    depTime: "06:10 AM",
    arrTime: "08:50 AM",
    platform: "Platform 1",
    daysOfRun: "Daily",
    classes: "General Unreserved",
    status: "running",
    cancelledRoute: "",
    cancellationReason: "",
    cancellationDate: "",
    routeStops: ["Sheikhpura", "Sirari", "Kiul Jn", "Jhajha"]
  }
];

export const initialDirectory = [
  // Doctors & Clinics
  {
    id: "dir-1",
    category: "doctors",
    name: "Dr. A. K. Sharma (MD, Medicine)",
    specialty: "General Physician & Chest Specialist (छाती एवं सामान्य रोग विशेषज्ञ)",
    address: "Near Sadar Hospital Gate, Station Road, Sheikhpura",
    timing: "10:00 AM - 02:00 PM & 05:00 PM - 08:00 PM",
    phone: "9431801234",
    whatsapp: "9431801234",
    fee: "₹300",
    rating: 4.8,
    verified: true,
    featured: true
  },
  {
    id: "dir-2",
    category: "doctors",
    name: "Dr. Priya Ranjan (MS, Ortho)",
    specialty: "Bone & Joint Specialist / हड्डी एवं जोड़ रोग विशेषज्ञ",
    address: "Katra Chowk, Main Market, Sheikhpura",
    timing: "09:30 AM - 01:30 PM & 04:30 PM - 07:30 PM",
    phone: "9835234567",
    whatsapp: "9835234567",
    fee: "₹400",
    rating: 4.9,
    verified: false
  },
  {
    id: "dir-3",
    category: "doctors",
    name: "Dr. S. K. Sinha (MBBS, DCH)",
    specialty: "Child Specialist / शिशु एवं बाल रोग विशेषज्ञ",
    address: "Barbigha Main Market, Near SBI Branch",
    timing: "10:00 AM - 04:00 PM",
    phone: "9122890123",
    whatsapp: "9122890123",
    fee: "₹350",
    rating: 4.7,
    verified: false
  },
  {
    id: "dir-4",
    category: "doctors",
    name: "Dr. Renu Kumari (MBBS, DGO)",
    specialty: "Gynecologist & Obstetrician / महिला एवं प्रसूति रोग विशेषज्ञ",
    address: "Girihinda Road, Sheikhpura",
    timing: "11:00 AM - 03:00 PM",
    phone: "9934123980",
    whatsapp: "9934123980",
    fee: "₹350",
    rating: 4.8,
    verified: false
  },

  // 24x7 Medical Stores
  {
    id: "dir-5",
    category: "medical",
    name: "Sanjeevani Medical Hall (24x7)",
    specialty: "24-Hour Medicine Store & Emergency Oxygen Supply",
    address: "Station Road, Opposite Railway Overbridge, Sheikhpura",
    timing: "Open 24 Hours (दिन-रात खुला)",
    phone: "9430889900",
    whatsapp: "9430889900",
    homeDelivery: true,
    rating: 4.9,
    verified: true
  },
  {
    id: "dir-6",
    category: "medical",
    name: "Pradhan Mantri Jan Aushadhi Kendra",
    specialty: "Affordable Generic Medicines (70% Discount)",
    address: "Inside Sadar Hospital Campus, Sheikhpura",
    timing: "08:00 AM - 09:00 PM",
    phone: "9835445566",
    whatsapp: "9835445566",
    homeDelivery: false,
    rating: 4.6,
    verified: true
  },
  {
    id: "dir-7",
    category: "medical",
    name: "Maa Tara Medico & Surgical",
    specialty: "Medicines, Injections, Blood Pressure & Sugar Checkup",
    address: "Chandni Chowk, Sheikhpura",
    timing: "07:00 AM - 11:00 PM",
    phone: "9122556677",
    whatsapp: "9122556677",
    homeDelivery: true,
    rating: 4.7,
    verified: false
  },

  // Plumbers, Electricians & Mechanics
  {
    id: "dir-8",
    category: "services",
    name: "Rajesh Electric Works & Inverter Repair",
    specialty: "Wiring, Fan Repair, Inverter/Battery & Submersible Fitting",
    address: "Barbigha Bus Stand Mor",
    timing: "08:00 AM - 08:00 PM (Home Visit Available)",
    phone: "9709112233",
    whatsapp: "9709112233",
    rating: 4.8,
    verified: false
  },
  {
    id: "dir-9",
    category: "services",
    name: "Pappu Plumber & Sanitary Fitting",
    specialty: "Motor, Water Tank, Tap Leakage & Bathroom Piping",
    address: "Katra Bazar, Sheikhpura",
    timing: "07:30 AM - 08:30 PM",
    phone: "9631998877",
    whatsapp: "9631998877",
    rating: 4.7,
    verified: false
  },
  {
    id: "dir-10",
    category: "services",
    name: "Azad Two-Wheeler & Auto Garage",
    specialty: "Bike Servicing, Tyre Puncture, Emergency Roadside Help",
    address: "Bypass Mor, Sheikhpura",
    timing: "07:00 AM - 09:00 PM",
    phone: "9470334455",
    whatsapp: "9470334455",
    rating: 4.6,
    verified: false
  },

  // Local Shops & Utilities
  {
    id: "dir-11",
    category: "shops",
    name: "Kisan Beej Bhandar & Fertilizer Store",
    specialty: "Quality Seeds, Organic Pesticides & Farm Equipment",
    address: "Station Road, Near Krishi Vigyan Kendra, Sheikhpura",
    timing: "08:00 AM - 07:00 PM",
    phone: "9430112244",
    whatsapp: "9430112244",
    rating: 4.7,
    verified: false
  },
  {
    id: "dir-12",
    category: "shops",
    name: "Gupta Cyber Cafe & CSC Center (जन सेवा केंद्र)",
    specialty: "Aadhaar Card, Caste/Income Certificate, Rail/Bus Ticket, Printout",
    address: "Near Block Office, Sheikhpura",
    timing: "09:00 AM - 08:00 PM",
    phone: "9835778899",
    whatsapp: "9835778899",
    rating: 4.9,
    verified: false
  }
];

export const initialBloodDonors = [
  {
    id: "bld-1",
    name: "Amit Kumar",
    bloodGroup: "B+",
    phone: "9430123456",
    area: "Sheikhpura Ward No. 5",
    lastDonated: "4 months ago (4 माह पहले)",
    availability: "Available (तत्काल उपलब्ध)",
    verified: true
  },
  {
    id: "bld-2",
    name: "Rahul Verma",
    bloodGroup: "O+",
    phone: "9835123456",
    area: "Girihinda Chowk, Sheikhpura",
    lastDonated: "5 months ago",
    availability: "Available (तत्काल उपलब्ध)",
    verified: false
  },
  {
    id: "bld-3",
    name: "Md. Imran Alam",
    bloodGroup: "A+",
    phone: "9122334455",
    area: "Station Road, Sheikhpura",
    lastDonated: "3 months ago",
    availability: "Available (तत्काल उपलब्ध)",
    verified: false
  },
  {
    id: "bld-4",
    name: "Neha Singh",
    bloodGroup: "AB+",
    phone: "9934567890",
    area: "Barbigha Main Town",
    lastDonated: "6 months ago",
    availability: "Available (तत्काल उपलब्ध)",
    verified: false
  },
  {
    id: "bld-5",
    name: "Saurav Sinha (Universal Donor)",
    bloodGroup: "O-",
    phone: "9709876543",
    area: "Katra Bazar, Sheikhpura",
    lastDonated: "5 months ago",
    availability: "Emergency Only (आपातकाल में)",
    verified: false
  },
  {
    id: "bld-6",
    name: "Vikas Kumar Patel",
    bloodGroup: "B-",
    phone: "9631234567",
    area: "Bypass Road, Sheikhpura",
    lastDonated: "4 months ago",
    availability: "Available (तत्काल उपलब्ध)",
    verified: false
  },
  {
    id: "bld-7",
    name: "Pooja Kumari",
    bloodGroup: "A-",
    phone: "9470998811",
    area: "Near Sadar Hospital, Sheikhpura",
    lastDonated: "6 months ago",
    availability: "Available (तत्काल उपलब्ध)",
    verified: false
  },
  {
    id: "bld-8",
    name: "Deepak Kumar",
    bloodGroup: "AB-",
    phone: "9835001122",
    area: "Chewara Mor, Sheikhpura",
    lastDonated: "8 months ago",
    availability: "Emergency Only",
    verified: false
  }
];

export const initialNews = [
  {
    id: "news-01",
    headline: "शेखपुरा रेलवे स्टेशन पर 2 नए प्लेटफॉर्म और फुटओवर ब्रिज का निर्माण कार्य शुरू",
    englishTitle: "New Platforms & Foot-over Bridge Construction Underway at Sheikhpura Jn",
    category: "विकास / Infrastructure",
    date: "2026-12-28",
    publishedAt: "2026-12-28T11:15:00Z",
    author: "शेखपुरा ब्यूरो (City Bureau)",
    sourceName: "District Administration Sheikhpura (Official Facebook Page)",
    sourceUrl: "https://www.facebook.com/districtadmin.sheikhpura",
    isTrustedSource: true,
    status: "approved",
    imageUrl: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=800&q=80",
    description: "पूर्व मध्य रेलवे (ECR) द्वारा अमृत भारत स्टेशन योजना के तहत शेखपुरा जंक्शन का कायाकल्प किया जा रहा है। 2 नए प्लेटफॉर्म्स, ऑटोमैटिक एस्केलेटर, हाई-टेक वेटिंग हॉल और 12 मीटर चौड़ा फुटओवर ब्रिज का काम तेजी से जारी है। इससे किऊल-गया और पटना रूट के दैनिक यात्रियों को बड़ी राहत मिलेगी।",
    likes: 142
  },
  {
    id: "news-02",
    headline: "बरबीघा-शेखपुरा एनएच-333A फोरलेन सड़क चौड़ीकरण कार्य को मिली हरी झंडी",
    englishTitle: "Barbigha-Sheikhpura NH-333A 4-Lane Widening Project Approved",
    category: "यातायात / Roads",
    date: "2026-12-28",
    publishedAt: "2026-12-28T09:40:00Z",
    author: "राजेश कुमार (Citizen Reporter)",
    sourceName: "Sheikhpura Live News (Official Facebook Page)",
    sourceUrl: "https://www.facebook.com/sheikhpuralivenews",
    isTrustedSource: true,
    status: "approved",
    imageUrl: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80",
    description: "सड़क परिवहन एवं राजमार्ग मंत्रालय ने बरबीघा से शेखपुरा होते हुए सिकंदरा तक सड़क चौड़ीकरण के लिए बजट जारी कर दिया है। फोरलेन बनने से शेखपुरा से पटना और बिहारशरीफ की यात्रा का समय 45 मिनट तक कम हो जाएगा।",
    likes: 219
  },
  {
    id: "news-03",
    headline: "सदर अस्पताल शेखपुरा में 20 बेड का आधुनिक आईसीयू एवं मुफ्त डायलिसिस यूनिट शुरू",
    englishTitle: "New 20-Bed ICU & Free Dialysis Unit Inaugurated at Sadar Hospital Sheikhpura",
    category: "स्वास्थ्य / Health",
    date: "2026-12-27",
    publishedAt: "2026-12-27T17:30:00Z",
    author: "स्वास्थ्य संवादाता",
    sourceName: "Sheikhpura News Official (Facebook Page)",
    sourceUrl: "https://www.facebook.com/sheikhpuranewsofficial",
    isTrustedSource: true,
    status: "approved",
    imageUrl: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=800&q=80",
    description: "जिलाधिकारी एवं सिविल सर्जन द्वारा सदर अस्पताल में अत्याधुनिक क्रिटिकल केयर यूनिट का उद्घाटन किया गया। अब किडनी रोगियों को डायलिसिस के लिए पटना या पावापुरी विम्स नहीं जाना पड़ेगा। सभी सुविधाएं पूरी तरह नि:शुल्क हैं।",
    likes: 310
  },
  {
    id: "news-04",
    headline: "कृषि विभाग द्वारा शेखपुरा के किसानों को 50% अनुदान पर रबी फसलों के उन्नत बीज वितरित",
    englishTitle: "Subsidized High-Yield Seeds Distributed to Sheikhpura Farmers",
    category: "कृषि / Agriculture",
    date: "2026-12-27",
    publishedAt: "2026-12-27T11:00:00Z",
    author: "किसान मंच शेखपुरा",
    sourceName: "दैनिक जागरण शेखपुरा (Dainik Jagran FB)",
    sourceUrl: "https://www.facebook.com/dainikjagranbihar",
    isTrustedSource: true,
    status: "approved",
    imageUrl: "https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&w=800&q=80",
    description: "संयुक्त कृषि भवन शेखपुरा में रबी अभियान के तहत गेहूं, दलहन एवं तिलहन के प्रमाणित बीजों का वितरण शुरू किया गया है। किसान ऑनलाइन पोर्टल 'डीबीटी एग्रीकल्चर' के माध्यम से स्लॉट बुक कर प्राप्त कर सकते हैं।",
    likes: 95
  }
];

export const initialBookings = [
  {
    id: "SHK-BK-1001",
    busId: "bus-01",
    busName: "Baba Travels (Royal Pushback)",
    from: "Sheikhpura",
    to: "Patna (ISBT Bairiya)",
    departureTime: "06:00 AM",
    journeyDate: "2026-12-29",
    seats: [3, 4],
    passengerName: "Vikram Kumar Sharma",
    passengerPhone: "9835129988",
    boardingPoint: "Sheikhpura Bus Stand (06:00 AM)",
    totalAmount: 440,
    status: "Confirmed", // Confirmed, Pending, Cancelled
    bookedAt: "2026-12-27T14:30:00Z",
    paymentMode: "UPI / QR Code",
    operatorPhone: "9430123456"
  },
  {
    id: "SHK-BK-1002",
    busId: "bus-02",
    busName: "Maa Jagdamba Express",
    from: "Sheikhpura",
    to: "Bihar Sharif",
    departureTime: "07:15 AM",
    journeyDate: "2026-12-29",
    seats: [9],
    passengerName: "Anjali Kumari",
    passengerPhone: "9122883344",
    boardingPoint: "Barbigha Chowk (07:40 AM)",
    totalAmount: 80,
    status: "Confirmed",
    bookedAt: "2026-12-27T18:10:00Z",
    paymentMode: "Cash on Boarding",
    operatorPhone: "9835678901"
  }
];

export const initialStudentsCorner = {
  coaching: [
    {
      id: "coach-1",
      name: "Apex Classes & Competition Hub",
      category: "coaching",
      specialty: "SSC, BSSC, Railway & Bihar Police Special",
      mentor: "आर. के. सिंह (Director)",
      phone: "9835124001",
      whatsapp: "9835124001",
      address: "चांदनी चौक, बैंक ऑफ बड़ौदा के सामने, शेखपुरा",
      batchTimings: "सुबह 06:30 AM - शाम 07:00 PM",
      features: ["दैनिक टेस्ट सीरीज़", "डिजिटल क्लासरूम", "मुफ्त अध्ययन सामग्री"]
    },
    {
      id: "coach-2",
      name: "Chanakya Science Institute",
      category: "coaching",
      specialty: "11th, 12th Board & JEE/NEET Foundation",
      mentor: "प्रो. विकास वर्मा (M.Sc Physics)",
      phone: "9430112255",
      whatsapp: "9430112255",
      address: "कॉलेज रोड, आरडी कॉलेज मोड़, शेखपुरा",
      batchTimings: "सुबह 07:00 AM - 12:00 PM, 03:00 PM - 06:00 PM",
      features: ["व्यक्तिगत मार्गदर्शन", "फिजिक्स-केमिस्ट्री लैब", "साप्ताहिक मॉक टेस्ट"]
    },
    {
      id: "coach-3",
      name: "Target GS & Mathematics Point",
      category: "coaching",
      specialty: "General Studies & Advanced Maths for Competitive Exams",
      mentor: "संजय सर",
      phone: "9122334488",
      whatsapp: "9122334488",
      address: "स्टेशन रोड, गिरिहिंडा, शेखपुरा",
      batchTimings: "सुबह 08:00 AM - शाम 05:00 PM",
      features: ["शॉर्टकट ट्रिक्स", "करेंट अफेयर्स पत्रिका", "लाइब्रेरी सुविधा"]
    }
  ],
  libraries: [
    {
      id: "lib-1",
      name: "Vidyarthi Self-Study Library",
      category: "library",
      address: "कटरा चौक, पुरानी कचहरी रोड, शेखपुरा",
      phone: "9835889900",
      whatsapp: "9835889900",
      timing: "सुबह 06:00 AM - रात्रि 10:00 PM (24x7 Available)",
      fee: "₹400 / महीना (लचीले स्लॉट्स)",
      amenities: ["फुल AC", "हाई-स्पीड 5G Wi-Fi", "पर्सनल केबिन व चार्जिंग पॉइंट", "RO शीतल जल", "शांतिपूर्ण माहौल"]
    },
    {
      id: "lib-2",
      name: "Dr. APJ Abdul Kalam Digital Study Zone",
      category: "library",
      address: "बाईपास रोड, बरबीघा, शेखपुरा",
      phone: "9431556677",
      whatsapp: "9431556677",
      timing: "सुबह 07:00 AM - रात्रि 09:30 PM",
      fee: "₹450 / महीना",
      amenities: ["शांत स्टडी रूम", "प्रिंटआउट सुविधा", "समाचार पत्र व पत्रिकाएं", "अलग लंच एरिया"]
    }
  ],
  cyberCafes: [
    {
      id: "cyber-1",
      name: "Milan Cyber Cafe & CSC Center",
      category: "cyber",
      address: "कचहरी मोड़, समाहरणालय के पास, शेखपुरा",
      phone: "9934221100",
      whatsapp: "9934221100",
      services: "BPSC, BSSC, Railway, SSC ऑनलाइन फॉर्म, रंगीन प्रिंट, लेमिनेशन, फोटोकॉपी",
      timing: "सुबह 08:00 AM - रात्रि 08:00 PM",
      note: "WhatsApp पर PDF भेजकर प्रिंट तैयार करवाएं"
    },
    {
      id: "cyber-2",
      name: "Arya Digital Seva Kendra",
      category: "cyber",
      address: "चांदनी चौक, मारवाड़ी धर्मशाला के बगल में, शेखपुरा",
      phone: "9470123456",
      whatsapp: "9470123456",
      services: "सभी सरकारी नौकरी फॉर्म, छात्रवृत्ति आवेदन, एडमिट कार्ड, रिजल्ट प्रिंट",
      timing: "सुबह 08:30 AM - रात्रि 08:30 PM",
      note: "त्रुटिहीन फॉर्म भरने के लिए प्रसिद्ध"
    }
  ],
  examSpecials: [
    {
      id: "exam-bus-1",
      title: "सुबह 04:30 AM पटना परीक्षा स्पेशल बस (Exam Express)",
      type: "bus",
      route: "शेखपुरा ➔ बरबीघा ➔ सरमेरा ➔ पटना (ISBT / गांधी मैदान)",
      departure: "04:30 AM (शेखपुरा बस स्टैंड)",
      arrival: "07:45 AM (पटना)",
      days: "सभी परीक्षा दिवस (रविवार व शनिवार को विशेष)",
      fare: "₹220",
      contact: "9430123456 (बाबा ट्रेवल्स)",
      note: "पटना में 10:00 AM की पहली शिफ्ट परीक्षा वाले परीक्षार्थियों के लिए सबसे सुरक्षित एवं समयबद्ध सेवा।"
    },
    {
      id: "exam-train-1",
      title: "03615 गया - किऊल - पटना मेमू (Morning Exam Train)",
      type: "train",
      route: "शेखपुरा जंक्शन (SHK) ➔ किऊल जंक्शन ➔ मोकामा ➔ पटना",
      departure: "05:40 AM (शेखपुरा जंक्शन)",
      arrival: "08:50 AM (पटना जंक्शन)",
      days: "प्रतिदिन (Daily)",
      fare: "₹45",
      contact: "139 (Railway Inquiry)",
      note: "छात्रों के लिए सबसे किफायती व विश्वसनीय ट्रेन। प्लेटफॉर्म 1 से प्रस्थान।"
    },
    {
      id: "exam-bus-2",
      title: "सुबह 05:15 AM बिहार शरीफ कॉलेज व सेंटर बस",
      type: "bus",
      route: "शेखपुरा बस स्टैंड ➔ बरबीघा ➔ बिहार शरीफ (नालंदा कॉलेज / किसान कॉलेज)",
      departure: "05:15 AM",
      arrival: "06:30 AM",
      days: "प्रतिदिन",
      fare: "₹80",
      contact: "9835678901 (जगदम्बा सर्विस)",
      note: "बिहारशरीफ में परीक्षा केंद्रों पर सुबह समय से पहुंचने हेतु उपयुक्त।"
    }
  ],
  officialLinks: [
    {
      id: "link-1",
      name: "BPSC (बिहार लोक सेवा आयोग)",
      sub: "शिक्षक भर्ती (TRE), 70वीं CCE, व अन्य भर्ती",
      url: "https://www.bpsc.bih.nic.in/",
      category: "Govt Recruitment"
    },
    {
      id: "link-2",
      name: "BSSC (बिहार कर्मचारी चयन आयोग)",
      sub: "इंटर स्तरीय, स्नातक स्तरीय (CGL) भर्ती",
      url: "https://bssc.bihar.gov.in/",
      category: "Govt Recruitment"
    },
    {
      id: "link-3",
      name: "CSBC (बिहार पुलिस सिपाही भर्ती)",
      sub: "कांस्टेबल, मद्यनिषेध व दरोगा भर्ती सूचना",
      url: "https://csbc.bih.nic.in/",
      category: "Police Jobs"
    },
    {
      id: "link-4",
      name: "BSEB (बिहार विद्यालय परीक्षा समिति)",
      sub: "मैट्रिक / इंटर बोर्ड परीक्षा एवं एडमिट कार्ड",
      url: "http://biharboardonline.bihar.gov.in/",
      category: "Board Exam"
    },
    {
      id: "link-5",
      name: "OFSS Bihar (इंटर व डिग्री दाखिला)",
      sub: "11वीं एवं कॉलेज एडमिशन ऑनलाइन पोर्टल",
      url: "https://www.ofssbihar.org/",
      category: "College Admission"
    },
    {
      id: "link-6",
      name: "Sarkari Result Bihar Jobs",
      sub: "लेटेस्ट एडमिट कार्ड, रिजल्ट एवं फॉर्म लिंक",
      url: "https://www.sarkariresult.com/",
      category: "All Exam Alerts"
    }
  ]
};

export const initialMandiBhav = {
  lastUpdated: "28 दिसंबर 2026, सुबह 08:30 AM",
  mandiLocation: "शेखपुरा कृषि उत्पादन एवं सब्जी थोक मंडी (कटरा चौक / स्टेशन रोड)",
  items: [
    { id: "mb-1", name: "आलू नया (Potato)", hindiName: "आलू नया", category: "sabzi", rate: 22, unit: "प्रति किलो", trend: "stable", note: "स्थानीय शेखपुरा आवक" },
    { id: "mb-2", name: "प्याज नासिक (Onion)", hindiName: "प्याज नासिक", category: "sabzi", rate: 38, unit: "प्रति किलो", trend: "down", note: "₹2 गिरावट" },
    { id: "mb-3", name: "टमाटर देसी (Tomato)", hindiName: "टमाटर देसी", category: "sabzi", rate: 25, unit: "प्रति किलो", trend: "stable", note: "ताज़ा स्थानीय खेत" },
    { id: "mb-4", name: "फूलगोभी (Cauliflower)", hindiName: "फूलगोभी", category: "sabzi", rate: 20, unit: "प्रति पीस", trend: "down", note: "भारी आवक" },
    { id: "mb-5", name: "हरी मटर (Green Peas)", hindiName: "हरी मटर ताज़ा", category: "sabzi", rate: 45, unit: "प्रति किलो", trend: "down", note: "सर्दियों की नई आवक" },
    { id: "mb-6", name: "बैंगन (Brinjal)", hindiName: "बैंगन गोल / लंबा", category: "sabzi", rate: 30, unit: "प्रति किलो", trend: "stable", note: "उपलब्ध" },
    { id: "mb-7", name: "लहसुन (Garlic)", hindiName: "देसी लहसुन", category: "sabzi", rate: 240, unit: "प्रति किलो", trend: "up", note: "मांग अधिक" },
    { id: "mb-8", name: "गेहूं (Wheat)", hindiName: "गेहूं शरबती / टुकड़ी", category: "anaj", rate: 2450, unit: "प्रति क्विंटल", trend: "stable", note: "मंडी थोक भाव" },
    { id: "mb-9", name: "सरसों (Mustard)", hindiName: "काली सरसों (राई)", category: "anaj", rate: 5800, unit: "प्रति क्विंटल", trend: "up", note: "तेल मिल मांग तेज" },
    { id: "mb-10", name: "चना (Gram)", hindiName: "देसी चना", category: "anaj", rate: 6200, unit: "प्रति क्विंटल", trend: "stable", note: "मंडी थोक भाव" },
    { id: "mb-11", name: "मसूर (Lentils)", hindiName: "मसूर साबुत / दाल", category: "anaj", rate: 7100, unit: "प्रति क्विंटल", trend: "stable", note: "दाल मंडी भाव" },
    { id: "mb-12", name: "मक्का (Maize)", hindiName: "पीली मक्का", category: "anaj", rate: 2150, unit: "प्रति क्विंटल", trend: "stable", note: "थोक आवक" }
  ]
};

export const initialUtilities = {
  gasAgencies: [
    {
      id: "gas-1",
      company: "Indane Gas (इंडेन गैस)",
      agencyName: "शेखपुरा इंडेन ग्रामीण वितरक",
      address: "चांदनी चौक, मेन रोड, शेखपुरा",
      bookingPhone: "7718955555",
      contactPhone: "9431289123",
      officePhone: "06341223456",
      whatsappBooking: "7588888824",
      timing: "सुबह 09:00 AM - शाम 05:00 PM",
      leakageEmergency: "1906"
    },
    {
      id: "gas-2",
      company: "HP Gas (एचपी गैस)",
      agencyName: "बरबीघा एचपी गैस सेवा केंद्र",
      address: "पुरानी चौक, बाईपास रोड, बरबीघा",
      bookingPhone: "9430112233",
      contactPhone: "9835124567",
      officePhone: "06341235678",
      whatsappBooking: "9222201122",
      timing: "सुबह 09:30 AM - शाम 05:30 PM",
      leakageEmergency: "1906"
    },
    {
      id: "gas-3",
      company: "Bharat Gas (भारत गैस)",
      agencyName: "माँ दुर्गे भारत गैस ग्रामीण एजेंसी",
      address: "स्टेशन रोड, गिरिहिंडा, शेखपुरा",
      bookingPhone: "7715012345",
      contactPhone: "9430256789",
      officePhone: "06341224890",
      whatsappBooking: "1800224344",
      timing: "सुबह 09:00 AM - शाम 05:00 PM",
      leakageEmergency: "1906"
    }
  ],
  waterSupply: [
    {
      id: "water-1",
      authority: "Nagar Parishad Sheikhpura (नगर परिषद शेखपुरा)",
      title: "पेयजल आपूर्ति एवं टैंकर आपातकालीन हेल्पलाइन",
      phone: "06341222100",
      altPhone: "9431822456",
      officer: "सहायक नगर आयुक्त / जल प्रभारी",
      address: "नगर परिषद कार्यालय, चांदनी चौक, शेखपुरा",
      serviceNote: "वार्डों में पाइपलाइन लीकेज, चापाकल मरम्मत या आपातकालीन पानी टैंकर बुकिंग हेतु संपर्क करें।"
    },
    {
      id: "water-2",
      authority: "Nagar Parishad Barbigha (नगर परिषद बरबीघा)",
      title: "बरबीघा जल आपूर्ति नियंत्रण कक्ष",
      phone: "06341235100",
      altPhone: "9431822458",
      officer: "स्वच्छता व जल निरीक्षक",
      address: "नगर परिषद भवन, बरबीघा",
      serviceNote: "हर घर नल का जल शिकायत निवारण एवं मोटर फॉल्ट सूचना।"
    }
  ],
  electricity: [
    {
      id: "elec-1",
      title: "SBPDCL 24x7 बिजली शिकायत टोल-फ्री",
      phone: "1912",
      isTollFree: true,
      note: "तार टूटने, पोल पर आग, या ट्रांसफॉर्मर फॉल्ट की त्वरित रिपोर्टिंग"
    },
    {
      id: "elec-2",
      title: "विद्युत सहायक अभियंता (SDO) शेखपुरा",
      phone: "9431816543",
      office: "विद्युत आपूर्ति प्रशाखा, गिरिहिंडा शेखपुरा",
      note: "शहरी क्षेत्र विद्युत आपूर्ति प्रबंधन"
    },
    {
      id: "elec-3",
      title: "कनीय अभियंता (JE) टाउन फीडर (कटरा/चांदनी चौक)",
      phone: "9264455888",
      office: "टाउन सबस्टेशन शेखपुरा",
      note: "स्थानीय लाइन फॉल्ट एवं फ्यूज कॉल"
    },
    {
      id: "elec-4",
      title: "कनीय अभियंता (JE) बरबीघा अनुमंडल",
      phone: "9431816545",
      office: "पावर सबस्टेशन, बरबीघा",
      note: "बरबीघा ग्रामीण एवं शहरी फीडर"
    }
  ]
};

export const initialCommunityHelp = [
  {
    id: "help-1",
    title: "काला लेदर पर्स खोया (Aadhaar & Driving Licence अंदर)",
    category: "lost",
    status: "approved",
    description: "चांदनी चौक से आरडी कॉलेज जाते समय एक काला पर्स गिर गया है। इसमें अमित कुमार के नाम का आधार कार्ड, पैन कार्ड और ड्राइविंग लाइसेंस है। पाने वाले सज्जन कृपया सूचित करें, उचित इनाम दिया जाएगा।",
    contactName: "अमित कुमार",
    contactPhone: "9835123987",
    location: "चांदनी चौक ➔ कॉलेज रोड, शेखपुरा",
    date: "2026-12-28",
    publishedAt: "2026-12-28T12:20:00Z",
    imageUrl: "https://images.unsplash.com/photo-1627123424574-724758594e93?auto=format&fit=crop&w=600&q=80",
    reward: "उचित पुरस्कार"
  },
  {
    id: "help-2",
    title: "आरडी कॉलेज का छात्र पहचान पत्र एवं चाबियाँ मिलीं",
    category: "found",
    status: "approved",
    description: "शेखपुरा जंक्शन स्टेशन रोड पर चाय की दुकान के पास बाइक की चाबी और आरडी कॉलेज (B.A Part 2) का छात्र आई-कार्ड मिला है। जिनका हो, पहचान बताकर ले जाएं।",
    contactName: "संजय किराना स्टोर",
    contactPhone: "9430119988",
    location: "स्टेशन रोड, गिरिहिंडा, शेखपुरा",
    date: "2026-12-28",
    publishedAt: "2026-12-28T10:45:00Z",
    imageUrl: "https://images.unsplash.com/photo-1582139329536-e7284fece509?auto=format&fit=crop&w=600&q=80"
  },
  {
    id: "help-3",
    title: "🚨 आपातकालीन: सदर अस्पताल में B+ नेगेटिव रक्त की सख्त आवश्यकता",
    category: "urgent_blood",
    status: "approved",
    description: "सदर अस्पताल शेखपुरा के इमरजेंसी वार्ड (बेड नं. 14) में सड़क दुर्घटना पीड़ित मरीज के लिए तुरंत 1 यूनिट B Negative या O Negative रक्त की आवश्यकता है। कृपया निकटवर्ती रक्तदाता तुरंत कॉल करें।",
    contactName: "राहुल सिंह (मरीज के परिजन)",
    contactPhone: "9431887766",
    location: "सदर अस्पताल शेखपुरा, इमरजेंसी वार्ड",
    date: "2026-12-28",
    publishedAt: "2026-12-28T12:45:00Z",
    urgent: true
  },
  {
    id: "help-4",
    title: "सड़क किनारे वृद्ध व्यक्ति को परिवार से मिलाने में सहायता",
    category: "help",
    status: "approved",
    description: "कटरा चौक हनुमान मंदिर के समीप लगभग 70 वर्षीय बुजुर्ग भटक रहे हैं, जो अपना नाम रामदेव बता रहे हैं और अरियरी प्रखंड के रहने वाले लगते हैं। यदि कोई इन्हें पहचानता हो तो संपर्क करें।",
    contactName: "रोहित कुमार (स्थानीय युवा)",
    contactPhone: "9122336677",
    location: "कटरा चौक, शेखपुरा",
    date: "2026-12-28",
    publishedAt: "2026-12-28T08:15:00Z",
    imageUrl: ""
  }
];

export const initialGoldSilverRates = {
  lastUpdated: "28 दिसंबर 2026, सुबह 09:30 AM",
  source: "शेखपुरा सर्राफा बाजार (हॉलमार्क 916 शुद्धता दरें)",
  items: [
    {
      id: "gold-24k",
      metal: "gold",
      name: "सोना 24 कैरेट (शुद्ध 99.9%)",
      shortName: "24K Gold",
      rate: 79250,
      unit: "प्रति 10 ग्राम",
      trend: "up", // up, down, stable
      change: "+₹350",
      purity: "99.9% फाइन",
      note: "फाइन गोल्ड बार / बिस्कुट दर"
    },
    {
      id: "gold-22k",
      metal: "gold",
      name: "सोना 22 कैरेट (गहना 916)",
      shortName: "22K Gold (Hallmark)",
      rate: 72650,
      unit: "प्रति 10 ग्राम",
      trend: "up",
      change: "+₹320",
      purity: "91.6% हॉलमार्क",
      note: "पारंपरिक आभूषण निर्माण दर"
    },
    {
      id: "gold-18k",
      metal: "gold",
      name: "सोना 18 कैरेट (फैंसी 750)",
      shortName: "18K Gold",
      rate: 59450,
      unit: "प्रति 10 ग्राम",
      trend: "stable",
      change: "₹0",
      purity: "75.0% हॉलमार्क",
      note: "डायमंड एवं स्टोन ज्वेलरी"
    },
    {
      id: "silver-1kg",
      metal: "silver",
      name: "चांदी सिल्ली (999 फाइन)",
      shortName: "Silver (1 Kg)",
      rate: 93500,
      unit: "प्रति 1 किलोग्राम",
      trend: "down",
      change: "-₹400",
      purity: "99.9% शुद्ध",
      note: "सिल्वर बार एवं थोक सिल्लियां"
    },
    {
      id: "silver-10g",
      metal: "silver",
      name: "चांदी खुदरा / सिक्का",
      shortName: "Silver (10g)",
      rate: 935,
      unit: "प्रति 10 ग्राम",
      trend: "down",
      change: "-₹4",
      purity: "99.9% शुद्ध",
      note: "चांदी के सिक्के एवं खुदरा आभूषण"
    }
  ]
};

export const initialBlockedNumbers = [
  {
    id: "blk-1",
    phone: "9999999999",
    reason: "फेक बुकिंग एवं परीक्षण स्पैम",
    blockedAt: "2026-12-20"
  },
  {
    id: "blk-2",
    phone: "8888888888",
    reason: "भ्रामक समाचार एवं अफवाह",
    blockedAt: "2026-12-22"
  }
];

// App Section Visibility Configuration (Controlled via /admin -> Modules tab & synced with Firestore)
export const initialAppFeatures = {
  buses: true,             // Bus Timing & Seat Booking
  trains: true,            // Train Timetable
  directory: true,         // Local Directory (Doctors, Shops, Services)
  schools: true,           // School & College Directory
  localRides: true,        // Local E-Rickshaw, Auto, 5 & 7 Seater Cabs
  showVehicleRatings: true,// Show/Hide Driver Ratings to Public
  news: true,              // Local News & Citizen Reporting
  students: true,          // Students & Exam Corner
  mandi: true,             // Mandi Bhav (Daily Market Rates)
  goldSilver: true,        // Gold & Silver Rates
  help: true,              // Khoya-Paya (Lost & Found / Help Board)
  emergencySOS: true,      // Emergency SOS Banner & Quick Dial
  cityAlert: true          // Top City Alert Banner
};

// Major Schools & Colleges in Sheikhpura District, Bihar
export const initialSchoolsColleges = [
  {
    id: "sch-01",
    name: "Ramadhin College (R.D. College)",
    hindiName: "रामाधीन महाविद्यालय (आर.डी. कॉलेज), शेखपुरा",
    type: "College",
    category: "college",
    affiliation: "मुंगेर विश्वविद्यालय (Munger University)",
    courses: "इंटर (+2 Arts/Science/Commerce), स्नातक: BA, BSc, BCom, वोकेशनल: BCA, BBA, PG",
    address: "आर.डी. कॉलेज रोड, सदर शेखपुरा - 811105",
    area: "सदर शेखपुरा",
    admissionStatus: "open",
    admissionNote: "सत्र 2026-27 स्नातक एवं +2 इंटरमीडिएट नामांकन जारी",
    phone: "06341223344",
    whatsapp: "916201558789",
    mapUrl: "https://maps.google.com/?q=RD+College+Sheikhpura+Bihar",
    established: "1969",
    facilities: ["केंद्रीय पुस्तकालय", "साइंस एवं कंप्यूटर लैब", "खेल मैदान", "NSS & NCC विंग", "छात्रावास"],
    featured: true
  },
  {
    id: "sch-02",
    name: "Jawahar Navodaya Vidyalaya (JNV)",
    hindiName: "जवाहर नवोदय विद्यालय (JNV), शेखपुरा",
    type: "CBSE",
    category: "cbse",
    affiliation: "CBSE New Delhi (Govt of India)",
    courses: "कक्षा 6वीं से 12वीं (विज्ञान एवं वाणिज्य संकाय)",
    address: "धरमपुर / शेखपुरा - 811105",
    area: "धरमपुर",
    admissionStatus: "open",
    admissionNote: "नवोदय चयन परीक्षा (Class 6 & 9 NVS) प्रवेश सूचना",
    phone: "06341222450",
    whatsapp: "9430123456",
    mapUrl: "https://maps.google.com/?q=Jawahar+Navodaya+Vidyalaya+Sheikhpura",
    established: "1994",
    facilities: ["आवासीय सुविधा", "मुफ़्त शिक्षा व भोजन", "स्मार्ट क्लास", "साइंस लैब", "आधुनिक कंप्यूटर लैब"],
    featured: true
  },
  {
    id: "sch-03",
    name: "Kendriya Vidyalaya Sheikhpura",
    hindiName: "केंद्रीय विद्यालय, शेखपुरा",
    type: "CBSE",
    category: "cbse",
    affiliation: "CBSE New Delhi (KVS)",
    courses: "कक्षा 1ली से 12वीं (साइंस एवं कॉमर्स)",
    address: "सर्किट हाउस के पास, शेखपुरा",
    area: "सर्किट हाउस",
    admissionStatus: "closed",
    admissionNote: "सत्र 2026 की सीटें पूर्ण • अगला सत्र मार्च 2027",
    phone: "06341222999",
    whatsapp: "9835678901",
    mapUrl: "https://maps.google.com/?q=Kendriya+Vidyalaya+Sheikhpura",
    established: "2010",
    facilities: ["स्मार्ट क्लासरूम", "विज्ञान प्रयोगशाला", "खेल प्रांगण", "ऑडियो-विजुअल रूम"],
    featured: true
  },
  {
    id: "sch-04",
    name: "Sanjay Gandhi Smarak Mahila College",
    hindiName: "संजय गांधी स्मारक महिला महाविद्यालय, शेखपुरा",
    type: "College",
    category: "college",
    affiliation: "मुंगेर विश्वविद्यालय (Munger University)",
    courses: "इंटर (+2 कला व विज्ञान), डिग्री: BA (ऑनर्स), BSc (ऑनर्स)",
    address: "कॉलेज रोड, कटरा चौक के समीप, शेखपुरा",
    area: "कटरा चौक",
    admissionStatus: "open",
    admissionNote: "बालिकाओं के लिए स्नातक एवं इंटर में प्रवेश चालू",
    phone: "9431822100",
    whatsapp: "9431822100",
    mapUrl: "https://maps.google.com/?q=Mahila+College+Sheikhpura",
    established: "1981",
    facilities: ["महिला सुरक्षा सेल", "पुस्तकालय", "सांस्कृतिक मंच", "कंप्यूटर प्रशिक्षण केंद्र"],
    featured: true
  },
  {
    id: "sch-05",
    name: "Islamia High School (+2) Sheikhpura",
    hindiName: "इस्लामिया उच्च विद्यालय (+2), शेखपुरा",
    type: "Bihar Board",
    category: "bihar_board",
    affiliation: "बिहार विद्यालय परीक्षा समिति (BSEB Patna)",
    courses: "कक्षा 9वीं, 10वीं, 11वीं एवं 12वीं (+2 कला, विज्ञान, वाणिज्य)",
    address: "स्टेशन रोड, शेखपुरा",
    area: "स्टेशन रोड",
    admissionStatus: "open",
    admissionNote: "+2 कला एवं विज्ञान संकाय में स्पॉट नामांकन जारी",
    phone: "9835123450",
    whatsapp: "9835123450",
    mapUrl: "https://maps.google.com/?q=Islamia+High+School+Sheikhpura",
    established: "1928",
    facilities: ["ऐतिहासिक धरोहर", "विशाल क्रीड़ांगन", "भौतिक व रसायन लैब", "स्मार्ट क्लास"],
    featured: false
  },
  {
    id: "sch-06",
    name: "D.M. Model High School (+2)",
    hindiName: "डी.एम. मॉडल उच्च विद्यालय (+2), शेखपुरा",
    type: "Government",
    category: "govt",
    affiliation: "BSEB Patna (शिक्षा विभाग, बिहार)",
    courses: "कक्षा 9वीं से 12वीं (मैट्रिक एवं इंटरमीडिएट)",
    address: "समाहरणालय (कलेक्ट्रेट) के समीप, सदर शेखपुरा",
    area: "कलेक्ट्रेट रोड",
    admissionStatus: "open",
    admissionNote: "सरकारी उत्कृष्ट विद्यालय • निःशुल्क पाठ्यपुस्तक व पोशाक योजना",
    phone: "06341223120",
    whatsapp: "9430123999",
    mapUrl: "https://maps.google.com/?q=High+School+Sheikhpura+Sadar",
    established: "1952",
    facilities: ["ICT कंप्यूटर लैब", "विज्ञान प्रदर्शनी हॉल", "पुस्तकालय", "मिड-डे मील"],
    featured: false
  },
  {
    id: "sch-07",
    name: "Sanskar Public School",
    hindiName: "संस्कार पब्लिक स्कूल, शेखपुरा",
    type: "Private",
    category: "cbse",
    affiliation: "CBSE New Delhi (Senior Secondary)",
    courses: "प्लेग्रुप, नर्सरी से कक्षा 12वीं (PCM, PCB, कॉमर्स)",
    address: "गिरिहिंडा बाईपास रोड, शेखपुरा",
    area: "गिरिहिंडा",
    admissionStatus: "open",
    admissionNote: "नर्सरी से 9वीं एवं 11वीं में प्रवेश परीक्षा प्रारंभ",
    phone: "9122334455",
    whatsapp: "9122334455",
    mapUrl: "https://maps.google.com/?q=Sanskar+Public+School+Sheikhpura",
    established: "2005",
    facilities: ["वातानुकूलित कक्षाएं", "GPS युक्त स्कूल बसें", "रोबोटिक्स लैब", "स्विमिंग व खेल अकादमी"],
    featured: true
  },
  {
    id: "sch-08",
    name: "St. Paul's Modern School",
    hindiName: "सेंट पॉल्स मॉडर्न स्कूल, बरबीघा/शेखपुरा",
    type: "CBSE",
    category: "cbse",
    affiliation: "CBSE New Delhi",
    courses: "नर्सरी से कक्षा 10वीं तक (इंग्लिश मीडियम)",
    address: "बरबीघा बाईपास, शेखपुरा जिला",
    area: "बरबीघा",
    admissionStatus: "closed",
    admissionNote: "सत्र 2026-27 हेतु पंजीकरण पूर्ण",
    phone: "9934123000",
    whatsapp: "9934123000",
    mapUrl: "https://maps.google.com/?q=St+Pauls+Modern+School+Barbigha",
    established: "2002",
    facilities: ["इंग्लिश स्पीकिंग लैब", "कंप्यूटर लैब", "कला व संगीत कक्ष", "परिवहन सुविधा"],
    featured: false
  }
];

// Local Vehicles Directory (E-Rickshaw, Auto, 5-Seater Car, 7-Seater Car)
export const initialVehicles = [
  // E-Rickshaws (ई-रिक्शा / टोटो)
  {
    id: "veh-01",
    driverName: "संजय पासवान (Sanjay Paswan)",
    phone: "9835124501",
    whatsapp: "9835124501",
    vehicleType: "erickshaw",
    vehicleName: "मयूरा सुपर डीलक्स ई-रिक्शा (Mayuri Deluxe)",
    vehicleNumber: "BR-52-ER-1420",
    seatingCapacity: "4 Passengers (4 सवारी)",
    baseLocation: "शेखपुरा रेलवे स्टेशन स्टैंड (Sheikhpura Jn)",
    operationalRoutes: "शेखपुरा जंक्शन ➔ चांदनी चौक ➔ कटरा बाजार ➔ आरडी कॉलेज",
    fareDetails: "₹10 - ₹20 लोकल शेयरिंग / स्पेशल रिजर्व ₹150 - ₹250",
    isAvailable: true,
    verified: true,
    rating: 4.9,
    ratingCount: 38,
    reviews: [
      { id: "r1", userName: "आलोक कुमार", rating: 5, comment: "समय पर स्टेशन पहुंचे, सुरक्षित व शांत ड्राइविंग।", date: "2026-12-26" },
      { id: "r2", userName: "प्रिया कुमारी", rating: 5, comment: "सवारी के साथ बहुत विनम्र व्यवहार।", date: "2026-12-24" }
    ],
    driverPhoto: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    badge: "टॉप रेटेड ड्राइवर",
    experience: "5 वर्ष अनुभव"
  },
  {
    id: "veh-02",
    driverName: "मो. इकरार (Md. Iqrar)",
    phone: "9430118822",
    whatsapp: "9430118822",
    vehicleType: "erickshaw",
    vehicleName: "अतुल शक्ति ग्रीन ई-रिक्शा (Atul Green)",
    vehicleNumber: "BR-52-ER-3390",
    seatingCapacity: "4 Passengers (4 सवारी)",
    baseLocation: "चांदनी चौक स्टैंड & सदर अस्पताल",
    operationalRoutes: "चांदनी चौक ➔ सदर अस्पताल ➔ बाईपास मोड़ ➔ गिरिहिंडा",
    fareDetails: "₹10 - ₹15 शेयरिंग / स्पेशल रिजर्व ₹180",
    isAvailable: true,
    verified: true,
    rating: 4.8,
    ratingCount: 29,
    reviews: [
      { id: "r3", userName: "सुरेश वर्मा", rating: 5, comment: "अस्पताल के मरीज को बहुत आराम से पहुँचाया।", date: "2026-12-25" }
    ],
    driverPhoto: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80",
    badge: "24x7 इमरजेंसी सेवा",
    experience: "3 वर्ष अनुभव"
  },

  // Auto Rickshaws (ऑटो रिक्शा / टेम्पो)
  {
    id: "veh-03",
    driverName: "राजेश कुमार यादव (Rajesh Yadav)",
    phone: "9122339944",
    whatsapp: "9122339944",
    vehicleType: "auto",
    vehicleName: "बजाज कॉम्पैक्ट 4S सीएनजी ऑटो (Bajaj Compact)",
    vehicleNumber: "BR-52-AT-5511",
    seatingCapacity: "3-4 Passengers",
    baseLocation: "बरबीघा बस स्टैंड मोड़ (Barbigha)",
    operationalRoutes: "शेखपुरा बस स्टैंड ➔ बरबीघा ➔ सरमेरा (दैनिक रूट)",
    fareDetails: "बरबीघा ₹35 प्रति सवारी / स्पेशल भाड़ा ₹450",
    isAvailable: true,
    verified: true,
    rating: 4.7,
    ratingCount: 42,
    reviews: [
      { id: "r4", userName: "विकास कुमार", rating: 5, comment: "बरबीघा रूट के सबसे पुराने व भरोसेमंद ऑटो चालक।", date: "2026-12-23" }
    ],
    driverPhoto: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80",
    badge: "तेज & सुरक्षित",
    experience: "7 वर्ष अनुभव"
  },
  {
    id: "veh-04",
    driverName: "धर्मेंद्र सिंह (Dharmendra Singh)",
    phone: "9934556677",
    whatsapp: "9934556677",
    vehicleType: "auto",
    vehicleName: "पियाजियो आपे डीजल ऑटो (Piaggio Ape)",
    vehicleNumber: "BR-52-AT-8820",
    seatingCapacity: "4-5 Passengers",
    baseLocation: "सिरारी मोड़ / रेलवे क्रॉसिंग स्टैंड",
    operationalRoutes: "शेखपुरा ➔ सिरारी ➔ लखीसराय लिंक",
    fareDetails: "सिरारी ₹25 प्रति सवारी / स्पेशल ₹350",
    isAvailable: true,
    verified: true,
    rating: 4.6,
    ratingCount: 22,
    reviews: [
      { id: "r5", userName: "मुकेश रजक", rating: 4, comment: "अच्छा सफर रहा, समय पर छोड़ा।", date: "2026-12-22" }
    ],
    driverPhoto: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
    badge: "सिरारी स्पेशलिस्ट",
    experience: "4 वर्ष अनुभव"
  },

  // 5-Seater Cars (कार 5-सीटर / सेडान व हैचबैक)
  {
    id: "veh-05",
    driverName: "अमित कुमार शर्मा (Amit Sharma)",
    phone: "9835771122",
    whatsapp: "9835771122",
    vehicleType: "car5",
    vehicleName: "मारुति सुजुकी डिजायर (Maruti Dzire AC)",
    vehicleNumber: "BR-52-PA-9901",
    seatingCapacity: "4+1 Passengers (5 सीटर AC)",
    baseLocation: "शेखपुरा मेन टाउन / चांदनी चौक",
    operationalRoutes: "शेखपुरा ➔ पटना (एयरपोर्ट / एम्स / जंक्शन), बिहार शरीफ, गया, नालंदा",
    fareDetails: "पटना ड्रॉप ₹2,600 / राउंड ट्रिप ₹3,200 (टोल सहित) / लोकल ₹12 प्रति किमी",
    isAvailable: true,
    verified: true,
    rating: 4.9,
    ratingCount: 56,
    reviews: [
      { id: "r6", userName: "डॉ. राजीव रंजन", rating: 5, comment: "पटना एम्स समय पर पहुंचाया, एसी बहुत अच्छा और गाड़ी साफ-सुथरी।", date: "2026-12-27" },
      { id: "r7", userName: "पूनम देवी", rating: 5, comment: "फैमिली के साथ सफर के लिए बहुत सुरक्षित कार।", date: "2026-12-20" }
    ],
    driverPhoto: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80",
    badge: "टॉप रेटेड पटना टैक्सी",
    experience: "8 वर्ष अनुभव"
  },
  {
    id: "veh-06",
    driverName: "सुनील कुमार (Sunil Kumar)",
    phone: "9430225588",
    whatsapp: "9430225588",
    vehicleType: "car5",
    vehicleName: "टाटा टियागो (Tata Tiago AC)",
    vehicleNumber: "BR-52-T-4433",
    seatingCapacity: "4+1 Passengers (5 Seater AC)",
    baseLocation: "आरडी कॉलेज रोड, शेखपुरा",
    operationalRoutes: "शेखपुरा ➔ नवादा, पावापुरी, राजगीर, लखीसराय",
    fareDetails: "लोकल ₹11 प्रति किमी / राजगीर टूर ₹2,200 / नवादा ₹1,400",
    isAvailable: true,
    verified: true,
    rating: 4.7,
    ratingCount: 31,
    reviews: [
      { id: "r8", userName: "रंजन कुमार", rating: 5, comment: "राजगीर दर्शन बहुत बढ़िया कराया।", date: "2026-12-21" }
    ],
    driverPhoto: "https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?auto=format&fit=crop&w=400&q=80",
    badge: "किफायती & सुरक्षित",
    experience: "4 वर्ष अनुभव"
  },

  // 7-Seater Cars / SUVs (कार 7-सीटर)
  {
    id: "veh-07",
    driverName: "विक्रम सिंह (Vikram Singh - बाबा टूर)",
    phone: "9835003344",
    whatsapp: "9835003344",
    vehicleType: "car7",
    vehicleName: "महिंद्रा स्कॉर्पियो-एन (Mahindra Scorpio-N 4x4 AC)",
    vehicleNumber: "BR-52-SC-7700",
    seatingCapacity: "6+1 Passengers (7 सीटर लक्ज़री SUV)",
    baseLocation: "शेखपुरा बाईपास ओवरब्रिज चौक",
    operationalRoutes: "शादी-विवाह, पटना एयरपोर्ट, देवघर, बोधगया, रांची, ऑल बिहार टूर",
    fareDetails: "पटना राउंड ट्रिप ₹4,200 / ₹16 प्रति किमी / शादी बुकिंग ₹4,500 प्रति दिन",
    isAvailable: true,
    verified: true,
    rating: 5.0,
    ratingCount: 64,
    reviews: [
      { id: "r9", userName: "मनोज सिंह", rating: 5, comment: "बारात में गाड़ी ले गए थे, गाड़ी बिल्कुल नई और विक्रम जी का व्यवहार शानदार।", date: "2026-12-26" },
      { id: "r10", userName: "संजीव वर्मा", rating: 5, comment: "देवघर तीर्थ यात्रा बहुत ही आरामदायक रही।", date: "2026-12-18" }
    ],
    driverPhoto: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80",
    badge: "शादी व वीआईपी स्पेशल",
    experience: "10 वर्ष अनुभव"
  },
  {
    id: "veh-08",
    driverName: "पंकज कुमार (Pankaj Kumar)",
    phone: "9122884400",
    whatsapp: "9122884400",
    vehicleType: "car7",
    vehicleName: "महिंद्रा बोलेरो न्यू (Mahindra Bolero Power+)",
    vehicleNumber: "BR-52-BL-2210",
    seatingCapacity: "7 Passengers (7 सीटर मजबूत गाड़ी)",
    baseLocation: "कटरा चौक, शेखपुरा",
    operationalRoutes: "शेखपुरा ग्रामीण, बरबीघा, नवादा, जमुई, मुंगेर, आपातकालीन सेवा",
    fareDetails: "₹14 प्रति किमी / दैनिक दर ₹3,000 + डीजल / पटना ₹3,500",
    isAvailable: true,
    verified: true,
    rating: 4.8,
    ratingCount: 39,
    reviews: [
      { id: "r11", userName: "गोपाल कुमार", rating: 5, comment: "ग्रामीण रास्तों के लिए सबसे मजबूत गाड़ी। बहुत भरोसेमंद।", date: "2026-12-24" }
    ],
    driverPhoto: "https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?auto=format&fit=crop&w=400&q=80",
    badge: "ग्रामीण व मजबूत राइड",
    experience: "6 वर्ष अनुभव"
  }
];


