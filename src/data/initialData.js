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
    to: "Patna (ISBT Bairiya)",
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
    droppingPoints: ["Fatuha Mor", "Zero Mile Patna", "ISBT Bairiya Patna"],
    amenities: ["AC", "Charging Port", "Pushback Seats", "Water Bottle"]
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
    amenities: ["Clean Seats", "Luggage Space"]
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
    amenities: ["Music System", "Fast Passenger"]
  },
  {
    id: "bus-04",
    name: "Rajdhani Connect (Air Conditioned)",
    busNumber: "BR-01-PK-9009",
    from: "Sheikhpura",
    to: "Patna (Meethapur / Gandhi Maidan)",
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
    droppingPoints: ["Fatuha", "Kumhrar Patna", "ISBT Patna", "Gandhi Maidan"],
    amenities: ["AC", "Mobile Charger", "Pushback Seats"]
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
    amenities: ["Budget Friendly", "Spacious"]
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
    amenities: ["AC", "Reading Lights", "Suspension Ride"]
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
    amenities: ["Frequent Connection"]
  },
  {
    id: "bus-08",
    name: "Patna Night Sleeper Express",
    busNumber: "BR-52-NS-8844",
    from: "Sheikhpura",
    to: "Patna",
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
    droppingPoints: ["Zero Mile Patna", "Kankarbagh", "Patna Jn Terminal"],
    amenities: ["AC Sleeper", "Blanket", "USB Charging", "Emergency SOS"]
  }
];

export const initialTrains = [
  {
    id: "trn-1",
    trainNumber: "13331",
    trainName: "Dhanbad - Patna Intercity Express",
    hindiName: "धनबाद - पटना इंटरसिटी एक्सप्रेस",
    fromStation: "Sheikhpura Jn (SHK)",
    toStation: "Patna Jn (PNBE)",
    depTime: "12:48 PM",
    arrTime: "04:30 PM",
    platform: "Platform 1",
    daysOfRun: "Daily (सभी दिन)",
    classes: "2S, CC",
    routeStops: ["Sheikhpura", "Kiul Jn", "Mokama", "Bakhtiyarpur", "Patna Saheb", "Patna Jn"]
  },
  {
    id: "trn-2",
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
    routeStops: ["Sheikhpura", "Kashichak", "Warsaliganj", "Nawada", "Tilaiya", "Wazirganj", "Gaya Jn"]
  },
  {
    id: "trn-3",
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
    routeStops: ["Sheikhpura", "Sirari", "Kiul Jn"]
  },
  {
    id: "trn-4",
    trainNumber: "18625",
    trainName: "Purnea Court - Hatia Express (via Kiul, Sheikhpura)",
    hindiName: "पूर्णिया कोर्ट - हटिया एक्सप्रेस",
    fromStation: "Sheikhpura Jn (SHK)",
    toStation: "Gaya / Ranchi (Hatia)",
    depTime: "09:55 AM",
    arrTime: "12:50 PM (Gaya) / 09:30 PM (Hatia)",
    platform: "Platform 1",
    daysOfRun: "Daily (प्रतिदिन)",
    classes: "SL, 3A, 2A, 2S",
    routeStops: ["Sheikhpura", "Nawada", "Gaya Jn", "Koderma", "Bokaro Steel City", "Ranchi", "Hatia"]
  },
  {
    id: "trn-5",
    trainNumber: "18626",
    trainName: "Hatia - Purnea Court Express",
    hindiName: "हटिया - पूर्णिया कोर्ट एक्सप्रेस",
    fromStation: "Sheikhpura Jn (SHK)",
    toStation: "Kiul / Saharsa / Purnea Court",
    depTime: "05:10 PM",
    arrTime: "06:15 PM (Kiul) / 10:45 PM (Saharsa)",
    platform: "Platform 2",
    daysOfRun: "Daily (प्रतिदिन)",
    classes: "SL, 3A, 2A, 2S",
    routeStops: ["Sheikhpura", "Kiul Jn", "Barauni Jn", "Khagaria", "Mansi", "Saharsa", "Purnea"]
  },
  {
    id: "trn-6",
    trainNumber: "13024",
    trainName: "Gaya - Howrah Express",
    hindiName: "गया - हावड़ा एक्सप्रेस",
    fromStation: "Sheikhpura Jn (SHK)",
    toStation: "Howrah (Kolkata)",
    depTime: "01:20 PM",
    arrTime: "03:50 AM (Next Day)",
    platform: "Platform 1",
    daysOfRun: "Daily",
    classes: "SL, 3A, 2A",
    routeStops: ["Sheikhpura", "Kiul Jn", "Bhagalpur", "Sahibganj", "Barharwa", "Rampurhat", "Barddhaman", "Howrah"]
  },
  {
    id: "trn-7",
    trainNumber: "03629",
    trainName: "Kiul - Sheikhpura - Nawada Local MEMU",
    hindiName: "किऊल - शेखपुरा - नवादा लोकल",
    fromStation: "Sheikhpura Jn (SHK)",
    toStation: "Nawada (NWD)",
    depTime: "06:45 AM",
    arrTime: "07:40 AM",
    platform: "Platform 2",
    daysOfRun: "Mon, Tue, Wed, Thu, Fri, Sat",
    classes: "Unreserved",
    routeStops: ["Sheikhpura", "Kashichak", "Warsaliganj", "Nawada"]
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
    verified: true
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
    verified: true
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
    verified: true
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
    verified: true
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
    verified: true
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
    verified: true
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
    verified: true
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
    verified: true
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
    verified: true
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
    verified: true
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
    verified: true
  },
  {
    id: "bld-3",
    name: "Md. Imran Alam",
    bloodGroup: "A+",
    phone: "9122334455",
    area: "Station Road, Sheikhpura",
    lastDonated: "3 months ago",
    availability: "Available (तत्काल उपलब्ध)",
    verified: true
  },
  {
    id: "bld-4",
    name: "Neha Singh",
    bloodGroup: "AB+",
    phone: "9934567890",
    area: "Barbigha Main Town",
    lastDonated: "6 months ago",
    availability: "Available (तत्काल उपलब्ध)",
    verified: true
  },
  {
    id: "bld-5",
    name: "Saurav Sinha (Universal Donor)",
    bloodGroup: "O-",
    phone: "9709876543",
    area: "Katra Bazar, Sheikhpura",
    lastDonated: "5 months ago",
    availability: "Emergency Only (आपातकाल में)",
    verified: true
  },
  {
    id: "bld-6",
    name: "Vikas Kumar Patel",
    bloodGroup: "B-",
    phone: "9631234567",
    area: "Bypass Road, Sheikhpura",
    lastDonated: "4 months ago",
    availability: "Available (तत्काल उपलब्ध)",
    verified: true
  },
  {
    id: "bld-7",
    name: "Pooja Kumari",
    bloodGroup: "A-",
    phone: "9470998811",
    area: "Near Sadar Hospital, Sheikhpura",
    lastDonated: "6 months ago",
    availability: "Available (तत्काल उपलब्ध)",
    verified: true
  },
  {
    id: "bld-8",
    name: "Deepak Kumar",
    bloodGroup: "AB-",
    phone: "9835001122",
    area: "Chewara Mor, Sheikhpura",
    lastDonated: "8 months ago",
    availability: "Emergency Only",
    verified: true
  }
];

export const initialNews = [
  {
    id: "news-01",
    headline: "शेखपुरा रेलवे स्टेशन पर 2 नए प्लेटफॉर्म और फुटओवर ब्रिज का निर्माण कार्य शुरू",
    englishTitle: "New Platforms & Foot-over Bridge Construction Underway at Sheikhpura Jn",
    category: "विकास / Infrastructure",
    date: "2026-12-27",
    author: "शेखपुरा ब्यूरो (City Bureau)",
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
    date: "2026-12-26",
    author: "राजेश कुमार (Citizen Reporter)",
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
    date: "2026-12-25",
    author: "स्वास्थ्य संवादाता",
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
    date: "2026-12-24",
    author: "किसान मंच शेखपुरा",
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
