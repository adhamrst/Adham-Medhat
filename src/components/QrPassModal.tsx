import { useEffect, useState } from 'react';
import { Check, Copy, Download, Globe, QrCode, Share2, UserRound, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import QRCode from 'qrcode';
import { Language, UI_COPY } from '../data/profileData';
import { buildVCardString } from '../utils/portfolioLogic';
import { useDialogFocus } from '../utils/useDialogFocus';
import { EDITORIAL_EASE } from './MotionPrimitives';

interface QrPassModalProps {
  isOpen: boolean;
  lang: Language;
  onClose: () => void;
}

type QrMode = 'website' | 'vcard';

const OFFICIAL_URL = 'https://adham.rstcentral.com/';

export function QrPassModal({ isOpen, lang, onClose }: QrPassModalProps) {
  const [mode, setMode] = useState<QrMode>('website');
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [copied, setCopied] = useState(false);
  const dialogPanel = useDialogFocus(isOpen);

  useEffect(() => {
    if (!isOpen) return;
    let active = true;
    const payload = mode === 'website' ? OFFICIAL_URL : buildVCardString();

    QRCode.toDataURL(payload, {
      errorCorrectionLevel: mode === 'website' ? 'H' : 'M',
      margin: 2,
      width: 440,
      color: {
        dark: '#070709',
        light: '#F8F7F2',
      },
    })
      .then((url) => {
        if (active) setQrDataUrl(url);
      })
      .catch(() => {
        if (active) setQrDataUrl('');
      });

    return () => {
      active = false;
    };
  }, [isOpen, mode]);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  const handleDownloadPng = () => {
    if (!qrDataUrl) return;
    const anchor = document.createElement('a');
    anchor.href = qrDataUrl;
    anchor.download =
      mode === 'website' ? 'adham-medhat-website-qr.png' : 'adham-medhat-contact-vcard-qr.png';
    document.body.appendChild(anchor);
    anchor.click();
    document.body.removeChild(anchor);
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(OFFICIAL_URL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: lang === 'ar' ? 'أدهم مدحت (@adhamrst)' : 'Adham Medhat (@adhamrst)',
          text:
            lang === 'ar'
              ? 'الموقع الرسمي وبطاقة التواصل الرقمية لأدهم مدحت — جامعة حورس وRST Central.'
              : 'Official digital contact pass and portfolio for Adham Medhat — Horus University & RST Central.',
          url: OFFICIAL_URL,
        });
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
      }
    }
    await handleCopyLink();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="qr-pass-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-scrim/90 p-4 sm:p-6 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            ref={dialogPanel}
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.34, ease: EDITORIAL_EASE }}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[calc(100dvh-2rem)] w-full max-w-md overflow-y-auto rounded-2xl border border-hairline bg-surface sm:max-h-[calc(100dvh-3rem)]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-hairline px-5 py-4 sm:px-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-medium text-accent">
                  <QrCode className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>@adhamrst</span>
                </div>
                <h3
                  id="qr-pass-modal-title"
                  className="font-editorial mt-1 text-2xl font-semibold text-ink"
                >
                  {UI_COPY.qrPass.modalTitle[lang]}
                </h3>
              </div>

              <button
                type="button"
                data-dialog-focus
                onClick={onClose}
                aria-label={UI_COPY.qrPass.close[lang]}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-control bg-surface-inset text-ink transition-colors hover:border-accent hover:text-accent cursor-pointer"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="p-5 sm:p-6">
              <p className="text-xs leading-5 text-ink-muted">{UI_COPY.qrPass.modalSubtitle[lang]}</p>

              {/* Mode Switcher */}
              <div
                role="group"
                aria-label={UI_COPY.qrPass.modalTitle[lang]}
                className="mt-4 grid grid-cols-2 gap-2 rounded-xl border border-control bg-surface-inset p-1"
              >
                <button
                  type="button"
                  aria-pressed={mode === 'website'}
                  onClick={() => setMode('website')}
                  className={`inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    mode === 'website'
                      ? 'bg-accent text-on-accent'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{UI_COPY.qrPass.modeWebsite[lang]}</span>
                </button>
                <button
                  type="button"
                  aria-pressed={mode === 'vcard'}
                  onClick={() => setMode('vcard')}
                  className={`inline-flex min-h-10 items-center justify-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition-colors cursor-pointer ${
                    mode === 'vcard'
                      ? 'bg-accent text-on-accent'
                      : 'text-ink-muted hover:text-ink'
                  }`}
                >
                  <UserRound className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{UI_COPY.qrPass.modeVcard[lang]}</span>
                </button>
              </div>

              {/* Scannable High-Contrast Ivory QR Stage */}
              <div className="mt-5 flex flex-col items-center rounded-2xl border border-accent/45 bg-surface-inset p-5">
                <div className="max-w-full overflow-hidden rounded-xl bg-[#F8F7F2] p-3 shadow-md">
                  {qrDataUrl ? (
                    <img
                      src={qrDataUrl}
                      alt={
                        mode === 'website'
                          ? 'QR code for https://adham.rstcentral.com/'
                          : 'QR code for Adham Medhat vCard contact'
                      }
                      width={440}
                      height={440}
                      className="aspect-square h-auto w-52 object-contain sm:w-56"
                    />
                  ) : (
                    <div className="flex aspect-square w-52 max-w-full items-center justify-center text-xs text-[#070709] sm:w-56">
                      Loading QR…
                    </div>
                  )}
                </div>

                <p className="font-editorial mt-4 text-xl font-semibold text-ink">
                  {lang === 'ar' ? 'أدهم مدحت' : 'Adham Medhat'}
                </p>
                <p className="mt-0.5 text-center text-xs text-accent" dir="ltr">
                  {mode === 'website' ? 'adham.rstcentral.com' : '@adhamrst · Horus University · RST Central'}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="mt-5 space-y-2.5">
                <div className="grid grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopyLink}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-control bg-surface-raised px-4 py-2.5 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent cursor-pointer"
                  >
                    {copied ? (
                      <Check className="h-4 w-4 text-accent" aria-hidden="true" />
                    ) : (
                      <Copy className="h-4 w-4 text-accent" aria-hidden="true" />
                    )}
                    <span>{copied ? UI_COPY.qrPass.copiedUrl[lang] : UI_COPY.qrPass.copyUrl[lang]}</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleDownloadPng}
                    className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-accent px-4 py-2.5 text-xs font-semibold text-on-accent transition-colors hover:bg-accent-hover cursor-pointer"
                  >
                    <Download className="h-4 w-4" aria-hidden="true" />
                    <span>{UI_COPY.qrPass.downloadPng[lang]}</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleNativeShare}
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-control bg-surface-inset px-4 py-2.5 text-xs font-medium text-ink-warm transition-colors hover:border-accent hover:text-accent cursor-pointer"
                >
                  <Share2 className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span>{UI_COPY.qrPass.sharePass[lang]}</span>
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
