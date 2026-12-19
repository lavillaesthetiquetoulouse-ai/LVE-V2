'use client';

import { useState, useEffect } from 'react';
import { X, Settings } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export function CookieBanner() {
  const [isVisible, setIsVisible] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [preferences, setPreferences] = useState({
    necessary: true,
    analytics: false,
    marketing: false,
  });

  useEffect(() => {
    const consent = localStorage.getItem('cookie-consent');
    if (!consent) {
      setIsVisible(true);
    }

    // Expose fonction globale pour réafficher le banner
    if (typeof window !== 'undefined') {
      (window as any).displayCookieBanner = () => {
        setIsVisible(true);
        setShowSettings(true);
      };
    }

    return () => {
      if (typeof window !== 'undefined') {
        delete (window as any).displayCookieBanner;
      }
    };
  }, []);

  const acceptAll = () => {
    localStorage.setItem('cookie-consent', JSON.stringify({
      necessary: true,
      analytics: true,
      marketing: true,
      timestamp: Date.now(),
    }));
    setIsVisible(false);
  };

  const acceptSelected = () => {
    localStorage.setItem('cookie-consent', JSON.stringify({
      ...preferences,
      timestamp: Date.now(),
    }));
    setIsVisible(false);
    setShowSettings(false);
  };

  const rejectAll = () => {
    localStorage.setItem('cookie-consent', JSON.stringify({
      necessary: true,
      analytics: false,
      marketing: false,
      timestamp: Date.now(),
    }));
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        role="region"
        aria-label="Gestion des cookies"
        className="fixed bottom-0 inset-x-0 z-[60] max-h-[85dvh] overflow-y-auto bg-white border-t border-neutral-200 shadow-xl"
        style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
      >
        <div className="container py-3 sm:py-4">
          {!showSettings ? (
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2 lg:gap-6">
              <p className="text-sm text-neutral-700 leading-snug">
                Avec votre accord, nous utilisons des cookies de mesure d’audience et de marketing.{' '}
                <a href="/politique-de-confidentialite/" className="text-neutral-900 underline underline-offset-2">
                  En savoir plus
                </a>
              </p>
              <div className="grid grid-cols-2 sm:flex sm:items-center gap-x-2 lg:gap-3 shrink-0">
                <button
                  type="button"
                  onClick={rejectAll}
                  className="min-h-[44px] rounded-full border border-neutral-300 px-3 text-sm font-medium text-neutral-900 hover:bg-neutral-100"
                >
                  Tout refuser
                </button>
                <button
                  type="button"
                  onClick={acceptAll}
                  className="min-h-[44px] rounded-full border border-neutral-300 px-3 text-sm font-medium text-neutral-900 hover:bg-neutral-100"
                >
                  Tout accepter
                </button>
                <button
                  type="button"
                  onClick={() => setShowSettings(true)}
                  className="col-span-2 sm:order-first inline-flex items-center justify-center gap-2 min-h-[44px] px-3 text-sm font-medium text-neutral-800 hover:underline"
                >
                  <Settings className="w-4 h-4" aria-hidden="true" />
                  Personnaliser
                </button>
              </div>
            </div>
          ) : (
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-neutral-900">
                  Préférences des cookies
                </h3>
                <button
                  onClick={() => setShowSettings(false)}
                  className="p-2 hover:bg-neutral-100 rounded-lg transition-colors"
                  aria-label="Fermer les paramètres"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-base font-medium text-neutral-900">Cookies nécessaires</h4>
                    <p className="text-sm text-neutral-600">
                      Indispensables au fonctionnement du site
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    aria-label="Cookies nécessaires"
                    checked={preferences.necessary}
                    disabled
                    className="w-5 h-5 shrink-0 rounded border-neutral-300"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-base font-medium text-neutral-900">Cookies d'analyse</h4>
                    <p className="text-sm text-neutral-600">
                      Nous aident à comprendre l'utilisation du site
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    aria-label="Cookies d’analyse"
                    checked={preferences.analytics}
                    onChange={(e) => setPreferences(prev => ({ ...prev, analytics: e.target.checked }))}
                    className="w-5 h-5 shrink-0 rounded border-neutral-300 text-brand focus:ring-brand"
                  />
                </div>

                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-base font-medium text-neutral-900">Cookies marketing</h4>
                    <p className="text-sm text-neutral-600">
                      Utilisés pour personnaliser la publicité
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    aria-label="Cookies marketing"
                    checked={preferences.marketing}
                    onChange={(e) => setPreferences(prev => ({ ...prev, marketing: e.target.checked }))}
                    className="w-5 h-5 shrink-0 rounded border-neutral-300 text-brand focus:ring-brand"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3">
                <button
                  onClick={acceptSelected}
                  className="btn-primary-villa text-sm"
                >
                  Enregistrer mes préférences
                </button>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}