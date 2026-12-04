import React, { useState, useEffect } from 'react';
import { ShieldCheck } from 'lucide-react';
import type { Language } from '../data/photographyData';

interface CookieBannerProps {
  onOpenLegal: (type: 'impressum' | 'datenschutz') => void;
  currentLang: Language;
}

export const CookieBanner: React.FC<CookieBannerProps> = ({
  onOpenLegal,
  currentLang
}) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const checkConsent = () => {
      try {
        const consent = localStorage.getItem('schirzan_cookie_consent');
        if (!consent) {
          setVisible(true);
        }
      } catch {
        setVisible(false);
      }
    };

    const timer = setTimeout(checkConsent, 900);
    window.addEventListener('schirzan-reopen-consent', checkConsent);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('schirzan-reopen-consent', checkConsent);
    };
  }, []);

  const handleAcceptAll = () => {
    try {
      localStorage.setItem('schirzan_cookie_consent', 'all');
    } catch {
      // ignore storage errors
    }
    window.dispatchEvent(new Event('schirzan-consent-change'));
    setVisible(false);
  };

  const handleAcceptEssential = () => {
    try {
      localStorage.setItem('schirzan_cookie_consent', 'essential');
    } catch {
      // ignore storage errors
    }
    window.dispatchEvent(new Event('schirzan-consent-change'));
    setVisible(false);
  };

  if (!visible) return null;

  const copy = {
    de: {
      title: 'Datenschutz & Externe Medien',
      desc: 'Diese Website verwendet kein Tracking und lädt Schriftarten ausschließlich lokal. Technisch speichern wir nur Ihre Sprachauswahl. Mit „Externe Medien aktivieren“ erlauben Sie das direkte Laden eingebetteter YouTube-Videos (Google/USA); bei „Nur essenziell“ bleiben Videos per 2-Klick-Schutz blockiert.',
      privacy: 'Datenschutz',
      imprint: 'Impressum',
      essential: 'Nur essenziell',
      all: 'Externe Medien aktivieren',
    },
    en: {
      title: 'Privacy & External Media',
      desc: 'This website uses no tracking and self-hosts all fonts locally. Technically, only your language preference is stored. Clicking "Allow External Media" enables embedded YouTube videos (Google/USA); choosing "Essential Only" keeps videos blocked until you click them.',
      privacy: 'Privacy Policy',
      imprint: 'Legal Notice',
      essential: 'Essential Only',
      all: 'Allow External Media',
    },
    fa: {
      title: 'حریم خصوصی و رسانه‌های خارجی',
      desc: 'این وب‌سایت هیچ‌گونه ردیابی ندارد و فونت‌ها را به صورت محلی بارگذاری می‌کند. تنها تنظیم زبان شما ذخیره می‌شود. با انتخاب «فعال‌سازی رسانه‌های خارجی» ویدیوهای یوتیوب بارگذاری می‌شوند؛ در حالت «فقط ضروری» ویدیوها تا زمان کلیک شما مسدود می‌مانند.',
      privacy: 'حریم خصوصی',
      imprint: 'شناسنامه سایت',
      essential: 'فقط ضروری',
      all: 'فعال‌سازی ویدیوها',
    },
    fr: {
      title: 'Confidentialité & Médias externes',
      desc: 'Ce site n’utilise aucun suivi publicitaire et héberge ses polices localement. Seule votre langue est enregistrée. « Autoriser les médias externes » active les vidéos YouTube intégrées ; « Essentiel uniquement » les bloque jusqu’à votre clic.',
      privacy: 'Confidentialité',
      imprint: 'Mentions légales',
      essential: 'Essentiel uniquement',
      all: 'Autoriser YouTube',
    },
    it: {
      title: 'Privacy e Media Esterni',
      desc: 'Questo sito non utilizza tracciamento e ospita i caratteri localmente. Salva solo la lingua scelta. «Consenti media esterni» abilita i video YouTube incorporati; «Solo essenziali» li mantiene bloccati fino al tuo clic.',
      privacy: 'Privacy',
      imprint: 'Note legali',
      essential: 'Solo essenziali',
      all: 'Consenti YouTube',
    },
    tr: {
      title: 'Gizlilik ve Harici Medya',
      desc: 'Bu web sitesi izleme çerezleri kullanmaz ve yazı tiplerini yerel olarak yükler. Yalnızca dil tercihiniz saklanır. "Harici Medyaya İzin Ver" gömülü YouTube videolarını etkinleştirir; "Yalnızca Gerekli" seçeneğinde videolar tıklayana kadar engelli kalır.',
      privacy: 'Gizlilik Politikası',
      imprint: 'Künye',
      essential: 'Yalnızca Gerekli',
      all: 'YouTube’a İzin Ver',
    },
  }[currentLang] || {
    title: 'Privacy & External Media',
    desc: 'This website uses no tracking and self-hosts all fonts locally. Clicking "Allow External Media" enables embedded YouTube videos.',
    privacy: 'Privacy Policy',
    imprint: 'Legal Notice',
    essential: 'Essential Only',
    all: 'Allow External Media',
  };

  return (
    <aside
      aria-label="Datenschutzeinstellungen"
      className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-md z-45 bg-white/98 backdrop-blur-md border border-stone-200/90 rounded-2xl p-5 shadow-2xl animate-in slide-in-from-bottom-5 duration-300 text-stone-800"
    >
      <div className="flex items-start gap-3">
        <div className="p-2 bg-amber-50 rounded-xl text-amber-800 shrink-0">
          <ShieldCheck className="w-5 h-5" />
        </div>
        <div className="space-y-1.5">
          <h4 className="font-serif font-bold text-sm text-stone-900">
            {copy.title}
          </h4>
          <p className="text-xs text-stone-700 leading-relaxed font-normal">
            {copy.desc}
          </p>

          <div className="flex items-center gap-3 text-[11px] pt-1 text-stone-600 font-medium">
            <button
              type="button"
              onClick={() => onOpenLegal('datenschutz')}
              className="hover:text-amber-800 underline underline-offset-2 cursor-pointer"
            >
              {copy.privacy}
            </button>
            <span>·</span>
            <button
              type="button"
              onClick={() => onOpenLegal('impressum')}
              className="hover:text-amber-800 underline underline-offset-2 cursor-pointer"
            >
              {copy.imprint}
            </button>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-stone-100 flex flex-wrap items-center justify-end gap-2">
        <button
          type="button"
          onClick={handleAcceptEssential}
          className="px-3.5 py-1.5 text-xs font-semibold text-stone-700 hover:text-stone-950 bg-stone-100 hover:bg-stone-200 rounded-full transition-colors cursor-pointer"
        >
          {copy.essential}
        </button>
        <button
          type="button"
          onClick={handleAcceptAll}
          className="px-4 py-1.5 text-xs font-semibold bg-stone-900 hover:bg-amber-800 text-white rounded-full transition-colors shadow-2xs cursor-pointer"
        >
          {copy.all}
        </button>
      </div>
    </aside>
  );
};
