import {useEffect, useState} from 'react';
import {ArrowRight, ChevronsDown} from 'lucide-react';
import {motion} from 'motion/react';
import {HERO_METRICS, SITE_CONFIG} from '../data/siteConfig';

interface HeroSectionProps {
  onStartRegistration: () => void;
}

export function HeroSection({onStartRegistration}: HeroSectionProps) {
  const images = SITE_CONFIG.heroImages;
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    const timer = window.setInterval(
      () => setSlide((s) => (s + 1) % images.length),
      5500,
    );
    return () => window.clearInterval(timer);
  }, [images.length]);

  return (
    <section>
      <div className="relative min-h-[560px] h-[calc(100vh-67px)] max-h-[780px] bg-slate-950 overflow-hidden flex items-center justify-center">
        {images.map((src, i) => (
          <img
            key={src}
            src={src}
            alt={i === 0 ? SITE_CONFIG.heroImageAlt : ''}
            referrerPolicy="no-referrer"
            className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ${
              i === slide ? 'opacity-100' : 'opacity-0'
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-slate-950/60" />

        <div className="absolute bottom-6 right-6 z-10 flex gap-2">
          {images.map((src, i) => (
            <button
              key={src}
              type="button"
              aria-label={`${i + 1}. görsel`}
              onClick={() => setSlide(i)}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                i === slide ? 'w-7 bg-accent' : 'w-2 bg-white/60 hover:bg-white'
              }`}
            />
          ))}
        </div>

        <motion.div
          initial={{opacity: 0, y: 40}}
          animate={{opacity: 1, y: 0}}
          transition={{duration: 0.8, ease: 'easeOut'}}
          className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white space-y-6"
        >
          <h1
            className="font-display font-extrabold tracking-tight leading-[1.05] [text-wrap:balance]"
            style={{fontSize: 'clamp(2.5rem, 7vw, 5.5rem)'}}
          >
            Başarı tesadüf değil, <span className="text-accent">sistemdir.</span>
          </h1>
          <p className="text-base lg:text-xl text-white/85 leading-relaxed">
            Ders, deneme, analiz, etüt ve rehberlik.
            <br />
            Hedefine giden yolda güçlü bir hazırlık sistemi.
          </p>
          <div className="pt-4 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={onStartRegistration}
              className="inline-flex items-center gap-2 px-8 py-4 text-sm font-bold tracking-wide text-slate-950 bg-accent hover:bg-accent-dark rounded-full transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              ÖN KAYIT YAP
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="#programlar"
              className="inline-flex items-center px-8 py-4 text-sm font-bold tracking-wide text-white border-2 border-white/70 hover:bg-white hover:text-slate-950 rounded-full transition-colors whitespace-nowrap"
            >
              PROGRAMLAR
            </a>
          </div>
        </motion.div>

        <a
          href="#egitim-modeli"
          aria-label="Aşağı kaydır"
          className="absolute bottom-6 left-1/2 -translate-x-1/2 text-accent"
        >
          <ChevronsDown className="w-6 h-6" />
        </a>
      </div>

      <div className="bg-slate-950 text-white">
        <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {HERO_METRICS.map((item) => (
            <div key={item.label} className="space-y-1">
              <div className="font-display text-3xl lg:text-4xl font-extrabold text-accent tabular-nums">
                {item.value}
              </div>
              <p className="text-sm text-white/70 leading-snug">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
