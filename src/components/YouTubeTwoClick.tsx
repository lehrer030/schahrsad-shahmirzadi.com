import React, { useEffect, useState } from 'react';
import { Play, ShieldCheck, ExternalLink } from 'lucide-react';
import type { Language } from '../data/photographyData';

interface YouTubeTwoClickProps {
  videoId: string;
  title: string;
  currentLang: Language;
  externalUrl?: string;
}

export const YouTubeTwoClick: React.FC<YouTubeTwoClickProps> = ({
  videoId,
  title,
  currentLang,
  externalUrl,
}) => {
  const [loaded, setLoaded] = useState<boolean>(() => {
    try {
      return localStorage.getItem('schirzan_cookie_consent') === 'all';
    } catch {
      return false;
    }
  });

  useEffect(() => {
    const onConsentChange = () => {
      try {
        setLoaded(localStorage.getItem('schirzan_cookie_consent') === 'all');
      } catch {
        setLoaded(false);
      }
    };
    window.addEventListener('schirzan-consent-change', onConsentChange);
    return () => window.removeEventListener('schirzan-consent-change', onConsentChange);
  }, []);

  const watchUrl = externalUrl || `https://www.youtube.com/watch?v=${videoId}`;

  if (loaded) {
    return (
      <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-stone-950 border border-stone-200/80 shadow-2xs">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=0&rel=0`}
          title={title}
          className="w-full h-full border-0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
        />
      </div>
    );
  }

  const noticeText =
    currentLang === 'fa'
      ? 'برای حفظ حریم خصوصی، این ویدیو تا پیش از کلیک شما از سرورهای یوتیوب (گوگل) بارگذاری نمی‌شود.'
      : currentLang === 'en'
      ? 'To protect your privacy, this video is not loaded until you click. Loading establishes a connection to YouTube (Google Ireland Ltd. / USA).'
      : currentLang === 'fr'
      ? 'Pour protéger votre vie privée, cette vidéo ne se charge qu’après votre clic (connexion à YouTube / Google).'
      : currentLang === 'it'
      ? 'Per tutelare la tua privacy, il video viene caricato solo dopo il tuo clic (connessione a YouTube / Google).'
      : currentLang === 'tr'
      ? 'Gizliliğinizi korumak için bu video yalnızca tıklamanızla yüklenir (YouTube / Google bağlantısı kurulur).'
      : 'Datenschutzhinweis (2-Klick-Schutz): Erst nach Ihrem Klick wird eine Verbindung zu YouTube (Google Ireland Ltd. / USA) hergestellt und das Video geladen.';

  const loadLabel =
    currentLang === 'fa'
      ? 'بارگذاری ویدیو (یوتیوب)'
      : currentLang === 'en'
      ? 'Load YouTube Video'
      : currentLang === 'fr'
      ? 'Charger la vidéo YouTube'
      : currentLang === 'it'
      ? 'Carica video YouTube'
      : currentLang === 'tr'
      ? 'YouTube Videosunu Yükle'
      : 'Video laden (YouTube)';

  return (
    <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-gradient-to-br from-stone-900 via-stone-950 to-stone-900 border border-stone-300/80 shadow-2xs flex flex-col items-center justify-center p-4 sm:p-6 text-center text-white">
      <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-mono uppercase tracking-wider text-amber-300 mb-3">
        <ShieldCheck className="w-3.5 h-3.5" />
        <span>DSGVO 2-Klick-Schutz</span>
      </div>

      <p className="font-serif font-semibold text-sm sm:text-base text-white mb-2 line-clamp-1 max-w-md">
        {title}
      </p>

      <p className="text-[11px] sm:text-xs text-stone-300 leading-relaxed max-w-md mb-4">
        {noticeText}
      </p>

      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => setLoaded(true)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-600 hover:bg-amber-500 text-white text-xs font-semibold tracking-wide transition-colors shadow-md cursor-pointer"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          <span>{loadLabel}</span>
        </button>

        <a
          href={watchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-white/10 hover:bg-white/20 text-stone-200 text-xs font-medium transition-colors"
        >
          <span>YouTube</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </div>
  );
};
