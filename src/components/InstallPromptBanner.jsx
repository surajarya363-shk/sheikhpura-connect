import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Download, X, Smartphone, CheckCircle2, MoreVertical, Share2, Sparkles } from 'lucide-react';

export const InstallPromptBanner = () => {
  const { t, language } = useApp();
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [isDismissed, setIsDismissed] = useState(true);
  const [showGuideModal, setShowGuideModal] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);

  useEffect(() => {
    // Check if app is running in standalone PWA mode
    const isAppStandalone = 
      window.matchMedia('(display-mode: standalone)').matches || 
      window.navigator.standalone === true;
    
    setIsStandalone(isAppStandalone);
    if (isAppStandalone) return;

    // Check if dismissed previously
    const dismissed = localStorage.getItem('shk_install_dismissed');
    if (!dismissed) {
      setIsDismissed(false);
    }

    // Capture Chrome beforeinstallprompt event
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      // Ensure banner is visible if prompt is ready and not explicitly dismissed
      if (!localStorage.getItem('shk_install_dismissed')) {
        setIsDismissed(false);
      }
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    // Listen for appinstalled
    const handleAppInstalled = () => {
      setIsDismissed(true);
      setDeferredPrompt(null);
      localStorage.setItem('shk_install_dismissed', 'true');
    };
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const choiceResult = await deferredPrompt.userChoice;
      if (choiceResult.outcome === 'accepted') {
        setIsDismissed(true);
        localStorage.setItem('shk_install_dismissed', 'true');
      }
      setDeferredPrompt(null);
    } else {
      // If deferredPrompt is not available, show guided steps
      setShowGuideModal(true);
    }
  };

  const handleDismiss = () => {
    setIsDismissed(true);
    localStorage.setItem('shk_install_dismissed', 'true');
  };

  if (isStandalone || isDismissed) return null;

  return (
    <>
      {/* Floating Bottom Banner */}
      <aside 
        aria-label="App Installation Prompt"
        className="fixed bottom-16 sm:bottom-5 left-0 right-0 px-3 z-40 max-w-lg mx-auto animate-in slide-in-from-bottom-4 duration-300 pointer-events-auto"
      >
        <div className="p-3 sm:p-3.5 rounded-2xl bg-slate-900/95 backdrop-blur-xl border border-sky-500/40 shadow-2xl shadow-sky-950/60 flex items-center justify-between gap-3">
          {/* App Icon & Details */}
          <div className="flex items-center space-x-3 min-w-0">
            <div className="relative flex-shrink-0">
              <img
                src="/icon-192.png"
                alt="Sheikhpura Connect"
                className="w-11 h-11 rounded-xl object-cover border border-sky-400/40 shadow-md shadow-sky-500/20"
                onError={(e) => {
                  e.target.style.display = 'none';
                }}
              />
              <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center space-x-1.5">
                <h4 className="text-xs sm:text-sm font-black text-white truncate">
                  {t('installPromptTitle')}
                </h4>
              </div>
              <p className="text-[11px] text-slate-300 truncate">
                {t('installPromptSub')}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-1.5 flex-shrink-0">
            <button
              onClick={handleInstallClick}
              className="flex items-center space-x-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 text-white text-xs font-black shadow-md shadow-sky-600/30 active:scale-95 transition-all"
            >
              <Download className="w-3.5 h-3.5" />
              <span>{t('installBtn')}</span>
            </button>

            <button
              onClick={handleDismiss}
              className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
              title={t('dismiss')}
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Manual Install Instruction Modal (Fallback if beforeinstallprompt not available) */}
      {showGuideModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in">
          <div className="w-full max-w-sm rounded-3xl bg-slate-900 border border-slate-700 shadow-2xl p-5 relative text-slate-100">
            <button
              onClick={() => setShowGuideModal(false)}
              className="absolute top-4 right-4 p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center space-x-3 mb-4">
              <div className="p-3 rounded-2xl bg-sky-500/20 text-sky-400 border border-sky-500/30">
                <Smartphone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-base font-black text-white">
                  {language === 'hi' ? 'होम स्क्रीन पर ऐप जोड़ें' : 'Add App to Home Screen'}
                </h3>
                <p className="text-xs text-slate-400">
                  {language === 'hi' ? 'Chrome ब्राउज़र में 2 आसान स्टेप्स' : '2 quick steps in Chrome / Safari'}
                </p>
              </div>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-2xl bg-slate-950/60 border border-slate-800 flex items-start space-x-3">
                <span className="w-5 h-5 rounded-full bg-sky-500/20 text-sky-400 border border-sky-500/40 flex items-center justify-center font-bold flex-shrink-0 mt-0.5">
                  1
                </span>
                <p className="text-slate-300">
                  {language === 'hi' ? (
                    <>Chrome में ऊपर दायें कोने में <MoreVertical className="w-3.5 h-3.5 inline text-sky-400" /> <strong>तीन डॉट्स (Menu)</strong> पर टैप करें।</>
                  ) : (
                    <>Tap the <MoreVertical className="w-3.5 h-3.5 inline text-sky-400" /> <strong>three dots menu</strong> at the top right in Chrome.</>
                  )}
                </p>
              </div>

              <div className="p-3 rounded-2xl bg-slate-950/60 border border-slate-800 flex items-start space-x-3">
                <span className="w-5 h-5 rounded-full bg-sky-500/20 text-sky-400 border border-sky-500/40 flex items-center justify-center font-bold flex-shrink-0 mt-0.5">
                  2
                </span>
                <p className="text-slate-300">
                  {language === 'hi' ? (
                    <>सूची में <strong>"Add to Home screen"</strong> या <strong>"Install app"</strong> चुनें।</>
                  ) : (
                    <>Select <strong>"Add to Home screen"</strong> or <strong>"Install app"</strong>.</>
                  )}
                </p>
              </div>

              <div className="p-3 rounded-2xl bg-emerald-950/30 border border-emerald-800/40 flex items-start space-x-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <p className="text-emerald-300 font-medium">
                  {language === 'hi' 
                    ? 'अब Sheikhpura Connect एक असली ऐप की तरह आपके फ़ोन में खुल जाएगा!'
                    : 'Sheikhpura Connect will open like a native app on your phone!'}
                </p>
              </div>
            </div>

            <button
              onClick={() => {
                setShowGuideModal(false);
                handleDismiss();
              }}
              className="mt-5 w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs transition-colors"
            >
              {language === 'hi' ? 'समझ गया, धन्यवाद' : 'Got it, Thanks'}
            </button>
          </div>
        </div>
      )}
    </>
  );
};
