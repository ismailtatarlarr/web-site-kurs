import {useEffect, useState} from 'react';
import {X} from 'lucide-react';
import {AnimatePresence, motion} from 'motion/react';
import {SITE_CONFIG} from '../data/siteConfig';

interface WelcomePopupProps {
  onStartRegistration: () => void;
}

const STORAGE_KEY = 'welcome-popup-seen';

export function WelcomePopup({onStartRegistration}: WelcomePopupProps) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(STORAGE_KEY)) return;
    const timer = window.setTimeout(() => setOpen(true), 3000);
    return () => window.clearTimeout(timer);
  }, []);

  const close = () => {
    sessionStorage.setItem(STORAGE_KEY, '1');
    setOpen(false);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70"
          initial={{opacity: 0}}
          animate={{opacity: 1}}
          exit={{opacity: 0}}
          onClick={close}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="welcome-title"
            onClick={(e) => e.stopPropagation()}
            initial={{opacity: 0, y: 40, scale: 0.94}}
            animate={{opacity: 1, y: 0, scale: 1}}
            exit={{opacity: 0, y: 20, scale: 0.96}}
            transition={{duration: 0.35, ease: 'easeOut'}}
            className="relative w-full max-w-md bg-white rounded-3xl overflow-hidden shadow-2xl"
          >
            <div className="h-2 bg-gradient-to-r from-slate-950 via-accent to-hot" />
            <button
              type="button"
              onClick={close}
              aria-label="Kapat"
              className="absolute top-5 right-4 w-9 h-9 rounded-full flex items-center justify-center text-slate-500 hover:bg-slate-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="p-8 space-y-4 text-center">
              <p className="text-xs font-bold tracking-widest text-hot">ÖN KAYIT BAŞLADI</p>
              <h2
                id="welcome-title"
                className="font-display text-2xl font-extrabold text-slate-950 [text-wrap:balance]"
              >
                {SITE_CONFIG.brandName} ile hedefine bir adım daha yakın ol
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Ücretsiz seviye tespit sınavı ve birebir görüşme için hemen ön kayıt oluştur.
              </p>
              <div className="pt-2 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => {
                    close();
                    onStartRegistration();
                  }}
                  className="w-full px-6 py-3.5 text-sm font-bold text-slate-950 bg-accent hover:bg-accent-dark rounded-full cursor-pointer"
                >
                  ÖN KAYIT YAP
                </button>
                <button
                  type="button"
                  onClick={close}
                  className="w-full px-6 py-3 text-sm font-semibold text-slate-500 hover:text-slate-900 cursor-pointer"
                >
                  Daha sonra
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
