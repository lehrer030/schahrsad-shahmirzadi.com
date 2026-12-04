import React, { useState } from 'react';
import { X, Mail, Scale, ExternalLink, RotateCcw, Check } from 'lucide-react';
import type { Language } from '../data/photographyData';

interface LegalModalProps {
  type: 'impressum' | 'datenschutz';
  isOpen: boolean;
  onClose: () => void;
  currentLang: Language;
}

export const LegalModal: React.FC<LegalModalProps> = ({
  type,
  isOpen,
  onClose,
  currentLang
}) => {
  const [consentResetDone, setConsentResetDone] = useState(false);

  if (!isOpen) return null;

  const handleResetConsent = () => {
    try {
      localStorage.removeItem('schirzan_cookie_consent');
    } catch {
      // ignore storage errors
    }
    window.dispatchEvent(new Event('schirzan-consent-change'));
    window.dispatchEvent(new Event('schirzan-reopen-consent'));
    setConsentResetDone(true);
    setTimeout(() => setConsentResetDone(false), 3000);
  };

  const modalTitle =
    type === 'impressum'
      ? currentLang === 'fa'
        ? 'شناسنامه سایت و اطلاعات حقوقی (Impressum)'
        : currentLang === 'fr'
        ? 'Mentions légales (Impressum)'
        : currentLang === 'it'
        ? 'Note legali (Impressum)'
        : currentLang === 'tr'
        ? 'Künye ve Yasal Bilgiler (Impressum)'
        : 'Impressum / Legal Notice'
      : currentLang === 'fa'
      ? 'سیاست حفظ حریم خصوصی (Datenschutzerklärung)'
      : currentLang === 'fr'
      ? 'Politique de confidentialité (Datenschutzerklärung)'
      : currentLang === 'it'
      ? 'Informativa sulla privacy (Datenschutzerklärung)'
      : currentLang === 'tr'
      ? 'Gizlilik Politikası (Datenschutzerklärung)'
      : 'Datenschutzerklärung / Privacy Policy';

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/70 backdrop-blur-sm p-4 sm:p-6 animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="relative bg-white w-full max-w-4xl max-h-[88vh] overflow-y-auto rounded-3xl p-6 sm:p-10 shadow-2xl border border-stone-200 text-stone-800"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-stone-200 pb-5 mb-6">
          <div className="flex items-center gap-2">
            <Scale className="w-5 h-5 text-amber-800 shrink-0" />
            <h2 className="text-xl sm:text-2xl font-serif font-bold text-stone-900">
              {modalTitle}
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 text-stone-600 hover:text-stone-950 hover:bg-stone-100 rounded-full transition-colors cursor-pointer"
            aria-label="Schließen"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        {type === 'impressum' ? (
          <div className="space-y-6 text-sm leading-relaxed text-stone-700">
            <div>
              <h3 className="text-base font-serif font-bold text-stone-900 mb-2">
                Angaben gemäß § 5 DDG (Digitale-Dienste-Gesetz)
              </h3>
              <div className="space-y-3">
                <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 space-y-1">
                  <p className="font-semibold text-stone-900">Künstlerin &amp; Anbieterin (Inhalt) / Artist &amp; Provider:</p>
                  <p className="text-stone-900 font-medium">Schahrsad Shahmirzadi (SchirZan)</p>
                  <p className="text-stone-700">c/o Sammy Richter, Krummestr. 26, 10627 Berlin, Deutschland</p>
                  <p>
                    E-Mail:{' '}
                    <a href="mailto:contact@schirzan.com" className="text-amber-800 hover:underline font-medium">
                      contact@schirzan.com
                    </a>
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 space-y-1">
                  <p className="font-semibold text-stone-900">Technische Betreuung &amp; Webdesign / Technical Administration:</p>
                  <p className="text-stone-900 font-medium">Emanuel Jurgait</p>
                  <p className="text-stone-700">Weißenburger Str. 33, 13595 Berlin, Deutschland</p>
                  <p>
                    E-Mail:{' '}
                    <a href="mailto:info@re-mint.online" className="text-amber-800 hover:underline font-medium">
                      info@re-mint.online
                    </a>
                    {' · '}
                    Telefon:{' '}
                    <a href="tel:+493027995412" className="text-amber-800 hover:underline font-medium">
                      +49 (0) 30 27995412
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-base font-serif font-bold text-stone-900 mb-2">
                Kontakt / Contact
              </h3>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-800 shrink-0" />
                <span>
                  Redaktion &amp; Werke:{' '}
                  <a href="mailto:contact@schirzan.com" className="text-amber-800 hover:underline font-medium">
                    contact@schirzan.com
                  </a>
                </span>
              </p>
              <p className="flex items-center gap-2 mt-1">
                <Mail className="w-4 h-4 text-amber-800 shrink-0" />
                <span>
                  Technischer Kontakt:{' '}
                  <a href="mailto:info@re-mint.online" className="text-amber-800 hover:underline font-medium">
                    info@re-mint.online
                  </a>
                </span>
              </p>
              <p className="mt-2 text-xs text-stone-600">
                Offizielle Domains:{' '}
                <a href="https://schirzan.com" target="_blank" rel="noopener noreferrer" className="text-amber-800 hover:underline font-medium">
                  schirzan.com
                </a>{' '}
                ·{' '}
                <a href="https://schahrsad-shahmirzadi.com" target="_blank" rel="noopener noreferrer" className="text-amber-800 hover:underline font-medium">
                  schahrsad-shahmirzadi.com
                </a>
              </p>
            </div>

            <div>
              <h3 className="text-base font-serif font-bold text-stone-900 mb-2">
                Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV (Medienstaatsvertrag)
              </h3>
              <p className="font-semibold text-stone-900">Schahrsad Shahmirzadi (SchirZan)</p>
              <p className="text-stone-700">c/o Sammy Richter, Krummestr. 26, 10627 Berlin, Deutschland</p>
              <p>
                E-Mail:{' '}
                <a href="mailto:contact@schirzan.com" className="text-amber-800 hover:underline font-medium">
                  contact@schirzan.com
                </a>
              </p>
            </div>

            <hr className="border-stone-200 my-4" />

            <div>
              <h4 className="font-serif font-bold text-stone-900 text-sm mb-1">Haftung für Inhalte (§ 7 Abs. 1 DDG)</h4>
              <p className="text-xs text-stone-700 leading-relaxed font-normal">
                Als Diensteanbieter sind wir gemäß § 7 Abs. 1 DDG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 DDG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen. Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt; für die Richtigkeit, Vollständigkeit und Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen.
              </p>
            </div>

            <div>
              <h4 className="font-serif font-bold text-stone-900 text-sm mb-1">Haftung für Links / Liability for Links</h4>
              <p className="text-xs text-stone-700 leading-relaxed font-normal">
                Unser Angebot enthält Links zu externen Websites Dritter, auf deren Inhalte wir keinen Einfluss haben. Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.
              </p>
            </div>

            <div>
              <h4 className="font-serif font-bold text-stone-900 text-sm mb-1">Urheberrecht / Copyright</h4>
              <p className="text-xs text-stone-700 leading-relaxed font-normal">
                Die durch die Seitenbetreiber erstellten Inhalte und Werke (insbesondere Photographien und Bildserien) auf diesen Seiten unterliegen dem deutschen Urheberrecht. Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes bedürfen der schriftlichen Zustimmung der jeweiligen Autorin bzw. Erstellerin Schahrsad Shahmirzadi (SchirZan). Jedes Photo trägt das urheberrechtliche Schutzzeichen.
              </p>
            </div>

            <div>
              <h4 className="font-serif font-bold text-stone-900 text-sm mb-1">Verbraucherstreitbeilegung (§ 36 VSBG)</h4>
              <p className="text-xs text-stone-700 leading-relaxed font-normal">
                Wir sind nicht bereit und nicht verpflichtet, an Streitbeilegungsverfahren vor einer Verbraucherschlichtungsstelle teilzunehmen.
              </p>
            </div>

            <p className="text-xs text-stone-600 pt-2">Stand: Dezember 2026</p>
          </div>
        ) : (
          <div className="space-y-6 text-sm leading-relaxed text-stone-700">
            <div>
              <h3 className="text-base font-serif font-bold text-stone-900 mb-2">
                {currentLang === 'fa'
                  ? '۱. اطلاعات عمومی و مبانی قانونی'
                  : currentLang === 'en'
                  ? '1. General Information & Legal Basis'
                  : '1. Allgemeine Hinweise & Rechtsgrundlagen'}
              </h3>
              <p className="font-normal text-stone-700 text-xs sm:text-sm leading-relaxed">
                {currentLang === 'fa'
                  ? 'حفاظت از داده‌های شخصی شما برای من اهمیت ویژه‌ای دارد. من با اطلاعات شخصی شما محرمانه و مطابق با مقررات عمومی حفاظت از داده‌های اتحادیه اروپا (DSGVO) و قانون حفاظت از داده‌های دیجیتال آلمان (TDDDG) رفتار می‌کنم.'
                  : currentLang === 'en'
                  ? 'Protecting your personal data is particularly important to me. I process personal data confidentially and strictly in accordance with the EU General Data Protection Regulation (GDPR) and the German Telecommunications Digital Services Data Protection Act (TDDDG). This website uses no advertising trackers and self-hosts all fonts locally.'
                  : 'Der Schutz Ihrer persönlichen Daten ist mir ein besonderes Anliegen. Ich verarbeite Ihre personenbezogenen Daten ausschließlich auf Grundlage der gesetzlichen Bestimmungen (DSGVO, BDSG und TDDDG). Diese Website verzichtet vollständig auf Werbe-Tracking und Analyse-Tools und lädt alle Schriftarten lokal vom eigenen Server.'}
              </p>
            </div>

            <div>
              <h3 className="text-base font-serif font-bold text-stone-900 mb-2">
                {currentLang === 'fa'
                  ? '۲. مسئول پردازش داده‌ها'
                  : currentLang === 'en'
                  ? '2. Data Controller'
                  : '2. Verantwortliche Stelle (Art. 4 Nr. 7 DSGVO)'}
              </h3>
              <div className="space-y-2 text-stone-700 text-xs sm:text-sm p-4 rounded-2xl bg-stone-50 border border-stone-200">
                <p className="font-semibold text-stone-900">Schahrsad Shahmirzadi (SchirZan)</p>
                <p>c/o Sammy Richter, Krummestr. 26, 10627 Berlin, Deutschland</p>
                <p>
                  E-Mail:{' '}
                  <a href="mailto:contact@schirzan.com" className="text-amber-800 hover:underline font-medium">
                    contact@schirzan.com
                  </a>
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-base font-serif font-bold text-stone-900 mb-2">
                {currentLang === 'fa'
                  ? '۳. میزبانی وب (IONOS SE) و فایل‌های لاگ سرور'
                  : currentLang === 'en'
                  ? '3. Web Hosting (IONOS SE) & Server Log Files'
                  : '3. Hosting (IONOS SE) & Server-Log-Dateien'}
              </h3>
              <p className="text-xs sm:text-sm text-stone-700 font-normal leading-relaxed">
                {currentLang === 'en'
                  ? 'This website is hosted by IONOS SE, Elgendorfer Str. 57, 56410 Montabaur, Germany. When you access this website, the hosting provider automatically collects server log files (browser type/version, operating system, referrer URL, hostname, time of request, and anonymised/truncated IP address). Processing is based on legitimate interest (Art. 6(1)(f) GDPR) to ensure secure, stable delivery. A Data Processing Agreement (AVV) pursuant to Art. 28 GDPR is in place.'
                  : 'Diese Website wird bei der IONOS SE, Elgendorfer Str. 57, 56410 Montabaur, Deutschland gehostet. Beim Aufruf der Website erhebt der Hoster automatisch Server-Log-Dateien (Browsertyp/-version, Betriebssystem, Referrer-URL, Hostname, Uhrzeit der Anfrage und gekürzte/anonymisierte IP-Adresse). Die Verarbeitung erfolgt auf Grundlage unseres berechtigten Interesses an einer sicheren und stabilen Bereitstellung der Website gemäß Art. 6 Abs. 1 lit. f DSGVO. Mit dem Hoster besteht ein Vertrag zur Auftragsverarbeitung (AVV) nach Art. 28 DSGVO. Logfiles werden regelmäßig automatisch gelöscht.'}
              </p>
            </div>

            <div>
              <h3 className="text-base font-serif font-bold text-stone-900 mb-2">
                {currentLang === 'fa'
                  ? '۴. ذخیره‌سازی محلی و فونت‌ها (بدون کوکی ردیابی)'
                  : currentLang === 'en'
                  ? '4. Local Storage & Self-Hosted Fonts (No Tracking Cookies)'
                  : '4. Lokale Speicherung, Schriftarten & Einwilligungsverwaltung'}
              </h3>
              <p className="text-xs sm:text-sm text-stone-700 font-normal leading-relaxed">
                {currentLang === 'en'
                  ? 'All web fonts (Cinzel, Plus Jakarta Sans, Vazirmatn) are hosted locally on our server — no connection to Google Fonts servers takes place. We do not set advertising or analytics cookies. Only technically necessary preferences (your selected language and your privacy decision for external media) are stored locally in your browser (localStorage) pursuant to § 25(2) No. 2 TDDDG.'
                  : 'Alle verwendeten Schriftarten (Cinzel, Plus Jakarta Sans, Vazirmatn) sind lokal auf unserem eigenen Server eingebunden – es erfolgt keine Verbindung zu Servern von Google Fonts. Wir setzen keine Werbe- oder Analyse-Cookies ein. Im lokalen Speicher Ihres Browsers (localStorage) werden ausschließlich technisch notwendige Einstellungen gespeichert (Ihre gewählte Anzeigesprache sowie Ihre Datenschutz-Auswahl für externe Medien; Rechtsgrundlage: § 25 Abs. 2 Nr. 2 TDDDG).'}
              </p>
              <div className="mt-3">
                <button
                  type="button"
                  onClick={handleResetConsent}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-semibold transition-colors cursor-pointer"
                >
                  {consentResetDone ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-700" />
                      <span>Einstellungen zurückgesetzt – Auswahl-Banner geöffnet</span>
                    </>
                  ) : (
                    <>
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Datenschutz-Einwilligung widerrufen / ändern</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div>
              <h3 className="text-base font-serif font-bold text-stone-900 mb-2">
                {currentLang === 'fa'
                  ? '۵. ویدیوهای یوتیوب (محافظت دو کلیکی)'
                  : currentLang === 'en'
                  ? '5. Embedded YouTube Videos (2-Click Privacy Shield)'
                  : '5. Eingebettete YouTube-Videos (2-Klick-Verfahren)'}
              </h3>
              <p className="text-xs sm:text-sm text-stone-700 font-normal leading-relaxed">
                {currentLang === 'en'
                  ? 'In the Sports/Kickboxing archive, two videos from YouTube (Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Ireland; parent company Google LLC, USA) are integrated via a 2-click privacy placeholder using youtube-nocookie.com. No data is transmitted to YouTube until you explicitly click "Load YouTube Video" or enable external media (Art. 6(1)(a) GDPR, § 25(1) TDDDG). Google LLC is certified under the EU-US Data Privacy Framework (DPF). You may withdraw consent at any time using the button above.'
                  : 'Im Sport-/Kickbox-Archiv sind zwei Videos der Plattform YouTube (Anbieter: Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland; Muttergesellschaft: Google LLC, USA) eingebunden. Zum Schutz Ihrer Daten nutzen wir ein 2-Klick-Verfahren im erweiterten Datenschutzmodus (youtube-nocookie.com). Erst wenn Sie aktiv auf „Video laden“ klicken oder externe Medien im Hinweisbanner freigeben, wird eine Verbindung zu Servern von Google/YouTube hergestellt und u. a. Ihre IP-Adresse übermittelt. Rechtsgrundlage ist Ihre ausdrückliche Einwilligung gemäß Art. 6 Abs. 1 lit. a DSGVO und § 25 Abs. 1 TDDDG. Google LLC ist nach dem EU-US Data Privacy Framework (DPF) zertifiziert. Sie können Ihre Einwilligung jederzeit mit Wirkung für die Zukunft über den Button in Abschnitt 4 widerrufen.'}
              </p>
            </div>

            <div>
              <h3 className="text-base font-serif font-bold text-stone-900 mb-2">
                {currentLang === 'fa'
                  ? '۶. تماس از طریق ایمیل'
                  : currentLang === 'en'
                  ? '6. Contact via Email'
                  : '6. Kontaktaufnahme per E-Mail'}
              </h3>
              <p className="text-xs sm:text-sm text-stone-700 font-normal leading-relaxed">
                {currentLang === 'en'
                  ? 'If you contact me by email (e.g. for exhibition or print inquiries), the personal data you transmit (email address, name, message content) will be stored solely to process your request (Art. 6(1)(b) GDPR for pre-contractual inquiries or Art. 6(1)(f) GDPR for general communication). Data is deleted once your inquiry has been fully resolved and no statutory retention obligations apply.'
                  : 'Wenn Sie mir per E-Mail Anfragen zukommen lassen (z. B. zu Ausstellungen, Fine-Art-Editionen oder Presse), werden Ihre übermittelten Angaben (E-Mail-Adresse, Name, Nachrichteninhalt) ausschließlich zur Bearbeitung Ihrer Anfrage und für eventuelle Anschlussfragen gespeichert. Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO (vorvertragliche Anfrage) bzw. Art. 6 Abs. 1 lit. f DSGVO (berechtigtes Interesse an der Beantwortung). Die Daten werden gelöscht, sobald sie für den Zweck nicht mehr erforderlich sind und keine gesetzlichen Aufbewahrungspflichten entgegenstehen.'}
              </p>
            </div>

            <div>
              <h3 className="text-base font-serif font-bold text-stone-900 mb-2">
                {currentLang === 'fa'
                  ? '۷. رمزگذاری SSL / TLS'
                  : currentLang === 'en'
                  ? '7. SSL / TLS Encryption'
                  : '7. SSL- bzw. TLS-Verschlüsselung'}
              </h3>
              <p className="text-xs sm:text-sm text-stone-700 font-normal leading-relaxed">
                {currentLang === 'en'
                  ? 'For security reasons and to protect confidential communications, this website uses SSL/TLS encryption (recognisable by "https://" and the padlock symbol in your browser).'
                  : 'Diese Seite nutzt aus Sicherheitsgründen und zum Schutz der Übertragung vertraulicher Inhalte eine SSL- bzw. TLS-Verschlüsselung (erkennbar an „https://“ und dem Schloss-Symbol in Ihrer Browserzeile).'}
              </p>
            </div>

            <div>
              <h3 className="text-base font-serif font-bold text-stone-900 mb-2">
                {currentLang === 'fa'
                  ? '۸. حقوق شما (DSGVO)'
                  : currentLang === 'en'
                  ? '8. Your Rights under GDPR'
                  : '8. Ihre Rechte nach der DSGVO'}
              </h3>
              <ul className="list-disc list-inside mt-2 space-y-1 text-xs text-stone-700">
                <li>Auskunft über Ihre gespeicherten personenbezogenen Daten (Art. 15 DSGVO)</li>
                <li>Berichtigung unrichtiger Daten (Art. 16 DSGVO)</li>
                <li>Löschung Ihrer gespeicherten Daten (Art. 17 DSGVO)</li>
                <li>Einschränkung der Datenverarbeitung (Art. 18 DSGVO)</li>
                <li>Datenübertragbarkeit (Art. 20 DSGVO)</li>
                <li>Widerspruch gegen die Verarbeitung (Art. 21 DSGVO)</li>
                <li>Widerruf einer erteilten Einwilligung jederzeit mit Wirkung für die Zukunft (Art. 7 Abs. 3 DSGVO)</li>
              </ul>
              <p className="text-xs text-stone-700 mt-2">
                Zur Ausübung Ihrer Rechte wenden Sie sich jederzeit an:{' '}
                <a href="mailto:contact@schirzan.com" className="text-amber-800 hover:underline font-medium">
                  contact@schirzan.com
                </a>
              </p>
            </div>

            <div>
              <h3 className="text-base font-serif font-bold text-stone-900 mb-2">
                {currentLang === 'fa'
                  ? '۹. حق شکایت به مرجع نظارتی'
                  : currentLang === 'en'
                  ? '9. Right to Lodge a Complaint with a Supervisory Authority'
                  : '9. Beschwerderecht bei der Aufsichtsbehörde (Art. 77 DSGVO)'}
              </h3>
              <p className="text-xs sm:text-sm text-stone-700 font-normal leading-relaxed">
                Im Falle datenschutzrechtlicher Verstöße steht Ihnen ein Beschwerderecht bei einer Datenschutz-Aufsichtsbehörde zu. Zuständige Behörde am Sitz der Verantwortlichen ist die{' '}
                <strong>Berliner Beauftragte für Datenschutz und Informationsfreiheit</strong>, Alt-Moabit 59–61, 10555 Berlin (
                <a href="https://www.datenschutz-berlin.de" target="_blank" rel="noopener noreferrer" className="text-amber-800 hover:underline">
                  www.datenschutz-berlin.de
                </a>
                ).
              </p>
            </div>

            <div>
              <h3 className="text-base font-serif font-bold text-stone-900 mb-2">
                {currentLang === 'fa'
                  ? '۱۰. پیوندهای خارجی (ویکی‌پدیا، جوایز و غیره)'
                  : currentLang === 'en'
                  ? '10. External Links (Wikipedia, Awards, Charity)'
                  : '10. Externe Verlinkungen (Wikipedia, Auszeichnungen, Spendenaktion)'}
              </h3>
              <p className="text-xs sm:text-sm text-stone-700 font-normal leading-relaxed">
                Diese Website enthält einfache Hyperlinks zu externen Websites Dritter (u. a. Wikipedia, internationale Fotowettbewerbe, WKU World, ECCHR). Erst beim aktiven Anklicken verlassen Sie diese Website; ab diesem Zeitpunkt gilt die Datenschutzerklärung des jeweiligen Drittanbieters.
              </p>
              <div className="mt-2.5 p-3 rounded-xl bg-stone-50 border border-stone-200 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs font-serif font-medium text-stone-900">
                  Wikipedia: Schahrsad Shahmirzadi
                </span>
                <a
                  href="https://de.wikipedia.org/wiki/Schahrsad_Shahmirzadi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 hover:text-amber-950 transition-colors"
                >
                  <span>de.wikipedia.org/wiki/Schahrsad_Shahmirzadi</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
              <p className="text-xs text-stone-600 mt-4">Stand: Dezember 2026</p>
            </div>
          </div>
        )}

        {/* Footer Close */}
        <div className="mt-8 pt-5 border-t border-stone-200 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 bg-stone-900 hover:bg-amber-800 text-white rounded-full text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer"
          >
            {currentLang === 'fa' ? 'بستن پنجره' : 'Schließen'}
          </button>
        </div>
      </div>
    </div>
  );
};
