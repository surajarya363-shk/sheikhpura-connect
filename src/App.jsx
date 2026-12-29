import React, { useState, useEffect } from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { BottomNav } from './components/BottomNav';
import { HomeDashboard } from './components/HomeDashboard';
import { BusList } from './components/BusList';
import { TrainTimetable } from './components/TrainTimetable';
import { LocalDirectory } from './components/LocalDirectory';
import { LocalNews } from './components/LocalNews';
import { AdminLogin } from './components/admin/AdminLogin';
import { AdminDashboard } from './components/admin/AdminDashboard';
import { EmergencySOSModal } from './components/EmergencySOSModal';
import { TicketReceiptModal } from './components/TicketReceiptModal';
import { UserAuthModal } from './components/UserAuthModal';
import { UserProfileModal } from './components/UserProfileModal';
import { AboutFounderModal } from './components/AboutFounderModal';
import { InstallPromptBanner } from './components/InstallPromptBanner';
import { StudentsCorner } from './components/StudentsCorner';
import { MandiUtilities } from './components/MandiUtilities';
import { CommunityHelp } from './components/CommunityHelp';
import { SchoolCollegeDirectory } from './components/SchoolCollegeDirectory';
import { LocalVehicles } from './components/LocalVehicles';
import { WifiOff, CheckCircle2, AlertCircle, Info } from 'lucide-react';

const AppContent = () => {
  const { currentTab, setCurrentTab, toastMessage, adminAuth, t, appFeatures } = useApp();
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Automatic Version Check & Safe Reload Guard
  useEffect(() => {
    const checkAppVersion = async () => {
      try {
        const res = await fetch(`/version.json?t=${Date.now()}`, { cache: 'no-store' });
        if (!res.ok) return;
        const data = await res.json();
        const serverVersion = data?.version;
        if (!serverVersion) return;

        const currentVersion = localStorage.getItem('shk_app_version');

        if (!currentVersion) {
          localStorage.setItem('shk_app_version', String(serverVersion));
          return;
        }

        if (String(currentVersion) !== String(serverVersion)) {
          const reloadGuardKey = `shk_reloaded_${serverVersion}`;
          if (sessionStorage.getItem(reloadGuardKey)) {
            console.log('App version already reloaded for:', serverVersion);
            localStorage.setItem('shk_app_version', String(serverVersion));
            return;
          }

          console.log(`New version detected (${serverVersion} vs ${currentVersion}). Updating caches and reloading...`);
          sessionStorage.setItem(reloadGuardKey, 'true');
          localStorage.setItem('shk_app_version', String(serverVersion));

          // Clear cache storage
          if ('caches' in window) {
            const cacheNames = await caches.keys();
            await Promise.all(cacheNames.map(name => caches.delete(name)));
          }

          // Unregister / update old service workers
          if ('serviceWorker' in navigator) {
            const registrations = await navigator.serviceWorker.getRegistrations();
            await Promise.all(registrations.map(reg => reg.update()));
          }

          // Safe silent reload once
          window.location.reload();
        }
      } catch (err) {
        console.warn('Version check error:', err);
      }
    };

    checkAppVersion();

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        checkAppVersion();
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, []);

  // Support direct URL navigation to #admin or ?admin=true for authorized staff
  useEffect(() => {
    const checkAdminUrl = () => {
      if (window.location.hash === '#admin' || window.location.search.includes('admin=true')) {
        setCurrentTab('admin');
      }
    };
    checkAdminUrl();
    window.addEventListener('hashchange', checkAdminUrl);
    return () => window.removeEventListener('hashchange', checkAdminUrl);
  }, [setCurrentTab]);

  // Auto-redirect to 'home' if active tab is turned OFF by Admin in appFeatures
  useEffect(() => {
    if (!appFeatures) return;
    if (currentTab === 'buses' && !appFeatures.buses) setCurrentTab('home');
    if (currentTab === 'trains' && !appFeatures.trains) setCurrentTab('home');
    if (currentTab === 'directory' && !appFeatures.directory) setCurrentTab('home');
    if (currentTab === 'news' && !appFeatures.news) setCurrentTab('home');
    if (currentTab === 'students' && !appFeatures.students) setCurrentTab('home');
    if (currentTab === 'mandi' && !appFeatures.mandi && !appFeatures.goldSilver) setCurrentTab('home');
    if (currentTab === 'help' && !appFeatures.help) setCurrentTab('home');
    if (currentTab === 'schools' && !appFeatures.schools) setCurrentTab('home');
    if (currentTab === 'vehicles' && !appFeatures.localRides) setCurrentTab('home');
  }, [currentTab, appFeatures, setCurrentTab]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-sky-500 selection:text-white overflow-x-hidden w-full">
      {/* Offline Status Warning Bar */}
      {!isOnline && (
        <div className="bg-amber-600 text-slate-950 px-4 py-1.5 text-center text-xs font-bold flex items-center justify-center space-x-1.5 sticky top-0 z-50">
          <WifiOff className="w-4 h-4" />
          <span>{t('offlineNotice')}</span>
        </div>
      )}

      {/* Top Mobile Sticky Navbar */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-4xl mx-auto overflow-x-hidden">
        {currentTab === 'home' && <HomeDashboard />}
        {currentTab === 'buses' && appFeatures?.buses !== false && <BusList />}
        {currentTab === 'trains' && appFeatures?.trains !== false && <TrainTimetable />}
        {currentTab === 'vehicles' && appFeatures?.localRides !== false && <LocalVehicles />}
        {currentTab === 'directory' && appFeatures?.directory !== false && <LocalDirectory />}
        {currentTab === 'schools' && appFeatures?.schools !== false && <SchoolCollegeDirectory />}
        {currentTab === 'news' && appFeatures?.news !== false && <LocalNews />}
        {currentTab === 'students' && appFeatures?.students !== false && <StudentsCorner />}
        {currentTab === 'mandi' && (appFeatures?.mandi !== false || appFeatures?.goldSilver !== false) && <MandiUtilities />}
        {currentTab === 'help' && appFeatures?.help !== false && <CommunityHelp />}
        {currentTab === 'admin' && (
          adminAuth.isAuthenticated ? <AdminDashboard /> : <AdminLogin />
        )}
      </main>

      {/* Mobile Sticky 5-Tab Bottom Navigation Bar */}
      <BottomNav />

      {/* Modals & Overlays */}
      <EmergencySOSModal />
      <TicketReceiptModal />
      <UserAuthModal />
      <UserProfileModal />
      <AboutFounderModal />
      <InstallPromptBanner />

      {/* Global Floating Toast Notification */}
      {toastMessage && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 max-w-sm w-11/12 animate-in fade-in slide-in-from-top-4 duration-200">
          <div className={`p-3.5 rounded-2xl shadow-2xl border flex items-center space-x-2.5 backdrop-blur-md ${
            toastMessage.type === 'success'
              ? 'bg-emerald-950/90 border-emerald-500/50 text-emerald-200 shadow-emerald-500/20'
              : toastMessage.type === 'error'
              ? 'bg-rose-950/90 border-rose-500/50 text-rose-200 shadow-rose-500/20'
              : 'bg-slate-900/90 border-sky-500/50 text-sky-200 shadow-sky-500/20'
          }`}>
            {toastMessage.type === 'success' && <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0" />}
            {toastMessage.type === 'error' && <AlertCircle className="w-5 h-5 text-rose-400 flex-shrink-0" />}
            {toastMessage.type === 'info' && <Info className="w-5 h-5 text-sky-400 flex-shrink-0" />}
            <span className="text-xs font-bold leading-snug">{toastMessage.message}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
