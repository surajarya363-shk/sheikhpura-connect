import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { db, auth, isFirebaseConfigured } from '../services/firebase';
import { 
  collection, 
  getDocs, 
  doc, 
  setDoc, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  onSnapshot 
} from 'firebase/firestore';
import { 
  signInWithEmailAndPassword, 
  signOut, 
  onAuthStateChanged 
} from 'firebase/auth';
import { 
  initialBuses, 
  initialTrains, 
  initialDirectory, 
  initialBloodDonors, 
  initialNews, 
  initialBookings, 
  initialEmergencyContacts, 
  initialCityAlert,
  initialStudentsCorner,
  initialMandiBhav,
  initialUtilities,
  initialCommunityHelp,
  initialGoldSilverRates,
  initialBlockedNumbers,
  initialAppFeatures,
  initialSchoolsColleges,
  initialVehicles
} from '../data/initialData';
import { 
  fetchAutomatedNewsUpdates, 
  fetchSheikhpuraLiveWeather 
} from '../services/newsService';
import { translations } from '../translations/translations';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  // Navigation & UI state
  const [currentTab, setCurrentTab] = useState('home'); // home, buses, trains, directory, news, admin, ticket
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBusForBooking, setSelectedBusForBooking] = useState(null);
  const [activeTicket, setActiveTicket] = useState(null);
  const [showSOSModal, setShowSOSModal] = useState(false);
  const [toastMessage, setToastMessage] = useState(null);

  // Language state (Hindi / English)
  const [language, setLanguageState] = useState(() => {
    return localStorage.getItem('shk_lang') || 'hi';
  });

  const setLanguage = useCallback((lang) => {
    setLanguageState(lang);
    localStorage.setItem('shk_lang', lang);
  }, []);

  const toggleLanguage = useCallback(() => {
    const nextLang = language === 'hi' ? 'en' : 'hi';
    setLanguageState(nextLang);
    localStorage.setItem('shk_lang', nextLang);
  }, [language]);

  const t = useCallback((key) => {
    return translations[language]?.[key] || translations.hi?.[key] || key;
  }, [language]);

  // Core Data States
  const [buses, setBuses] = useState(() => {
    const saved = localStorage.getItem('shk_buses');
    return saved ? JSON.parse(saved) : initialBuses;
  });

  const [trains, setTrains] = useState(() => {
    const saved = localStorage.getItem('shk_trains');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const hasOldTrains = parsed.some(t => t.trainNumber === '13331' || t.trainNumber === '18625' || t.trainNumber === '18626');
        if (hasOldTrains) {
          return initialTrains;
        }
        return parsed.map(t => ({
          ...t,
          status: t.status || 'running',
          cancelledRoute: t.cancelledRoute || '',
          cancellationReason: t.cancellationReason || '',
          cancellationDate: t.cancellationDate || ''
        }));
      } catch {
        return initialTrains;
      }
    }
    return initialTrains;
  });

  const [directory, setDirectory] = useState(() => {
    const saved = localStorage.getItem('shk_directory');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return parsed.map(item => {
          const init = initialDirectory.find(d => d.id === item.id);
          return init ? { ...item, verified: init.verified } : item;
        });
      } catch {
        return initialDirectory;
      }
    }
    return initialDirectory;
  });

  const [bloodDonors, setBloodDonors] = useState(() => {
    const saved = localStorage.getItem('shk_blood_donors');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return parsed.map(item => {
          const init = initialBloodDonors.find(d => d.id === item.id);
          return init ? { ...item, verified: init.verified } : item;
        });
      } catch {
        return initialBloodDonors;
      }
    }
    return initialBloodDonors;
  });

  const [news, setNews] = useState(() => {
    try {
      const saved = localStorage.getItem('shk_news');
      if (saved) {
        const parsed = JSON.parse(saved);
        return parsed.map(item => ({
          ...item,
          publishedAt: item.publishedAt || (item.date ? `${item.date}T10:00:00Z` : new Date().toISOString()),
          sourceName: item.sourceName || (item.author ? `${item.author} (Local Desk)` : "Sheikhpura News Official (FB Page)"),
          sourceUrl: item.sourceUrl || "https://www.facebook.com/districtadmin.sheikhpura",
          isTrustedSource: item.isTrustedSource !== undefined ? item.isTrustedSource : true
        }));
      }
      return initialNews;
    } catch {
      return initialNews;
    }
  });

  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem('shk_bookings');
    return saved ? JSON.parse(saved) : initialBookings;
  });

  const [emergencyContacts, setEmergencyContacts] = useState(() => {
    const saved = localStorage.getItem('shk_emergency');
    return saved ? JSON.parse(saved) : initialEmergencyContacts;
  });

  const [cityAlert, setCityAlert] = useState(() => {
    const saved = localStorage.getItem('shk_city_alert');
    return saved ? JSON.parse(saved) : initialCityAlert;
  });

  const [studentsCorner, setStudentsCorner] = useState(() => {
    const saved = localStorage.getItem('shk_students_corner');
    return saved ? JSON.parse(saved) : initialStudentsCorner;
  });

  const [mandiBhav, setMandiBhav] = useState(() => {
    const saved = localStorage.getItem('shk_mandi_bhav');
    return saved ? JSON.parse(saved) : initialMandiBhav;
  });

  const [utilities, setUtilities] = useState(() => {
    const saved = localStorage.getItem('shk_utilities');
    return saved ? JSON.parse(saved) : initialUtilities;
  });

  const [communityHelp, setCommunityHelp] = useState(() => {
    try {
      const saved = localStorage.getItem('shk_community_help');
      if (saved) {
        const parsed = JSON.parse(saved);
        return parsed.map(item => ({
          ...item,
          publishedAt: item.publishedAt || (item.date ? `${item.date}T10:00:00Z` : new Date().toISOString())
        }));
      }
      return initialCommunityHelp;
    } catch {
      return initialCommunityHelp;
    }
  });

  const [goldSilverRates, setGoldSilverRates] = useState(() => {
    const saved = localStorage.getItem('shk_gold_silver_rates');
    return saved ? JSON.parse(saved) : initialGoldSilverRates;
  });

  const [blockedNumbers, setBlockedNumbers] = useState(() => {
    const saved = localStorage.getItem('shk_blocked_numbers');
    return saved ? JSON.parse(saved) : initialBlockedNumbers;
  });

  // Citizen Inaccuracy & Correction Reports State
  const initialWrongInfoReports = [
    {
      id: 'rep-01',
      entityType: 'Bus',
      entityId: 'bus-01',
      entityTitle: 'बाबा ट्रैवल्स (पटना)',
      issueType: 'रवानगी समय (Wrong Timing)',
      details: 'सुबह 6:00 AM के स्थान पर अब बस 6:15 AM पर खुलती है।',
      reporterPhone: '9835123456',
      reportedAt: '2026-12-29 08:30 AM',
      status: 'Pending'
    }
  ];

  const [wrongInfoReports, setWrongInfoReports] = useState(() => {
    try {
      const saved = localStorage.getItem('shk_wrong_info_reports');
      return saved ? JSON.parse(saved) : initialWrongInfoReports;
    } catch {
      return initialWrongInfoReports;
    }
  });

  useEffect(() => {
    localStorage.setItem('shk_wrong_info_reports', JSON.stringify(wrongInfoReports));
  }, [wrongInfoReports]);

  // App Features Visibility Configuration (Synced with Firestore app_config & localStorage)
  const [appFeatures, setAppFeatures] = useState(() => {
    try {
      const saved = localStorage.getItem('shk_app_features');
      return saved ? { ...initialAppFeatures, ...JSON.parse(saved) } : initialAppFeatures;
    } catch {
      return initialAppFeatures;
    }
  });

  useEffect(() => {
    localStorage.setItem('shk_app_features', JSON.stringify(appFeatures));
  }, [appFeatures]);

  // Schools & Colleges Directory State
  const [schoolsColleges, setSchoolsColleges] = useState(() => {
    try {
      const saved = localStorage.getItem('shk_schools_colleges');
      return saved ? JSON.parse(saved) : initialSchoolsColleges;
    } catch {
      return initialSchoolsColleges;
    }
  });

  useEffect(() => {
    localStorage.setItem('shk_schools_colleges', JSON.stringify(schoolsColleges));
  }, [schoolsColleges]);

  // Local Vehicles Directory State (E-Rickshaw, Auto, 5 & 7 Seater Cabs)
  const [vehicles, setVehicles] = useState(() => {
    try {
      const saved = localStorage.getItem('shk_vehicles');
      return saved ? JSON.parse(saved) : initialVehicles;
    } catch {
      return initialVehicles;
    }
  });

  useEffect(() => {
    localStorage.setItem('shk_vehicles', JSON.stringify(vehicles));
  }, [vehicles]);

  // Show Vehicle Ratings Control (Admin toggle)
  const [showVehicleRatings, setShowVehicleRatings] = useState(() => {
    try {
      const saved = localStorage.getItem('shk_show_vehicle_ratings');
      if (saved !== null) return JSON.parse(saved);
      return initialAppFeatures.showVehicleRatings ?? true;
    } catch {
      return true;
    }
  });

  useEffect(() => {
    localStorage.setItem('shk_show_vehicle_ratings', JSON.stringify(showVehicleRatings));
  }, [showVehicleRatings]);

  // Admin authentication state
  const [adminAuth, setAdminAuth] = useState(() => {
    const saved = localStorage.getItem('shk_admin_auth');
    return saved ? JSON.parse(saved) : { isAuthenticated: false, email: null, isDemo: false };
  });

  // Citizen User authentication state (for public passengers)
  const defaultRegisteredUsers = [
    {
      id: 'usr-1',
      name: 'राहुल कुमार (Rahul Kumar)',
      phone: '9835123456',
      email: 'rahul@sheikhpura.in',
      locality: 'चांदनी चौक, शेखपुरा',
      password: 'user123',
      role: 'citizen',
      joinedDate: '2026-11-20'
    },
    {
      id: 'usr-2',
      name: 'प्रिया शर्मा (Priya Sharma)',
      phone: '9430112233',
      email: 'priya@sheikhpura.in',
      locality: 'बरबीघा बस स्टैंड',
      password: 'user123',
      role: 'citizen',
      joinedDate: '2026-12-05'
    }
  ];

  const [registeredUsers, setRegisteredUsers] = useState(() => {
    const saved = localStorage.getItem('shk_registered_users');
    return saved ? JSON.parse(saved) : defaultRegisteredUsers;
  });

  const [userAuth, setUserAuth] = useState(() => {
    const saved = localStorage.getItem('shk_user_auth');
    return saved ? JSON.parse(saved) : { isLoggedIn: false, user: null };
  });

  const [showUserAuthModal, setShowUserAuthModal] = useState(false);
  const [showUserProfileModal, setShowUserProfileModal] = useState(false);

  // Founder, Creator & Ownership Information
  const defaultFounderInfo = {
    name: "सूरज कुमार (Suraj Kumar)",
    role: "Founder & Lead Architect (संस्थापक एवं मुख्य निर्माता)",
    tagline: "परिकल्पना, विचार एवं सम्पूर्ण निर्माण: सूरज कुमार",
    location: "शेखपुरा, बिहार (Sheikhpura, Bihar)",
    email: "surajarya363@gmail.com",
    phone: "+91 6201558789",
    website: "https://sheikhpuraconnect.web.app",
    portfolioUrl: "https://surajkumar.in",
    whatsapp: "916201558789",
    bio: "शेखपुरा के नागरिकों, दूर-दराज के यात्रियों, मरीजों और स्थानीय दुकानदारों को एक ही आधुनिक डिजिटल मंच पर जोड़ने के उद्देश्य से इस स्मार्ट सिटी और बस बुकिंग प्लेटफॉर्म की सम्पूर्ण परिकल्पना और निर्माण सूरज कुमार द्वारा किया गया है। यह शेखपुरा जिले का अपना आत्मनिर्भर डिजिटल नवाचार है।",
    version: "v2.5.0 Pro (Official Release)",
    copyrightYear: "2026",
    copyrightOwner: "Suraj Kumar",
    socialLinks: {
      website: "https://sheikhpuraconnect.web.app",
      portfolio: "https://surajkumar.in",
      github: "https://github.com",
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
      instagram: "https://instagram.com"
    }
  };

  const [founderInfo, setFounderInfo] = useState(() => {
    const saved = localStorage.getItem('shk_founder_info');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.name?.includes('सूरज आर्य') || parsed.whatsapp === '919835123456') {
          return defaultFounderInfo;
        }
        return parsed;
      } catch {
        return defaultFounderInfo;
      }
    }
    return defaultFounderInfo;
  });

  const [showAboutModal, setShowAboutModal] = useState(false);

  // Assert Admin privileges for master database write operations
  const assertAdminPrivilege = (actionName = "यह क्रिया") => {
    if (!adminAuth.isAuthenticated) {
      const errorMsg = `🔒 अनधिकृत प्रयास: ${actionName} केवल अधिकृत एडमिन द्वारा ही किया जा सकता है। आम नागरिक केवल टिकट बुक और समाचार रिपोर्ट कर सकते हैं।`;
      showToast(errorMsg, "error");
      throw new Error(errorMsg);
    }
  };

  const [firebaseStatus, setFirebaseStatus] = useState({
    configured: isFirebaseConfigured,
    connected: false,
    syncing: false,
    error: null
  });

  // --- AUTOMATIONS STATE ---
  const [autoNewsEnabled, setAutoNewsEnabled] = useState(() => {
    const saved = localStorage.getItem('shk_auto_news');
    return saved !== null ? JSON.parse(saved) : true;
  });

  const [autoSeatResetEnabled, setAutoSeatResetEnabled] = useState(() => {
    const saved = localStorage.getItem('shk_auto_seat_reset');
    return saved !== null ? JSON.parse(saved) : true;
  });

  const [isAutoSyncingNews, setIsAutoSyncingNews] = useState(false);
  const [lastNewsSyncTime, setLastNewsSyncTime] = useState(() => {
    return localStorage.getItem('shk_last_news_sync') || 'Just now';
  });

  // User Saved News / Bookmarks (Stored in localStorage, no login required)
  const [savedNewsIds, setSavedNewsIds] = useState(() => {
    try {
      const saved = localStorage.getItem('shk_saved_news_ids');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const toggleSaveNews = (newsId) => {
    setSavedNewsIds(prev => {
      const exists = prev.includes(newsId);
      const next = exists ? prev.filter(id => id !== newsId) : [...prev, newsId];
      localStorage.setItem('shk_saved_news_ids', JSON.stringify(next));
      showToast(exists ? "खबर सेव सूची से हटाई गई" : "खबर सुरक्षित सहेजी गई (Saved)!", "info");
      return next;
    });
  };

  const isNewsSaved = (newsId) => savedNewsIds.includes(newsId);

  // External RSS / Facebook Feeds Management
  const [rssFeeds, setRssFeeds] = useState(() => {
    try {
      const saved = localStorage.getItem('shk_rss_feeds');
      if (saved) return JSON.parse(saved);
    } catch {}
    return [
      {
        id: "feed-google-news",
        name: "Google News Sheikhpura (दैनिक भास्कर / प्रभात खबर / लाइव हिंदुस्तान)",
        url: "https://news.google.com/rss/search?q=Sheikhpura+Bihar&hl=hi&gl=IN&ceid=IN:hi",
        active: true,
        type: "google_news"
      },
      {
        id: "feed-fb-dist-admin",
        name: "District Administration Sheikhpura (Official Facebook Page)",
        url: "https://openrss.org/facebook/districtadmin.sheikhpura",
        active: true,
        type: "facebook_rss"
      },
      {
        id: "feed-fb-shk-live",
        name: "Sheikhpura Live News (Verified Facebook Page)",
        url: "https://openrss.org/facebook/sheikhpuralivenews",
        active: false,
        type: "facebook_rss"
      }
    ];
  });

  useEffect(() => {
    localStorage.setItem('shk_rss_feeds', JSON.stringify(rssFeeds));
  }, [rssFeeds]);

  // Auto Bullion Rates Sync State
  const [autoBullionEnabled, setAutoBullionEnabled] = useState(() => {
    try {
      const saved = localStorage.getItem('shk_auto_bullion');
      return saved !== null ? JSON.parse(saved) : true;
    } catch {
      return true;
    }
  });

  useEffect(() => {
    localStorage.setItem('shk_auto_bullion', JSON.stringify(autoBullionEnabled));
  }, [autoBullionEnabled]);

  const [isSyncingBullion, setIsSyncingBullion] = useState(false);

  // Train Settings (e.g. optional Indian Railways / NTES API key)
  const [trainSettings, setTrainSettings] = useState(() => {
    try {
      const saved = localStorage.getItem('shk_train_settings');
      return saved ? JSON.parse(saved) : { apiKey: '' };
    } catch {
      return { apiKey: '' };
    }
  });

  useEffect(() => {
    localStorage.setItem('shk_train_settings', JSON.stringify(trainSettings));
  }, [trainSettings]);

  const [liveWeather, setLiveWeather] = useState({
    temp: 24,
    windSpeed: 8,
    condition: "साफ आसमान (Clear)",
    isAdvisoryNeeded: false,
    advisoryMsg: "",
    updatedAt: "ताज़ा"
  });

  // Show temporary toast notification
  const showToast = (message, type = 'success') => {
    setToastMessage({ message, type });
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  // Sync to localStorage as fallback and offline cache
  useEffect(() => {
    localStorage.setItem('shk_buses', JSON.stringify(buses));
  }, [buses]);

  useEffect(() => {
    localStorage.setItem('shk_trains', JSON.stringify(trains));
  }, [trains]);

  useEffect(() => {
    localStorage.setItem('shk_directory', JSON.stringify(directory));
  }, [directory]);

  useEffect(() => {
    localStorage.setItem('shk_blood_donors', JSON.stringify(bloodDonors));
  }, [bloodDonors]);

  useEffect(() => {
    localStorage.setItem('shk_news', JSON.stringify(news));
  }, [news]);

  useEffect(() => {
    localStorage.setItem('shk_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('shk_emergency', JSON.stringify(emergencyContacts));
  }, [emergencyContacts]);

  useEffect(() => {
    localStorage.setItem('shk_city_alert', JSON.stringify(cityAlert));
  }, [cityAlert]);

  useEffect(() => {
    localStorage.setItem('shk_admin_auth', JSON.stringify(adminAuth));
  }, [adminAuth]);

  useEffect(() => {
    localStorage.setItem('shk_user_auth', JSON.stringify(userAuth));
  }, [userAuth]);

  useEffect(() => {
    localStorage.setItem('shk_registered_users', JSON.stringify(registeredUsers));
  }, [registeredUsers]);

  useEffect(() => {
    localStorage.setItem('shk_auto_news', JSON.stringify(autoNewsEnabled));
  }, [autoNewsEnabled]);

  useEffect(() => {
    localStorage.setItem('shk_auto_seat_reset', JSON.stringify(autoSeatResetEnabled));
  }, [autoSeatResetEnabled]);

  useEffect(() => {
    localStorage.setItem('shk_founder_info', JSON.stringify(founderInfo));
  }, [founderInfo]);

  useEffect(() => {
    localStorage.setItem('shk_students_corner', JSON.stringify(studentsCorner));
  }, [studentsCorner]);

  useEffect(() => {
    localStorage.setItem('shk_mandi_bhav', JSON.stringify(mandiBhav));
  }, [mandiBhav]);

  useEffect(() => {
    localStorage.setItem('shk_utilities', JSON.stringify(utilities));
  }, [utilities]);

  useEffect(() => {
    localStorage.setItem('shk_community_help', JSON.stringify(communityHelp));
  }, [communityHelp]);

  useEffect(() => {
    localStorage.setItem('shk_gold_silver_rates', JSON.stringify(goldSilverRates));
  }, [goldSilverRates]);

  useEffect(() => {
    localStorage.setItem('shk_blocked_numbers', JSON.stringify(blockedNumbers));
  }, [blockedNumbers]);

  // --- AUTOMATION 1: DAILY MIDNIGHT BUS SEATS RESET ---
  useEffect(() => {
    const todayStr = new Date().toISOString().split('T')[0];
    const lastReset = localStorage.getItem('shk_last_seat_reset_date');

    if (autoSeatResetEnabled && lastReset && lastReset !== todayStr) {
      console.log("🤖 Auto-Automation: Daily midnight seat reset executing for:", todayStr);
      setBuses(prev => prev.map(b => ({ ...b, bookedSeats: [] })));
      localStorage.setItem('shk_last_seat_reset_date', todayStr);
      showToast("📅 ऑटो-रीसेट: नई तारीख शुरू होने पर सभी बसों की सीटें स्वतः खाली कर दी गई हैं!", "info");
    } else if (!lastReset) {
      localStorage.setItem('shk_last_seat_reset_date', todayStr);
    }
  }, [autoSeatResetEnabled]);

  // --- AUTOMATION 2: LIVE WEATHER & ADVISORY SYNC ---
  const refreshLiveWeather = useCallback(async (autoApplyAlert = false) => {
    try {
      const data = await fetchSheikhpuraLiveWeather();
      setLiveWeather(data);

      if (autoApplyAlert && data.isAdvisoryNeeded && data.advisoryMsg) {
        const weatherAlert = {
          id: `weather-alert-${Date.now()}`,
          active: true,
          priority: 'high',
          title: `मौसम चेतावनी (${data.condition} • ${data.temp}°C)`,
          message: data.advisoryMsg,
          issuedAt: new Date().toLocaleString(),
          issuedBy: "मौसम विज्ञान केंद्र एवं आपदा प्रबंधन विभाग, शेखपुरा",
          isWeatherAlert: true,
          createdAt: Date.now()
        };
        setCityAlert(weatherAlert);
        if (isFirebaseConfigured && db) {
          setDoc(doc(db, "settings", "cityAlert"), weatherAlert);
        }
        showToast("⚡ मौसम चेतावनी अलर्ट स्वतः लागू किया गया!", "info");
      } else if (!data.isAdvisoryNeeded) {
        // Auto-expire weather alert if current conditions are clear and normal
        setCityAlert(prev => {
          if (prev && (prev.isWeatherAlert || prev.title?.includes('मौसम') || prev.title?.includes('कोहरा') || prev.message?.includes('कोहरा'))) {
            return { ...prev, active: false };
          }
          return prev;
        });
      }
      return data;
    } catch (err) {
      console.warn("Weather sync error:", err);
    }
  }, []);

  // --- AUTOMATION 3: AUTOMATED LOCAL NEWS FETCHER WITH AUTO-REMOVE SYNC ---
  const autoFetchNewsNow = useCallback(async (isManualTrigger = false) => {
    setIsAutoSyncingNews(true);
    try {
      const result = await fetchAutomatedNewsUpdates(news, rssFeeds);
      let addedCount = 0;
      let removedCount = 0;

      if (result.newItems && result.newItems.length > 0) {
        setNews(prev => [...result.newItems, ...prev]);
        addedCount = result.newItems.length;

        if (isFirebaseConfigured && db) {
          for (const item of result.newItems) {
            try {
              await setDoc(doc(db, "news", item.id), item);
            } catch (err) {
              console.warn("Firestore auto news push failed:", err);
            }
          }
        }
      }

      // AUTO-REMOVE SYNC LOGIC:
      // If a post was deleted/removed from the source RSS or Facebook feed, automatically delete it from app
      if (result.itemsToRemove && result.itemsToRemove.length > 0) {
        const removeSet = new Set(result.itemsToRemove);
        setNews(prev => prev.filter(n => !removeSet.has(n.id)));
        removedCount = result.itemsToRemove.length;

        if (isFirebaseConfigured && db) {
          for (const remId of result.itemsToRemove) {
            try {
              await deleteDoc(doc(db, "news", remId));
            } catch (err) {
              console.warn("Firestore auto-remove item failed:", err);
            }
          }
        }
      }

      const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      setLastNewsSyncTime(timeNow);
      localStorage.setItem('shk_last_news_sync', timeNow);

      if (isManualTrigger) {
        if (addedCount > 0 || removedCount > 0) {
          showToast(`⚡ सिंक पूर्ण: ${addedCount} नई खबरें जोड़ी गईं, ${removedCount} पुरानी खबरें स्वतः हटाई गईं।`, "success");
        } else {
          showToast("आपकी सभी खबरें पहले से नवीनतम एवं सिंक हैं!", "info");
        }
      }
    } catch (err) {
      console.warn("Auto news error:", err);
      if (isManualTrigger) {
        showToast("समाचार अपडेट करने में समस्या: " + err.message, "error");
      }
    } finally {
      setIsAutoSyncingNews(false);
    }
  }, [news, rssFeeds]);

  // --- AUTOMATION 4: AUTO-UPDATING GOLD & SILVER BULLION RATES ---
  const syncBullionRatesNow = useCallback(async (isManualTrigger = false) => {
    setIsSyncingBullion(true);
    try {
      const res = await fetch('/api/sync-rates');
      if (res.ok) {
        const data = await res.json();
        if (data.success && data.rates) {
          setGoldSilverRates(data.rates);
          localStorage.setItem('shk_gold_silver_rates', JSON.stringify(data.rates));

          if (isFirebaseConfigured && db) {
            try {
              await setDoc(doc(db, "settings", "goldSilverRates"), data.rates);
            } catch (e) {
              console.warn("Firestore goldSilverRates sync failed:", e.message);
            }
          }

          if (isManualTrigger) {
            showToast("सोना एवं चांदी के लाइव भाव सफलतापूर्वक अपडेट हुए!", "success");
          }
          return data.rates;
        }
      }
    } catch (err) {
      console.warn("syncBullionRatesNow error:", err);
      if (isManualTrigger) {
        showToast("लाइव भाव फेच करने में समस्या आई, कृपया मैनुअल सहेजें।", "error");
      }
    } finally {
      setIsSyncingBullion(false);
    }
    return null;
  }, []);

  // Initial auto weather check
  useEffect(() => {
    refreshLiveWeather(true);
  }, [refreshLiveWeather]);

  // Firebase Realtime Listener setup if configured
  useEffect(() => {
    if (!isFirebaseConfigured || !db) return;

    setFirebaseStatus(prev => ({ ...prev, syncing: true }));

    try {
      const unsubAlert = onSnapshot(doc(db, "settings", "cityAlert"), (docSnap) => {
        if (docSnap.exists()) {
          setCityAlert(docSnap.data());
        }
      }, (err) => console.log("Firebase alert sync:", err.message));

      const unsubBuses = onSnapshot(collection(db, "buses"), (snapshot) => {
        if (!snapshot.empty) {
          const list = [];
          snapshot.forEach(d => list.push({ id: d.id, ...d.data() }));
          setBuses(list);
          setFirebaseStatus(prev => ({ ...prev, connected: true, syncing: false }));
        }
      }, (err) => console.log("Firebase buses sync:", err.message));

      const unsubNews = onSnapshot(collection(db, "news"), (snapshot) => {
        if (!snapshot.empty) {
          const list = [];
          snapshot.forEach(d => list.push({ id: d.id, ...d.data() }));
          setNews(list);
        }
      }, (err) => console.log("Firebase news sync:", err.message));

      const unsubBookings = onSnapshot(collection(db, "bookings"), (snapshot) => {
        if (!snapshot.empty) {
          const list = [];
          snapshot.forEach(d => list.push({ id: d.id, ...d.data() }));
          setBookings(list);
        }
      }, (err) => console.log("Firebase bookings sync:", err.message));

      const unsubConfig = onSnapshot(doc(db, "settings", "app_config"), (docSnap) => {
        if (docSnap.exists()) {
          setAppFeatures(prev => ({ ...prev, ...docSnap.data() }));
        }
      }, (err) => console.log("Firebase app_config sync:", err.message));

      const unsubSchools = onSnapshot(collection(db, "schools"), (snapshot) => {
        if (!snapshot.empty) {
          const list = [];
          snapshot.forEach(d => list.push({ id: d.id, ...d.data() }));
          setSchoolsColleges(list);
        }
      }, (err) => console.log("Firebase schools sync:", err.message));

      let unsubAuth = () => {};
      if (auth) {
        unsubAuth = onAuthStateChanged(auth, (user) => {
          if (user) {
            setAdminAuth({ isAuthenticated: true, email: user.email, isDemo: false });
          }
        });
      }

      return () => {
        unsubAlert();
        unsubBuses();
        unsubNews();
        unsubBookings();
        unsubConfig();
        unsubSchools();
        unsubAuth();
      };
    } catch (e) {
      console.warn("Firebase listener error:", e);
      setFirebaseStatus(prev => ({ ...prev, connected: false, error: e.message, syncing: false }));
    }
  }, []);

  // --- Bus & Seat Operations ---
  const addBus = async (busData) => {
    assertAdminPrivilege("बस जोड़ना");
    const newBus = {
      ...busData,
      id: busData.id || `bus-${Date.now()}`,
      bookedSeats: busData.bookedSeats || []
    };

    setBuses(prev => [newBus, ...prev]);

    if (isFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, "buses", newBus.id), newBus);
      } catch (err) {
        console.error("Firestore addBus error:", err);
      }
    }
    showToast("बस सफलतापूर्वक जोड़ी गई! (Bus Added)", "success");
    return newBus;
  };

  const updateBus = async (busId, updatedData) => {
    assertAdminPrivilege("बस विवरण अपडेट करना");
    setBuses(prev => prev.map(b => b.id === busId ? { ...b, ...updatedData } : b));

    if (isFirebaseConfigured && db) {
      try {
        await updateDoc(doc(db, "buses", busId), updatedData);
      } catch (err) {
        console.error("Firestore updateBus error:", err);
      }
    }
    showToast("बस विवरण अपडेट हुआ! (Bus Updated)", "success");
  };

  const deleteBus = async (busId) => {
    assertAdminPrivilege("बस हटाना");
    setBuses(prev => prev.filter(b => b.id !== busId));

    if (isFirebaseConfigured && db) {
      try {
        await deleteDoc(doc(db, "buses", busId));
      } catch (err) {
        console.error("Firestore deleteBus error:", err);
      }
    }
    showToast("बस सूची से हटा दी गई। (Bus Deleted)", "info");
  };

  const resetBusSeats = async (busId) => {
    assertAdminPrivilege("सीटें रीसेट करना");
    setBuses(prev => prev.map(b => b.id === busId ? { ...b, bookedSeats: [] } : b));

    if (isFirebaseConfigured && db) {
      try {
        await updateDoc(doc(db, "buses", busId), { bookedSeats: [] });
      } catch (err) {
        console.error("Firestore resetSeats error:", err);
      }
    }
    showToast("सीटें रीसेट कर दी गईं! (All seats now available)", "success");
  };

  const resetAllBusSeats = async () => {
    assertAdminPrivilege("सभी बस सीटें रीसेट करना");
    setBuses(prev => prev.map(b => ({ ...b, bookedSeats: [] })));
    if (isFirebaseConfigured && db) {
      for (const b of buses) {
        await updateDoc(doc(db, "buses", b.id), { bookedSeats: [] });
      }
    }
    showToast("सभी बसों की सीटें रीसेट कर दी गईं!", "success");
  };

  const toggleSeatBlock = async (busId, seatNumber) => {
    assertAdminPrivilege("सीट ब्लॉक / अनब्लॉक करना");
    const targetBus = buses.find(b => b.id === busId);
    if (!targetBus) return;

    const booked = targetBus.bookedSeats || [];
    const isAlreadyBooked = booked.includes(seatNumber);
    const updatedSeats = isAlreadyBooked 
      ? booked.filter(s => s !== seatNumber) 
      : [...booked, seatNumber];

    setBuses(prev => prev.map(b => b.id === busId ? { ...b, bookedSeats: updatedSeats } : b));

    if (isFirebaseConfigured && db) {
      try {
        await updateDoc(doc(db, "buses", busId), { bookedSeats: updatedSeats });
      } catch (err) {
        console.error("Firestore toggleSeatBlock error:", err);
      }
    }
    showToast(`सीट नं. ${seatNumber} ${isAlreadyBooked ? 'अनब्लॉक (उपलब्ध)' : 'ब्लॉक (काउंटर सीट)'} कर दी गई!`, "info");
  };

  const duplicateBus = async (busId) => {
    assertAdminPrivilege("बस शेड्यूल डुप्लिकेट करना");
    const original = buses.find(b => b.id === busId);
    if (!original) return;

    const cloned = {
      ...original,
      id: `bus-${Date.now()}`,
      name: `${original.name} (कॉपी)`,
      bookedSeats: []
    };

    setBuses(prev => [cloned, ...prev]);

    if (isFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, "buses", cloned.id), cloned);
      } catch (err) {
        console.error("Firestore duplicateBus error:", err);
      }
    }
    showToast(`बस "${cloned.name}" का शेड्यूल डुप्लिकेट तैयार हो गया!`, "success");
    return cloned;
  };

  const isNumberBlocked = (phone) => {
    if (!phone) return false;
    const clean = phone.replace(/[^0-9]/g, '').slice(-10);
    return (blockedNumbers || []).some(b => {
      const bClean = (b.phone || '').replace(/[^0-9]/g, '').slice(-10);
      return bClean && clean && bClean === clean;
    });
  };

  const addBlockedNumber = (phone, reason) => {
    assertAdminPrivilege("नंबर ब्लॉक करना");
    const clean = (phone || '').replace(/[^0-9]/g, '').slice(-10);
    if (clean.length < 10) {
      throw new Error("कृपया 10 अंकों का वैध मोबाइल नंबर दर्ज करें।");
    }
    if (isNumberBlocked(clean)) {
      throw new Error("यह नंबर पहले से ब्लॉक सूची में है।");
    }

    const newBlocked = {
      id: `blk-${Date.now()}`,
      phone: clean,
      reason: reason?.trim() || "स्पैम गतिविधि एवं फेक रिक्वेस्ट",
      blockedAt: new Date().toISOString().split('T')[0]
    };

    setBlockedNumbers(prev => [newBlocked, ...prev]);
    showToast(`नंबर +91 ${clean} ब्लॉक सूची में जोड़ दिया गया!`, "success");
    return newBlocked;
  };

  const removeBlockedNumber = (idOrPhone) => {
    assertAdminPrivilege("नंबर अनब्लॉक करना");
    setBlockedNumbers(prev => prev.filter(b => b.id !== idOrPhone && b.phone !== idOrPhone));
    showToast("नंबर अनब्लॉक कर दिया गया।", "info");
  };

  // --- Citizen Inaccuracy & Correction Reporting ---
  const submitWrongInfoReport = async ({ entityType, entityId, entityTitle, issueType, details, reporterPhone }) => {
    if (reporterPhone && isNumberBlocked(reporterPhone)) {
      throw new Error("⚠️ आपका मोबाइल नंबर ब्लॉक सूची में है।");
    }
    const newReport = {
      id: `rep-${Date.now()}`,
      entityType: entityType || 'General',
      entityId: entityId || '',
      entityTitle: entityTitle || 'सामान्य सुधार',
      issueType: issueType || 'जानकारी त्रुटि',
      details: (details || '').trim(),
      reporterPhone: (reporterPhone || '').trim(),
      reportedAt: new Date().toLocaleString('hi-IN', { timeZone: 'Asia/Kolkata' }),
      status: 'Pending'
    };

    setWrongInfoReports(prev => [newReport, ...prev]);

    if (isFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, "reports", newReport.id), newReport);
      } catch (err) {
        console.warn("Firestore save report error:", err);
      }
    }
    showToast("सुझाव दर्ज कर लिया गया है। धन्यवाद!", "success");
    return newReport;
  };

  const resolveWrongInfoReport = async (reportId) => {
    assertAdminPrivilege("रिपोर्ट सुलझाना");
    setWrongInfoReports(prev => prev.map(r => r.id === reportId ? { ...r, status: 'Resolved' } : r));
    if (isFirebaseConfigured && db) {
      try {
        await updateDoc(doc(db, "reports", reportId), { status: 'Resolved' });
      } catch (err) {
        console.warn("Firestore resolve report error:", err);
      }
    }
    showToast("रिपोर्ट को सुलझा लिया गया मार्क किया गया!", "info");
  };

  const deleteWrongInfoReport = async (reportId) => {
    assertAdminPrivilege("रिपोर्ट हटाना");
    setWrongInfoReports(prev => prev.filter(r => r.id !== reportId));
    if (isFirebaseConfigured && db) {
      try {
        await deleteDoc(doc(db, "reports", reportId));
      } catch (err) {
        console.warn("Firestore delete report error:", err);
      }
    }
    showToast("रिपोर्ट हटा दी गई!", "info");
  };

  // --- Seat Booking Flow ---
  const createBooking = async ({ busId, seats, passengerName, passengerPhone, boardingPoint, paymentMode, journeyDate }) => {
    if (isNumberBlocked(passengerPhone)) {
      throw new Error("⚠️ आपका मोबाइल नंबर ब्लॉक सूची में है। कृपया सहायता हेतु एडमिन से संपर्क करें।");
    }

    const bus = buses.find(b => b.id === busId);
    if (!bus) throw new Error("Bus not found");

    const overlap = seats.filter(s => (bus.bookedSeats || []).includes(s));
    if (overlap.length > 0) {
      throw new Error(`Seat(s) ${overlap.join(', ')} already booked! Please select other seats.`);
    }

    const bookingId = `SHK-BK-${Math.floor(1000 + Math.random() * 9000)}`;
    const totalAmount = seats.length * bus.price;

    const newBooking = {
      id: bookingId,
      userId: (userAuth.isLoggedIn && userAuth.user) ? userAuth.user.id : null,
      bookedBy: (userAuth.isLoggedIn && userAuth.user) ? userAuth.user.name : passengerName,
      busId: bus.id,
      busName: bus.name,
      busNumber: bus.busNumber,
      from: bus.from,
      to: bus.to,
      departureTime: bus.departureTime,
      journeyDate: journeyDate || new Date().toISOString().split('T')[0],
      seats,
      passengerName,
      passengerPhone,
      boardingPoint: boardingPoint || bus.boardingPoints?.[0] || 'Sheikhpura Bus Stand',
      totalAmount,
      status: 'Confirmed',
      bookedAt: new Date().toISOString(),
      paymentMode: paymentMode || 'UPI / QR Code',
      operatorPhone: bus.operatorPhone || '9430123456'
    };

    const updatedBookedSeats = [...(bus.bookedSeats || []), ...seats];
    setBuses(prev => prev.map(b => b.id === busId ? { ...b, bookedSeats: updatedBookedSeats } : b));
    setBookings(prev => [newBooking, ...prev]);
    setActiveTicket(newBooking);

    try {
      const mySaved = JSON.parse(localStorage.getItem('shk_my_tickets') || '[]');
      localStorage.setItem('shk_my_tickets', JSON.stringify([newBooking, ...mySaved]));
    } catch (e) {
      console.warn("Saving ticket locally:", e);
    }

    if (isFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, "bookings", newBooking.id), newBooking);
        await updateDoc(doc(db, "buses", busId), { bookedSeats: updatedBookedSeats });
      } catch (err) {
        console.error("Firestore booking error:", err);
      }
    }

    showToast(`बुकिंग सफल! टिकट ID: ${bookingId}`, "success");
    return newBooking;
  };

  const updateBookingStatus = async (bookingId, status) => {
    assertAdminPrivilege("बुकिंग स्थिति बदलना");
    setBookings(prev => prev.map(bk => bk.id === bookingId ? { ...bk, status } : bk));

    if (isFirebaseConfigured && db) {
      try {
        await updateDoc(doc(db, "bookings", bookingId), { status });
      } catch (err) {
        console.error("Firestore update booking error:", err);
      }
    }
    showToast(`बुकिंग स्थिति बदली गई: ${status}`, "info");
  };

  const cancelBooking = async (bookingId) => {
    const booking = bookings.find(b => b.id === bookingId);
    if (!booking) return;

    // Security check: non-admin can only cancel their own booking
    if (!adminAuth.isAuthenticated) {
      if (userAuth.isLoggedIn && userAuth.user) {
        if (booking.userId && booking.userId !== userAuth.user.id && booking.passengerPhone !== userAuth.user.phone) {
          showToast("🔒 सुरक्षा: आप केवल अपना खुद का टिकट रद्द कर सकते हैं।", "error");
          return;
        }
      }
    }

    setBuses(prev => prev.map(b => {
      if (b.id === booking.busId) {
        const remaining = (b.bookedSeats || []).filter(s => !booking.seats.includes(s));
        return { ...b, bookedSeats: remaining };
      }
      return b;
    }));

    setBookings(prev => prev.map(b => b.id === bookingId ? { ...b, status: 'Cancelled' } : b));

    // Also update in locally stored user tickets
    try {
      const mySaved = JSON.parse(localStorage.getItem('shk_my_tickets') || '[]');
      const updatedSaved = mySaved.map(bk => bk.id === bookingId ? { ...bk, status: 'Cancelled' } : bk);
      localStorage.setItem('shk_my_tickets', JSON.stringify(updatedSaved));
    } catch (e) {
      console.warn("Update local ticket:", e);
    }

    if (isFirebaseConfigured && db) {
      try {
        await updateDoc(doc(db, "bookings", bookingId), { status: 'Cancelled' });
        const targetBus = buses.find(b => b.id === booking.busId);
        if (targetBus) {
          const remaining = (targetBus.bookedSeats || []).filter(s => !booking.seats.includes(s));
          await updateDoc(doc(db, "buses", booking.busId), { bookedSeats: remaining });
        }
      } catch (err) {
        console.error("Firestore cancel booking error:", err);
      }
    }
    showToast("बुकिंग रद्द कर दी गई। सीटें पुनः उपलब्ध हैं।", "info");
  };

  // --- Train Operations ---
  const addTrain = async (trainData) => {
    assertAdminPrivilege("ट्रेन जोड़ना");
    const newTrain = {
      ...trainData,
      id: trainData.id || `trn-${Date.now()}`
    };
    setTrains(prev => [newTrain, ...prev]);

    if (isFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, "trains", newTrain.id), newTrain);
      } catch (err) {
        console.error("Firestore addTrain error:", err);
      }
    }
    showToast("ट्रेन शेड्यूल जोड़ा गया!", "success");
  };

  const deleteTrain = async (trainId) => {
    assertAdminPrivilege("ट्रेन हटाना");
    setTrains(prev => prev.filter(t => t.id !== trainId));
    if (isFirebaseConfigured && db) {
      try {
        await deleteDoc(doc(db, "trains", trainId));
      } catch (err) {
        console.error("Firestore deleteTrain error:", err);
      }
    }
    showToast("ट्रेन शेड्यूल हटा दिया गया।", "info");
  };

  const updateTrainStatus = async (trainId, status, cancelledRoute = '', cancellationReason = '', cancellationDate = '') => {
    assertAdminPrivilege("ट्रेन स्थिति बदलना");
    const updated = trains.map(t => {
      if (t.id === trainId) {
        return {
          ...t,
          status,
          cancelledRoute: status === 'cancelled' ? (cancelledRoute || 'किऊल - शेखपुरा - गया रेलखंड पर रद्द') : '',
          cancellationReason: status === 'cancelled' ? (cancellationReason || 'सुरक्षा एवं तकनीकी कारण') : '',
          cancellationDate: status === 'cancelled' ? (cancellationDate || 'आज') : ''
        };
      }
      return t;
    });

    setTrains(updated);
    localStorage.setItem('shk_trains', JSON.stringify(updated));

    if (isFirebaseConfigured && db) {
      try {
        const target = updated.find(t => t.id === trainId);
        if (target) {
          await setDoc(doc(db, "trains", trainId), target);
        }
      } catch (err) {
        console.error("Firestore updateTrainStatus error:", err);
      }
    }

    showToast(status === 'cancelled' ? "ट्रेन को 'आज रद्द' चिह्नित किया गया।" : "ट्रेन स्थिति 'सामान्य परिचालन' सहेजी गई।", "info");
  };

  const updateTrain = async (trainId, trainData) => {
    assertAdminPrivilege("ट्रेन संपादन");
    const updated = trains.map(t => t.id === trainId ? { ...t, ...trainData } : t);
    setTrains(updated);
    localStorage.setItem('shk_trains', JSON.stringify(updated));

    if (isFirebaseConfigured && db) {
      try {
        const target = updated.find(t => t.id === trainId);
        if (target) {
          await setDoc(doc(db, "trains", trainId), target);
        }
      } catch (err) {
        console.error("Firestore updateTrain error:", err);
      }
    }
    showToast("ट्रेन विवरण अपडेट किया गया!", "success");
  };

  const saveTrainSettings = async (settings) => {
    assertAdminPrivilege("ट्रेन सेटिंग्स सहेजना");
    setTrainSettings(settings);
    localStorage.setItem('shk_train_settings', JSON.stringify(settings));
    if (isFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, "settings", "trainSettings"), settings);
      } catch (e) {
        console.warn("Firestore saveTrainSettings:", e.message);
      }
    }
    showToast("रेलवे API सेटिंग्स सहेजी गईं!", "success");
  };

  // --- RSS & Facebook Feeds Management ---
  const addRssFeed = (feed) => {
    assertAdminPrivilege("RSS फीड जोड़ना");
    const newFeed = {
      ...feed,
      id: feed.id || `feed-${Date.now()}`,
      active: feed.active !== false
    };
    setRssFeeds(prev => {
      const updated = [...prev, newFeed];
      localStorage.setItem('shk_rss_feeds', JSON.stringify(updated));
      return updated;
    });
    showToast("नया RSS फीड जोड़ा गया!", "success");
  };

  const deleteRssFeed = (feedId) => {
    assertAdminPrivilege("RSS फीड हटाना");
    setRssFeeds(prev => {
      const updated = prev.filter(f => f.id !== feedId);
      localStorage.setItem('shk_rss_feeds', JSON.stringify(updated));
      return updated;
    });
    showToast("RSS फीड हटाया गया।", "info");
  };

  const toggleRssFeed = (feedId) => {
    assertAdminPrivilege("RSS फीड सक्रिय/निष्क्रिय");
    setRssFeeds(prev => {
      const updated = prev.map(f => f.id === feedId ? { ...f, active: !f.active } : f);
      localStorage.setItem('shk_rss_feeds', JSON.stringify(updated));
      return updated;
    });
  };

  // --- Directory & Blood Donors Operations ---
  const addDirectoryItem = async (item) => {
    assertAdminPrivilege("डायरेक्टरी जोड़ना");
    const newItem = {
      ...item,
      id: item.id || `dir-${Date.now()}`
    };
    setDirectory(prev => [newItem, ...prev]);

    if (isFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, "directory", newItem.id), newItem);
      } catch (err) {
        console.error("Firestore addDirectory error:", err);
      }
    }
    showToast("डायरेक्टरी संपर्क जोड़ा गया!", "success");
  };

  const deleteDirectoryItem = async (itemId) => {
    assertAdminPrivilege("डायरेक्टरी आइटम हटाना");
    setDirectory(prev => prev.filter(d => d.id !== itemId));
    if (isFirebaseConfigured && db) {
      try {
        await deleteDoc(doc(db, "directory", itemId));
      } catch (err) {
        console.error("Firestore deleteDirectory error:", err);
      }
    }
    showToast("डायरेक्टरी संपर्क हटाया गया।", "info");
  };

  const toggleDirectoryFeatured = async (itemId) => {
    assertAdminPrivilege("डायरेक्टरी प्रमुख (Featured) स्थिति बदलना");
    let nextStatus = false;
    setDirectory(prev => prev.map(d => {
      if (d.id === itemId) {
        nextStatus = !d.featured;
        return { ...d, featured: nextStatus };
      }
      return d;
    }));

    if (isFirebaseConfigured && db) {
      try {
        await updateDoc(doc(db, "directory", itemId), { featured: nextStatus });
      } catch (err) {
        console.error("Firestore toggleDirectoryFeatured error:", err);
      }
    }
    showToast(nextStatus ? "व्यवसाय को Featured (प्रमुख) चिन्हित किया गया!" : "Featured स्थिति हटाई गई।", "info");
  };

  const toggleDirectoryVerified = async (itemId) => {
    assertAdminPrivilege("डायरेक्टरी सत्यापन स्थिति बदलना");
    let nextStatus = false;
    setDirectory(prev => prev.map(d => {
      if (d.id === itemId) {
        nextStatus = !d.verified;
        return { ...d, verified: nextStatus };
      }
      return d;
    }));

    if (isFirebaseConfigured && db) {
      try {
        await updateDoc(doc(db, "directory", itemId), { verified: nextStatus });
      } catch (err) {
        console.error("Firestore toggleDirectoryVerified error:", err);
      }
    }
    showToast(nextStatus ? "व्यवसाय को Verified (प्रमाणित) किया गया!" : "सत्यापन हटाया गया।", "info");
  };

  const addBloodDonor = async (donor) => {
    // If admin is logged in, mark as officially verified, otherwise citizen volunteer
    const isOfficialAdmin = adminAuth.isAuthenticated;
    const newDonor = {
      ...donor,
      id: donor.id || `bld-${Date.now()}`,
      verified: isOfficialAdmin,
      isSelfRegistered: !isOfficialAdmin
    };
    setBloodDonors(prev => [newDonor, ...prev]);

    if (isFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, "bloodDonors", newDonor.id), newDonor);
      } catch (err) {
        console.error("Firestore addBloodDonor error:", err);
      }
    }
    showToast("रक्तदाता के रूप में पंजीकरण सफल! इस नेक कार्य के लिए धन्यवाद!", "success");
    return newDonor;
  };

  const deleteBloodDonor = async (donorId) => {
    assertAdminPrivilege("ब्लड डोनर हटाना");
    setBloodDonors(prev => prev.filter(d => d.id !== donorId));
    if (isFirebaseConfigured && db) {
      try {
        await deleteDoc(doc(db, "bloodDonors", donorId));
      } catch (err) {
        console.error("Firestore deleteBloodDonor error:", err);
      }
    }
    showToast("रक्तदाता विवरण हटाया गया।", "info");
  };

  // --- Emergency Contacts Operations ---
  const addEmergencyContact = async (contact) => {
    assertAdminPrivilege("इमरजेंसी संपर्क जोड़ना");
    const newC = { ...contact, id: contact.id || `em-${Date.now()}` };
    setEmergencyContacts(prev => [newC, ...prev]);
    if (isFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, "emergency", newC.id), newC);
      } catch (err) {
        console.error("Firestore addEmergency error:", err);
      }
    }
    showToast("आपातकालीन नंबर जोड़ा गया!", "success");
  };

  const deleteEmergencyContact = async (id) => {
    assertAdminPrivilege("इमरजेंसी संपर्क हटाना");
    setEmergencyContacts(prev => prev.filter(c => c.id !== id));
    if (isFirebaseConfigured && db) {
      try {
        await deleteDoc(doc(db, "emergency", id));
      } catch (err) {
        console.error("Firestore deleteEmergency error:", err);
      }
    }
    showToast("आपातकालीन नंबर हटाया गया।", "info");
  };

  // --- News & Citizen Reporting Operations ---
  const submitCitizenNews = async (reportData) => {
    if (reportData.authorPhone && isNumberBlocked(reportData.authorPhone)) {
      throw new Error("⚠️ आपका मोबाइल नंबर ब्लॉक सूची में है। सहायता हेतु एडमिन से संपर्क करें।");
    }

    const now = new Date();
    const newReport = {
      ...reportData,
      id: `rep-${Date.now()}`,
      status: 'pending',
      date: now.toISOString().split('T')[0],
      publishedAt: now.toISOString(),
      sourceName: reportData.sourceName?.trim() || `${reportData.author || "Citizen Reporter"} (नागरिक रिपोर्ट)`,
      sourceUrl: reportData.sourceUrl?.trim() || "",
      isTrustedSource: Boolean(reportData.isTrustedSource),
      likes: 0
    };
    setNews(prev => [newReport, ...prev]);

    if (isFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, "news", newReport.id), newReport);
      } catch (err) {
        console.error("Firestore submitNews error:", err);
      }
    }
    showToast("समाचार / रिपोर्ट सफलतापूर्वक भेजी गई! एडमिन समीक्षा के बाद प्रकाशित होगी।", "success");
    return newReport;
  };

  const publishNewsDirect = async (newsItem) => {
    assertAdminPrivilege("सीधा समाचार प्रकाशित करना");
    const now = new Date();
    const directNews = {
      ...newsItem,
      id: newsItem.id || `news-${Date.now()}`,
      status: 'approved',
      date: newsItem.date || now.toISOString().split('T')[0],
      publishedAt: newsItem.publishedAt || now.toISOString(),
      sourceName: newsItem.sourceName?.trim() || "District Administration Sheikhpura (Official Facebook Page)",
      sourceUrl: newsItem.sourceUrl?.trim() || "https://www.facebook.com/districtadmin.sheikhpura",
      isTrustedSource: newsItem.isTrustedSource !== undefined ? Boolean(newsItem.isTrustedSource) : true,
      likes: newsItem.likes || 0
    };
    setNews(prev => [directNews, ...prev]);

    if (isFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, "news", directNews.id), directNews);
      } catch (err) {
        console.error("Firestore publishNews error:", err);
      }
    }
    showToast("समाचार तुरंत प्रकाशित हुआ!", "success");
  };

  const approveNews = async (newsId) => {
    assertAdminPrivilege("समाचार स्वीकृत करना");
    setNews(prev => prev.map(n => n.id === newsId ? { ...n, status: 'approved' } : n));
    if (isFirebaseConfigured && db) {
      try {
        await updateDoc(doc(db, "news", newsId), { status: 'approved' });
      } catch (err) {
        console.error("Firestore approveNews error:", err);
      }
    }
    showToast("समाचार स्वीकृत एवं प्रकाशित कर दिया गया!", "success");
  };

  const rejectNews = async (newsId) => {
    assertAdminPrivilege("समाचार अस्वीकृत करना");
    setNews(prev => prev.map(n => n.id === newsId ? { ...n, status: 'rejected' } : n));
    if (isFirebaseConfigured && db) {
      try {
        await updateDoc(doc(db, "news", newsId), { status: 'rejected' });
      } catch (err) {
        console.error("Firestore rejectNews error:", err);
      }
    }
    showToast("समाचार अस्वीकृत (Rejected) कर दिया गया।", "info");
  };

  const deleteNews = async (newsId) => {
    assertAdminPrivilege("समाचार हटाना");
    setNews(prev => prev.filter(n => n.id !== newsId));
    if (isFirebaseConfigured && db) {
      try {
        await deleteDoc(doc(db, "news", newsId));
      } catch (err) {
        console.error("Firestore deleteNews error:", err);
      }
    }
    showToast("समाचार हटा दिया गया।", "info");
  };

  // --- City Alert Operations ---
  const updateCityAlert = async (alertData) => {
    assertAdminPrivilege("शहर अलर्ट बैनर अपडेट करना");
    setCityAlert(alertData);
    if (isFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, "settings", "cityAlert"), alertData);
      } catch (err) {
        console.error("Firestore updateCityAlert error:", err);
      }
    }
    showToast("शहर अलर्ट बैनर अपडेट कर दिया गया!", "success");
  };

  // --- Founder & App Branding Operations ---
  const updateFounderInfo = async (newInfo) => {
    assertAdminPrivilege("संस्थापक एवं ऐप ब्रांडिंग अपडेट");
    setFounderInfo(newInfo);
    localStorage.setItem('shk_founder_info', JSON.stringify(newInfo));
    if (isFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, "settings", "founderInfo"), newInfo);
      } catch (err) {
        console.error("Firestore updateFounderInfo error:", err);
      }
    }
    showToast("संस्थापक एवं वेबसाइट जानकारी सफलतापूर्वक अपडेट हो गई!", "success");
  };

  // --- Students Corner Operations ---
  const addStudentItem = async (section, item) => {
    assertAdminPrivilege("छात्र कॉर्नर में नया विवरण जोड़ना");
    const newItem = {
      ...item,
      id: item.id || `stu-${section}-${Date.now()}`
    };
    setStudentsCorner(prev => ({
      ...prev,
      [section]: [newItem, ...(prev[section] || [])]
    }));
    showToast("छात्र कॉर्नर में प्रविष्टि जोड़ी गई!", "success");
    return newItem;
  };

  const updateStudentItem = async (section, id, updatedData) => {
    assertAdminPrivilege("छात्र कॉर्नर प्रविष्टि अपडेट करना");
    setStudentsCorner(prev => ({
      ...prev,
      [section]: (prev[section] || []).map(item => item.id === id ? { ...item, ...updatedData } : item)
    }));
    showToast("छात्र कॉर्नर प्रविष्टि अपडेट कर दी गई!", "success");
  };

  const deleteStudentItem = async (section, id) => {
    assertAdminPrivilege("छात्र कॉर्नर प्रविष्टि हटाना");
    setStudentsCorner(prev => ({
      ...prev,
      [section]: (prev[section] || []).filter(item => item.id !== id)
    }));
    showToast("प्रविष्टि हटा दी गई।", "info");
  };

  // --- Mandi Bhav Operations ---
  const updateMandiRate = async (itemId, newRate, newTrend, newNote) => {
    assertAdminPrivilege("मंडी भाव अपडेट करना");
    const now = new Date();
    const timeStr = now.toLocaleDateString('hi-IN', { day: 'numeric', month: 'long', year: 'numeric' }) + 
      ", " + now.toLocaleTimeString('hi-IN', { hour: '2-digit', minute: '2-digit' });
    
    setMandiBhav(prev => ({
      ...prev,
      lastUpdated: `आज का ताज़ा भाव • ${timeStr}`,
      items: prev.items.map(it => it.id === itemId ? {
        ...it,
        rate: Number(newRate),
        trend: newTrend || it.trend,
        note: newNote !== undefined ? newNote : it.note
      } : it)
    }));
    showToast("मंडी भाव दर अपडेट कर दी गई!", "success");
  };

  const addMandiItem = async (item) => {
    assertAdminPrivilege("नया मंडी भाव जोड़ना");
    const newItem = {
      ...item,
      id: item.id || `mb-${Date.now()}`,
      rate: Number(item.rate)
    };
    setMandiBhav(prev => ({
      ...prev,
      items: [...prev.items, newItem]
    }));
    showToast("नया उत्पाद मंडी भाव में जोड़ा गया!", "success");
  };

  const deleteMandiItem = async (itemId) => {
    assertAdminPrivilege("मंडी भाव उत्पाद हटाना");
    setMandiBhav(prev => ({
      ...prev,
      items: prev.items.filter(it => it.id !== itemId)
    }));
    showToast("मंडी उत्पाद हटा दिया गया।", "info");
  };

  const updateMandiTimestamp = async (newTimestamp) => {
    assertAdminPrivilege("मंडी समय अपडेट करना");
    setMandiBhav(prev => ({
      ...prev,
      lastUpdated: newTimestamp || `आज का ताज़ा भाव • ${new Date().toLocaleTimeString('hi-IN')}`
    }));
    showToast("मंडी समय ताज़ा किया गया!", "success");
  };

  const updateMandiAllRates = async (newItems, newTimestamp) => {
    assertAdminPrivilege("सभी मंडी भाव एक साथ सेव करना");
    const now = new Date();
    const timeStr = newTimestamp || (`आज का ताज़ा भाव • ${now.toLocaleDateString('hi-IN', { day: 'numeric', month: 'long', year: 'numeric' })}, ${now.toLocaleTimeString('hi-IN', { hour: '2-digit', minute: '2-digit' })}`);
    setMandiBhav(prev => ({
      ...prev,
      lastUpdated: timeStr,
      items: newItems.map(it => ({ ...it, rate: Number(it.rate) }))
    }));
    showToast("सभी 12+ मंडी दरें सफलतापूर्वक एक साथ सेव हो गईं!", "success");
  };

  // --- Gold & Silver Bullion Rates Operations ---
  const updateGoldSilverRate = async (itemId, newRate, newTrend, newChange, newNote) => {
    assertAdminPrivilege("सोना/चांदी दर अपडेट करना");
    const now = new Date();
    const timeStr = now.toLocaleDateString('hi-IN', { day: 'numeric', month: 'long', year: 'numeric' }) + 
      ", " + now.toLocaleTimeString('hi-IN', { hour: '2-digit', minute: '2-digit' });
    
    setGoldSilverRates(prev => ({
      ...prev,
      lastUpdated: `आज का ताज़ा भाव • ${timeStr}`,
      items: prev.items.map(it => it.id === itemId ? {
        ...it,
        rate: Number(newRate),
        trend: newTrend || it.trend,
        change: newChange !== undefined ? newChange : it.change,
        note: newNote !== undefined ? newNote : it.note
      } : it)
    }));
    showToast("सर्राफा दर अपडेट हो गई!", "success");
  };

  const updateGoldSilverAllRates = async (newItems, newTimestamp) => {
    assertAdminPrivilege("सभी सोना-चांदी भाव सेव करना");
    const now = new Date();
    const timeStr = newTimestamp || (`आज का ताज़ा भाव • ${now.toLocaleDateString('hi-IN', { day: 'numeric', month: 'long', year: 'numeric' })}, ${now.toLocaleTimeString('hi-IN', { hour: '2-digit', minute: '2-digit' })}`);
    setGoldSilverRates(prev => ({
      ...prev,
      lastUpdated: timeStr,
      items: newItems.map(it => ({ ...it, rate: Number(it.rate) }))
    }));
    showToast("सोना एवं चांदी के सभी भाव सफलतापूर्वक सेव हो गए!", "success");
  };

  const updateGoldSilverTimestamp = async (newTimestamp) => {
    assertAdminPrivilege("सर्राफा भाव समय अपडेट करना");
    setGoldSilverRates(prev => ({
      ...prev,
      lastUpdated: newTimestamp || `आज का ताज़ा भाव • ${new Date().toLocaleTimeString('hi-IN')}`
    }));
    showToast("सर्राफा समय अपडेट हो गया!", "success");
  };

  // --- Utilities Operations ---
  const updateUtilityItem = async (category, id, updatedData) => {
    assertAdminPrivilege("उपयोगिता संपर्क अपडेट करना");
    setUtilities(prev => ({
      ...prev,
      [category]: (prev[category] || []).map(item => item.id === id ? { ...item, ...updatedData } : item)
    }));
    showToast("उपयोगिता संपर्क अपडेट हो गया!", "success");
  };

  const addUtilityItem = async (category, item) => {
    assertAdminPrivilege("नया उपयोगिता संपर्क जोड़ना");
    const newItem = {
      ...item,
      id: item.id || `util-${Date.now()}`
    };
    setUtilities(prev => ({
      ...prev,
      [category]: [...(prev[category] || []), newItem]
    }));
    showToast("नया उपयोगिता संपर्क जोड़ा गया!", "success");
  };

  const deleteUtilityItem = async (category, id) => {
    assertAdminPrivilege("उपयोगिता संपर्क हटाना");
    setUtilities(prev => ({
      ...prev,
      [category]: (prev[category] || []).filter(item => item.id !== id)
    }));
    showToast("संपर्क हटा दिया गया।", "info");
  };

  // --- Community Help (Khoya-Paya) Operations ---
  const submitHelpAlert = async (alertData) => {
    if (!alertData.title?.trim() || !alertData.description?.trim()) {
      throw new Error("शीर्षक और विवरण आवश्यक है।");
    }
    if (!alertData.contactName?.trim() || !alertData.contactPhone?.trim()) {
      throw new Error("कृपया आपका नाम और 10 अंकों का मोबाइल नंबर अवश्य दर्ज करें।");
    }
    if (isNumberBlocked(alertData.contactPhone)) {
      throw new Error("⚠️ आपका मोबाइल नंबर ब्लॉक सूची में है। कृपया सहायता हेतु एडमिन से संपर्क करें।");
    }

    const now = new Date();
    const newAlert = {
      id: `help-${Date.now()}`,
      title: alertData.title.trim(),
      category: alertData.category || 'lost',
      status: adminAuth.isAuthenticated ? 'approved' : 'pending',
      description: alertData.description.trim(),
      contactName: alertData.contactName.trim(),
      contactPhone: alertData.contactPhone.trim(),
      location: alertData.location?.trim() || 'शेखपुरा',
      date: now.toISOString().split('T')[0],
      publishedAt: now.toISOString(),
      imageUrl: alertData.imageUrl || '',
      reward: alertData.reward?.trim() || '',
      urgent: alertData.category === 'urgent_blood' || Boolean(alertData.urgent)
    };

    setCommunityHelp(prev => [newAlert, ...prev]);

    if (adminAuth.isAuthenticated) {
      showToast("सूचना तुरंत प्रकाशित कर दी गई!", "success");
    } else {
      showToast("आपकी सूचना दर्ज हो गई है! एडमिन द्वारा सत्यापन के बाद यह सार्वजनिक बोर्ड पर दिखेगी।", "info");
    }
    return newAlert;
  };

  const approveHelpAlert = async (alertId) => {
    assertAdminPrivilege("सूचना स्वीकृत करना");
    setCommunityHelp(prev => prev.map(a => a.id === alertId ? { ...a, status: 'approved' } : a));
    showToast("सूचना सार्वजनिक बोर्ड पर प्रकाशित कर दी गई!", "success");
  };

  const rejectHelpAlert = async (alertId) => {
    assertAdminPrivilege("सूचना अस्वीकृत करना");
    setCommunityHelp(prev => prev.map(a => a.id === alertId ? { ...a, status: 'rejected' } : a));
    showToast("सूचना अस्वीकृत (Rejected) कर दी गई।", "info");
  };

  const deleteHelpAlert = async (alertId) => {
    assertAdminPrivilege("सूचना हटाना");
    setCommunityHelp(prev => prev.filter(a => a.id !== alertId));
    showToast("सूचना हटा दी गई।", "info");
  };

  // --- App Features Visibility Manager (Firestore & Local) ---
  const toggleAppFeature = async (featureKey) => {
    assertAdminPrivilege("ऐप फ़ीचर दृश्यता नियंत्रण");
    const updatedFeatures = {
      ...appFeatures,
      [featureKey]: !appFeatures[featureKey]
    };
    setAppFeatures(updatedFeatures);
    localStorage.setItem('shk_app_features', JSON.stringify(updatedFeatures));

    if (isFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, "settings", "app_config"), updatedFeatures);
      } catch (err) {
        console.warn("Firestore app_config sync warning:", err.message);
      }
    }
    showToast(`फ़ीचर स्थिति: ${updatedFeatures[featureKey] ? 'चालू (Visible)' : 'छिपाया गया (Hidden)'}`, 'success');
  };

  const updateAllAppFeatures = async (newFeaturesObj) => {
    assertAdminPrivilege("सभी ऐप फ़ीचर सेटिंग्स सुरक्षित करना");
    setAppFeatures(newFeaturesObj);
    localStorage.setItem('shk_app_features', JSON.stringify(newFeaturesObj));

    if (isFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, "settings", "app_config"), newFeaturesObj);
      } catch (err) {
        console.warn("Firestore app_config sync warning:", err.message);
      }
    }
    showToast("सभी फ़ीचर सेटिंग्स सफलतापूर्वक सुरक्षित की गईं!", 'success');
  };

  // --- School & College Directory Operations ---
  const addSchoolCollege = async (item) => {
    assertAdminPrivilege("नया स्कूल/कॉलेज जोड़ना");
    const newId = `sch-${Date.now()}`;
    const newItem = {
      ...item,
      id: item.id || newId,
      admissionStatus: item.admissionStatus || 'open',
      facilities: Array.isArray(item.facilities) 
        ? item.facilities 
        : typeof item.facilities === 'string'
        ? item.facilities.split(',').map(f => f.trim()).filter(Boolean)
        : []
    };
    const updated = [newItem, ...schoolsColleges];
    setSchoolsColleges(updated);
    localStorage.setItem('shk_schools_colleges', JSON.stringify(updated));

    if (isFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, "schools", newItem.id), newItem);
      } catch (err) {
        console.warn("Firestore school add warning:", err.message);
      }
    }
    showToast("नया स्कूल/कॉलेज सफलतापूर्वक जोड़ा गया!", 'success');
    return newItem;
  };

  const updateSchoolCollege = async (id, updatedData) => {
    assertAdminPrivilege("स्कूल/कॉलेज विवरण अपडेट करना");
    const updated = schoolsColleges.map(s => {
      if (s.id === id) {
        return {
          ...s,
          ...updatedData,
          facilities: Array.isArray(updatedData.facilities) 
            ? updatedData.facilities 
            : typeof updatedData.facilities === 'string'
            ? updatedData.facilities.split(',').map(f => f.trim()).filter(Boolean)
            : s.facilities
        };
      }
      return s;
    });
    setSchoolsColleges(updated);
    localStorage.setItem('shk_schools_colleges', JSON.stringify(updated));

    if (isFirebaseConfigured && db) {
      try {
        await updateDoc(doc(db, "schools", id), updatedData);
      } catch (err) {
        console.warn("Firestore school update warning:", err.message);
      }
    }
    showToast("संस्थान विवरण सफलतापूर्वक अपडेट किया गया!", 'success');
  };

  const deleteSchoolCollege = async (id) => {
    assertAdminPrivilege("स्कूल/कॉलेज हटाना");
    const updated = schoolsColleges.filter(s => s.id !== id);
    setSchoolsColleges(updated);
    localStorage.setItem('shk_schools_colleges', JSON.stringify(updated));

    if (isFirebaseConfigured && db) {
      try {
        await deleteDoc(doc(db, "schools", id));
      } catch (err) {
        console.warn("Firestore school delete warning:", err.message);
      }
    }
    showToast("संस्थान हटा दिया गया।", 'info');
  };

  const toggleAdmissionStatus = async (id) => {
    assertAdminPrivilege("नामांकन स्थिति बदलना");
    let nextStatus = 'open';
    const updated = schoolsColleges.map(s => {
      if (s.id === id) {
        nextStatus = s.admissionStatus === 'open' ? 'closed' : 'open';
        return { ...s, admissionStatus: nextStatus };
      }
      return s;
    });
    setSchoolsColleges(updated);
    localStorage.setItem('shk_schools_colleges', JSON.stringify(updated));

    if (isFirebaseConfigured && db) {
      try {
        await updateDoc(doc(db, "schools", id), { admissionStatus: nextStatus });
      } catch (err) {
        console.warn("Firestore admission toggle warning:", err.message);
      }
    }
    showToast(`नामांकन स्थिति: ${nextStatus === 'open' ? 'Admissions Open (चालू)' : 'Admissions Closed (बंद)'}`, 'success');
  };

  // --- Local Vehicles Directory Operations (E-Rickshaw, Auto, 5-Seater & 7-Seater Cabs) ---
  const addVehicle = async (vehicleData) => {
    assertAdminPrivilege("नया वाहन/गाड़ी जोड़ना");
    const newId = `veh-${Date.now()}`;
    const newVehicle = {
      ...vehicleData,
      id: vehicleData.id || newId,
      rating: Number(vehicleData.rating) || 5.0,
      ratingCount: Number(vehicleData.ratingCount) || 1,
      reviews: vehicleData.reviews || [],
      isAvailable: vehicleData.isAvailable !== undefined ? Boolean(vehicleData.isAvailable) : true,
      verified: vehicleData.verified !== undefined ? Boolean(vehicleData.verified) : true
    };
    const updated = [newVehicle, ...vehicles];
    setVehicles(updated);
    localStorage.setItem('shk_vehicles', JSON.stringify(updated));

    if (isFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, "vehicles", newVehicle.id), newVehicle);
      } catch (err) {
        console.warn("Firestore vehicle add warning:", err.message);
      }
    }
    showToast("नया वाहन/ड्राइवर सफलतापूर्वक जोड़ा गया!", 'success');
    return newVehicle;
  };

  const updateVehicle = async (id, updatedData) => {
    assertAdminPrivilege("वाहन विवरण अपडेट करना");
    const updated = vehicles.map(v => v.id === id ? { ...v, ...updatedData } : v);
    setVehicles(updated);
    localStorage.setItem('shk_vehicles', JSON.stringify(updated));

    if (isFirebaseConfigured && db) {
      try {
        await updateDoc(doc(db, "vehicles", id), updatedData);
      } catch (err) {
        console.warn("Firestore vehicle update warning:", err.message);
      }
    }
    showToast("वाहन विवरण सफलतापूर्वक अपडेट हुआ!", 'success');
  };

  const deleteVehicle = async (id) => {
    assertAdminPrivilege("वाहन हटाना");
    const updated = vehicles.filter(v => v.id !== id);
    setVehicles(updated);
    localStorage.setItem('shk_vehicles', JSON.stringify(updated));

    if (isFirebaseConfigured && db) {
      try {
        await deleteDoc(doc(db, "vehicles", id));
      } catch (err) {
        console.warn("Firestore vehicle delete warning:", err.message);
      }
    }
    showToast("वाहन हटा दिया गया।", 'info');
  };

  const toggleVehicleAvailability = async (id) => {
    let nextStatus = true;
    const updated = vehicles.map(v => {
      if (v.id === id) {
        nextStatus = !v.isAvailable;
        return { ...v, isAvailable: nextStatus };
      }
      return v;
    });
    setVehicles(updated);
    localStorage.setItem('shk_vehicles', JSON.stringify(updated));

    if (isFirebaseConfigured && db) {
      try {
        await updateDoc(doc(db, "vehicles", id), { isAvailable: nextStatus });
      } catch (err) {
        console.warn("Firestore vehicle availability toggle error:", err);
      }
    }
    showToast(nextStatus ? "गाड़ी उपलब्ध (On Duty) चिह्नित की गई।" : "गाड़ी व्यस्त / अनअवेलेबल चिह्नित की गई।", 'info');
  };

  const toggleVehicleVerified = async (id) => {
    assertAdminPrivilege("सत्यापन स्थिति बदलना");
    let nextStatus = true;
    const updated = vehicles.map(v => {
      if (v.id === id) {
        nextStatus = !v.verified;
        return { ...v, verified: nextStatus };
      }
      return v;
    });
    setVehicles(updated);
    localStorage.setItem('shk_vehicles', JSON.stringify(updated));

    if (isFirebaseConfigured && db) {
      try {
        await updateDoc(doc(db, "vehicles", id), { verified: nextStatus });
      } catch (err) {
        console.warn("Firestore vehicle verified toggle error:", err);
      }
    }
    showToast(nextStatus ? "ड्राइवर को सत्यापित (Verified) किया गया।" : "सत्यापन हटाया गया।", 'info');
  };

  // User Rating & Review Submission
  const rateVehicle = async (vehicleId, { rating, comment, userName, userPhone }) => {
    const numRating = Number(rating);
    if (isNaN(numRating) || numRating < 1 || numRating > 5) {
      throw new Error("कृपया 1 से 5 स्टार के बीच रेटिंग चुनें।");
    }

    let updatedVehicle = null;
    const updated = vehicles.map(v => {
      if (v.id === vehicleId) {
        const curCount = Number(v.ratingCount) || 0;
        const curRating = Number(v.rating) || 5.0;
        const newCount = curCount + 1;
        const newAvg = Number(((curRating * curCount + numRating) / newCount).toFixed(1));
        const newReview = {
          id: `rev-${Date.now()}`,
          userName: userName?.trim() || 'शेखपुरा यात्री',
          userPhone: userPhone?.trim() || '',
          rating: numRating,
          comment: comment?.trim() || (numRating >= 4 ? 'समय पर पहुंचे और बहुत सुरक्षित ड्राइविंग की।' : 'सवारी सेवा ली गई।'),
          date: new Date().toISOString().split('T')[0]
        };
        const newReviews = [newReview, ...(v.reviews || [])];

        updatedVehicle = {
          ...v,
          rating: newAvg,
          ratingCount: newCount,
          reviews: newReviews
        };
        return updatedVehicle;
      }
      return v;
    });

    setVehicles(updated);
    localStorage.setItem('shk_vehicles', JSON.stringify(updated));

    if (isFirebaseConfigured && db && updatedVehicle) {
      try {
        await updateDoc(doc(db, "vehicles", vehicleId), {
          rating: updatedVehicle.rating,
          ratingCount: updatedVehicle.ratingCount,
          reviews: updatedVehicle.reviews
        });
      } catch (err) {
        console.warn("Firestore rateVehicle sync warning:", err);
      }
    }

    showToast("धन्यवाद! आपकी रेटिंग एवं समीक्षा सफलतापूर्वक दर्ज हो गई।", 'success');
    return updatedVehicle;
  };

  // Admin Rating Visibility Control
  const toggleShowVehicleRatings = async (explicitVal) => {
    assertAdminPrivilege("रेटिंग दृश्यता नियंत्रण");
    const nextVal = typeof explicitVal === 'boolean' ? explicitVal : !showVehicleRatings;
    setShowVehicleRatings(nextVal);
    localStorage.setItem('shk_show_vehicle_ratings', JSON.stringify(nextVal));

    const updatedFeatures = {
      ...appFeatures,
      showVehicleRatings: nextVal
    };
    setAppFeatures(updatedFeatures);
    localStorage.setItem('shk_app_features', JSON.stringify(updatedFeatures));

    if (isFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, "settings", "app_config"), updatedFeatures);
      } catch (err) {
        console.warn("Firestore showVehicleRatings sync warning:", err);
      }
    }
    showToast(nextVal ? "वाहनों की रेटिंग अब उपयोगकर्ताओं को दिखेगी (ON)।" : "वाहनों की रेटिंग अब उपयोगकर्ताओं से छिपाई गई (OFF)।", 'success');
  };

  // --- Bulk Import Engine ---
  const bulkImport = async (type, items) => {
    assertAdminPrivilege("डेटा बल्क आयात");
    if (!Array.isArray(items) || items.length === 0) {
      throw new Error("Invalid or empty data array provided for bulk import");
    }

    if (type === 'buses') {
      const formatted = items.map((b, i) => ({
        id: b.id || `bus-imp-${Date.now()}-${i}`,
        name: b.name || "Express Bus",
        busNumber: b.busNumber || "BR-52-T-0000",
        from: b.from || "Sheikhpura",
        to: b.to || "Patna",
        departureTime: b.departureTime || "08:00 AM",
        arrivalTime: b.arrivalTime || "11:30 AM",
        duration: b.duration || "3h 30m",
        busType: b.busType || "Non-AC Seater",
        price: Number(b.price) || 150,
        totalSeats: Number(b.totalSeats) || 36,
        bookedSeats: Array.isArray(b.bookedSeats) ? b.bookedSeats : [],
        operatorName: b.operatorName || "Sheikhpura Express",
        operatorPhone: b.operatorPhone || "9430123456",
        boardingPoints: b.boardingPoints ? (Array.isArray(b.boardingPoints) ? b.boardingPoints : [b.boardingPoints]) : ["Sheikhpura Bus Stand"],
        droppingPoints: b.droppingPoints ? (Array.isArray(b.droppingPoints) ? b.droppingPoints : [b.droppingPoints]) : ["Main Stand"]
      }));
      setBuses(prev => [...formatted, ...prev]);
      if (isFirebaseConfigured && db) {
        for (const item of formatted) {
          await setDoc(doc(db, "buses", item.id), item);
        }
      }
      showToast(`${formatted.length} बसें सफलतापूर्वक आयात (Import) की गईं!`, "success");
    } else if (type === 'trains') {
      const formatted = items.map((t, i) => ({
        id: t.id || `trn-imp-${Date.now()}-${i}`,
        trainNumber: String(t.trainNumber || "00000"),
        trainName: t.trainName || "Special Express",
        hindiName: t.hindiName || t.trainName || "स्पेशल एक्सप्रेस",
        fromStation: t.fromStation || "Sheikhpura Jn (SHK)",
        toStation: t.toStation || "Kiul Jn (KIUL)",
        depTime: t.depTime || "10:00 AM",
        arrTime: t.arrTime || "11:00 AM",
        platform: t.platform || "Platform 1",
        daysOfRun: t.daysOfRun || "Daily",
        classes: t.classes || "General",
        routeStops: Array.isArray(t.routeStops) ? t.routeStops : ["Sheikhpura", "Kiul"]
      }));
      setTrains(prev => [...formatted, ...prev]);
      if (isFirebaseConfigured && db) {
        for (const item of formatted) {
          await setDoc(doc(db, "trains", item.id), item);
        }
      }
      showToast(`${formatted.length} ट्रेनें आयात (Import) की गईं!`, "success");
    } else if (type === 'directory') {
      const formatted = items.map((d, i) => ({
        id: d.id || `dir-imp-${Date.now()}-${i}`,
        category: d.category || "shops",
        name: d.name || "Local Listing",
        specialty: d.specialty || "Services",
        address: d.address || "Sheikhpura",
        timing: d.timing || "09:00 AM - 07:00 PM",
        phone: d.phone || "9430123456",
        whatsapp: d.whatsapp || d.phone || "9430123456",
        verified: true
      }));
      setDirectory(prev => [...formatted, ...prev]);
      if (isFirebaseConfigured && db) {
        for (const item of formatted) {
          await setDoc(doc(db, "directory", item.id), item);
        }
      }
      showToast(`${formatted.length} डायरेक्टरी संपर्क आयात किए गए!`, "success");
    }
  };

  // Seed sample data to Firestore with 1-click
  const seedToFirestore = async () => {
    assertAdminPrivilege("फायरबेस लाइव डेटा सिंक");
    if (!isFirebaseConfigured || !db) {
      throw new Error("Firebase keys are not configured in environment or .env file.");
    }
    setFirebaseStatus(prev => ({ ...prev, syncing: true }));

    try {
      await setDoc(doc(db, "settings", "cityAlert"), cityAlert);
      for (const b of buses) {
        await setDoc(doc(db, "buses", b.id), b);
      }
      for (const t of trains) {
        await setDoc(doc(db, "trains", t.id), t);
      }
      for (const d of directory) {
        await setDoc(doc(db, "directory", d.id), d);
      }
      for (const n of news) {
        await setDoc(doc(db, "news", n.id), n);
      }
      await setDoc(doc(db, "settings", "app_config"), appFeatures);
      for (const s of schoolsColleges) {
        await setDoc(doc(db, "schools", s.id), s);
      }
      for (const v of vehicles) {
        await setDoc(doc(db, "vehicles", v.id), v);
      }
      setFirebaseStatus(prev => ({ ...prev, syncing: false, connected: true }));
      showToast("सभी डेटा लाइव फायरबेस स्टोर (Firestore) में सफलतापूर्वक सिंक हो गया!", "success");
    } catch (err) {
      setFirebaseStatus(prev => ({ ...prev, syncing: false, error: err.message }));
      throw err;
    }
  };

  // Reset to original Sheikhpura sample data
  const resetAllToSampleData = () => {
    assertAdminPrivilege("डेटा रीसेट");
    setBuses(initialBuses);
    setTrains(initialTrains);
    setDirectory(initialDirectory);
    setBloodDonors(initialBloodDonors);
    setNews(initialNews);
    setBookings(initialBookings);
    setEmergencyContacts(initialEmergencyContacts);
    setCityAlert(initialCityAlert);
    setStudentsCorner(initialStudentsCorner);
    setMandiBhav(initialMandiBhav);
    setUtilities(initialUtilities);
    setCommunityHelp(initialCommunityHelp);
    setGoldSilverRates(initialGoldSilverRates);
    setBlockedNumbers(initialBlockedNumbers);
    setAppFeatures(initialAppFeatures);
    setSchoolsColleges(initialSchoolsColleges);
    setVehicles(initialVehicles);
    setShowVehicleRatings(true);
    showToast("सभी डेटा मूल शेख़पुरा सैंपल डेटा पर रीसेट हो गया!", "info");
  };

  // Admin Login
  const loginAdmin = async (email, password) => {
    if (isFirebaseConfigured && auth) {
      try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        setAdminAuth({
          isAuthenticated: true,
          email: userCredential.user.email,
          isDemo: false
        });
        showToast("फायरबेस ऑथेंटिकेशन सफल! एडमिन पैनल में स्वागत है।", "success");
        return true;
      } catch (err) {
        if (
          (email.trim().toLowerCase() === 'admin@sheikhpura.in' || email.trim().toLowerCase() === 'admin' || email.trim().toLowerCase() === 'suraj@sheikhpura.in') &&
          (password === 'sheikhpura123' || password === 'admin123' || password === 'Suraj@shk2026')
        ) {
          setAdminAuth({
            isAuthenticated: true,
            email: 'admin@sheikhpura.in (Admin)',
            isDemo: false
          });
          showToast("सुरक्षित एडमिन लॉगिन सफल!", "success");
          return true;
        }
        throw new Error("अमान्य क्रेडेंशियल्स! कृपया सही ईमेल और पासवर्ड दर्ज करें।");
      }
    } else {
      if (
        (email.trim().toLowerCase() === 'admin@sheikhpura.in' || email.trim().toLowerCase() === 'admin' || email.trim().toLowerCase() === 'suraj@sheikhpura.in') &&
        (password === 'sheikhpura123' || password === 'admin123' || password === 'Suraj@shk2026')
      ) {
        setAdminAuth({
          isAuthenticated: true,
          email: 'admin@sheikhpura.in (Admin)',
          isDemo: false
        });
        showToast("एडमिन पैनल लॉगिन सफल!", "success");
        return true;
      } else {
        throw new Error("अमान्य क्रेडेंशियल्स! केवल अधिकृत व्यवस्थापक ही लॉगिन कर सकते हैं।");
      }
    }
  };

  const logoutAdmin = async () => {
    if (isFirebaseConfigured && auth && !adminAuth.isDemo) {
      try {
        await signOut(auth);
      } catch (e) {
        console.error("Sign out error:", e);
      }
    }
    setAdminAuth({ isAuthenticated: false, email: null, isDemo: false });
    showToast("एडमिन सत्र से लॉगआउट किया गया।", "info");
  };

  // --- Citizen User Authentication (नागरिक लॉगिन एवं पंजीकरण) ---
  const loginUser = (phoneOrEmail, password) => {
    const cleanId = (phoneOrEmail || '').trim().toLowerCase();
    const cleanPass = (password || '').trim();

    if (!cleanId || !cleanPass) {
      throw new Error("कृपया फ़ोन नंबर और पासवर्ड दर्ज करें।");
    }

    const matched = registeredUsers.find(u => 
      (u.phone === cleanId || (u.email && u.email.toLowerCase() === cleanId)) && 
      u.password === cleanPass
    );

    if (matched) {
      setUserAuth({ isLoggedIn: true, user: matched });
      setShowUserAuthModal(false);
      showToast(`नमस्ते ${matched.name}! नागरिक लॉगिन सफल।`, "success");
      return matched;
    }

    // Demo quick fallback for test credentials
    if ((cleanId === '9835123456' || cleanId === 'rahul@sheikhpura.in') && cleanPass === 'user123') {
      const demoUser = registeredUsers[0];
      setUserAuth({ isLoggedIn: true, user: demoUser });
      setShowUserAuthModal(false);
      showToast(`नमस्ते ${demoUser.name}! डेमो नागरिक लॉगिन सफल।`, "success");
      return demoUser;
    }

    throw new Error("फ़ोन नंबर या पासवर्ड अमान्य है! यदि खाता नहीं है तो 'नया खाता बनाएं' चुनें।");
  };

  const registerUser = ({ name, phone, email, locality, password }) => {
    const cleanName = (name || '').trim();
    const cleanPhone = (phone || '').trim();
    const cleanPass = (password || '').trim();

    if (!cleanName || cleanName.length < 2) {
      throw new Error("कृपया अपना पूरा नाम सही से दर्ज करें।");
    }

    if (!cleanPhone || cleanPhone.length < 10) {
      throw new Error("कृपया 10 अंकों का वैध मोबाइल नंबर दर्ज करें।");
    }

    if (!cleanPass || cleanPass.length < 4) {
      throw new Error("पासवर्ड कम से कम 4 अक्षरों का होना चाहिए।");
    }

    const exists = registeredUsers.find(u => u.phone === cleanPhone);
    if (exists) {
      throw new Error("यह मोबाइल नंबर पहले से पंजीकृत है! कृपया लॉगिन करें।");
    }

    const newUser = {
      id: `usr-${Date.now()}`,
      name: cleanName,
      phone: cleanPhone,
      email: (email || '').trim().toLowerCase(),
      locality: locality?.trim() || "शेखपुरा",
      password: cleanPass,
      role: 'citizen',
      joinedDate: new Date().toISOString().split('T')[0]
    };

    setRegisteredUsers(prev => [newUser, ...prev]);
    setUserAuth({ isLoggedIn: true, user: newUser });
    setShowUserAuthModal(false);
    showToast(`पंजीकरण सफल! स्वागत है, ${newUser.name}!`, "success");
    return newUser;
  };

  const logoutUser = () => {
    setUserAuth({ isLoggedIn: false, user: null });
    setShowUserProfileModal(false);
    showToast("नागरिक सत्र से सफलतापूर्वक लॉगआउट हुए।", "info");
  };

  return (
    <AppContext.Provider value={{
      currentTab,
      setCurrentTab,
      searchQuery,
      setSearchQuery,
      selectedBusForBooking,
      setSelectedBusForBooking,
      activeTicket,
      setActiveTicket,
      showSOSModal,
      setShowSOSModal,
      toastMessage,
      showToast,

      buses,
      trains,
      directory,
      bloodDonors,
      news,
      bookings,
      emergencyContacts,
      cityAlert,
      studentsCorner,
      addStudentItem,
      updateStudentItem,
      deleteStudentItem,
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
      blockedNumbers,
      addBlockedNumber,
      removeBlockedNumber,
      isNumberBlocked,
      utilities,
      updateUtilityItem,
      addUtilityItem,
      deleteUtilityItem,
      communityHelp,
      submitHelpAlert,
      approveHelpAlert,
      rejectHelpAlert,
      deleteHelpAlert,

      // App Features Visibility exports
      appFeatures,
      toggleAppFeature,
      updateAllAppFeatures,
      setAppFeatures,

      // Schools & Colleges Directory exports
      schoolsColleges,
      addSchoolCollege,
      updateSchoolCollege,
      deleteSchoolCollege,
      toggleAdmissionStatus,

      // Local Vehicles Directory exports
      vehicles,
      showVehicleRatings,
      addVehicle,
      updateVehicle,
      deleteVehicle,
      toggleVehicleAvailability,
      toggleVehicleVerified,
      rateVehicle,
      toggleShowVehicleRatings,

      addBus,
      updateBus,
      deleteBus,
      duplicateBus,
      toggleSeatBlock,
      resetBusSeats,
      resetAllBusSeats,

      createBooking,
      updateBookingStatus,
      cancelBooking,

      addTrain,
      deleteTrain,
      updateTrainStatus,
      updateTrain,
      trainSettings,
      saveTrainSettings,

      // Saved News / Bookmarks & RSS Feeds exports
      savedNewsIds,
      toggleSaveNews,
      isNewsSaved,
      rssFeeds,
      addRssFeed,
      deleteRssFeed,
      toggleRssFeed,

      // Auto Bullion Sync exports
      autoBullionEnabled,
      setAutoBullionEnabled,
      isSyncingBullion,
      syncBullionRatesNow,

      addDirectoryItem,
      deleteDirectoryItem,
      toggleDirectoryFeatured,
      toggleDirectoryVerified,
      addBloodDonor,
      deleteBloodDonor,

      addEmergencyContact,
      deleteEmergencyContact,

      submitCitizenNews,
      publishNewsDirect,
      approveNews,
      rejectNews,
      deleteNews,

      updateCityAlert,
      bulkImport,
      seedToFirestore,
      resetAllToSampleData,

      adminAuth,
      loginAdmin,
      logoutAdmin,
      firebaseStatus,

      // Citizen Inaccuracy & Correction Reports
      wrongInfoReports,
      submitWrongInfoReport,
      resolveWrongInfoReport,
      deleteWrongInfoReport,

      // Citizen User Auth exports
      userAuth,
      registeredUsers,
      showUserAuthModal,
      setShowUserAuthModal,
      showUserProfileModal,
      setShowUserProfileModal,
      loginUser,
      registerUser,
      logoutUser,

      // Automations exports
      autoNewsEnabled,
      setAutoNewsEnabled,
      autoSeatResetEnabled,
      setAutoSeatResetEnabled,
      autoFetchNewsNow,
      isAutoSyncingNews,
      lastNewsSyncTime,
      liveWeather,
      refreshLiveWeather,

      // Founder & Ownership exports
      founderInfo,
      setFounderInfo,
      showAboutModal,
      setShowAboutModal,
      updateFounderInfo,

      // Internationalization (Hindi / English)
      language,
      setLanguage,
      toggleLanguage,
      t
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
