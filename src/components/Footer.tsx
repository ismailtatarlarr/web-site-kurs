import {SITE_CONFIG} from '../data/siteConfig';

export function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-800/80">
          <div className="md:col-span-5 space-y-3">
            <div className="font-display text-lg font-bold text-white">
              {SITE_CONFIG.brandName}
            </div>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              LGS, YKS ve ara sınıf öğrencileri için kişiye özel analiz, butik
              sınıf eğitimi ve gözetimli akşam etüt merkezleri.
            </p>
          </div>

          <div className="md:col-span-3 space-y-2.5 text-sm">
            <div className="font-display text-xs font-semibold text-slate-200">
              Kurumsal
            </div>
            <ul className="space-y-2">
              <li>
                <a href="#egitim-modeli" className="hover:text-white transition-colors">
                  Eğitim Modeli
                </a>
              </li>
              <li>
                <a href="#programlar" className="hover:text-white transition-colors">
                  Programlar
                </a>
              </li>
              <li>
                <a href="#basarilar" className="hover:text-white transition-colors">
                  Yerleştirme Başarıları
                </a>
              </li>
              <li>
                <a href="#subeler" className="hover:text-white transition-colors">
                  Şubelerimiz
                </a>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-sm">
            <div className="font-display text-xs font-semibold text-slate-200">
              İletişim
            </div>
            <p className="tabular-nums">
              Telefon:{' '}
              <a href={SITE_CONFIG.phoneHref} className="hover:text-white transition-colors">
                {SITE_CONFIG.phoneDisplay}
              </a>
            </p>
            <p>
              E-posta:{' '}
              <a href={SITE_CONFIG.emailHref} className="hover:text-white transition-colors">
                {SITE_CONFIG.email}
              </a>
            </p>
            <p>
              Web:{' '}
              <a
                href={SITE_CONFIG.domainHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                {SITE_CONFIG.domainDisplay}
              </a>
            </p>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.brandName}. Tüm hakları
            saklıdır.
          </p>
          <p>KVKK Aydınlatma Metni · Çerez Politikası</p>
        </div>
        <p className="mt-6 pt-5 border-t border-slate-800/80 text-center text-xs text-slate-500">
          Designed By <span className="font-semibold text-accent">{SITE_CONFIG.developerSignature}</span>
        </p>
      </div>
    </footer>
  );
}
