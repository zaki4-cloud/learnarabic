import React, { useState, useEffect } from 'react';
import {
  X,
  Copy,
  Check,
  ExternalLink,
  QrCode,
  Share2,
  Smartphone,
  Monitor,
  Download,
  FileArchive,
  Globe,
} from 'lucide-react';

interface ShareModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentUnitTitle?: string;
}

export const ShareModal: React.FC<ShareModalProps> = ({
  isOpen,
  onClose,
  currentUnitTitle,
}) => {
  const [copied, setCopied] = useState(false);
  const [showQr, setShowQr] = useState(false);

  // Close on Escape key and prevent background scroll
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    // Save previous overflow style and lock body scroll
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Construct absolute student link
  const origin = typeof window !== 'undefined' ? window.location.origin : '';
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '';
  const studentUrl = `${origin}${pathname}?mode=student`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(studentUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
      const input = document.createElement('input');
      input.value = studentUrl;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const whatsappMessage = encodeURIComponent(
    `שלום תלמידים יקרים! מוזמנים להיכנס לאתר הלימודי "ערבית בכיף" לתרגול אותיות, אנימציות כתיבה ומבדקים:\n${studentUrl}`
  );
  const whatsappUrl = `https://api.whatsapp.com/send?text=${whatsappMessage}`;

  // Direct QR Code using free qrserver API
  const qrCodeImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=240x240&data=${encodeURIComponent(
    studentUrl
  )}&margin=10`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2.5 sm:p-4 bg-slate-900/70 backdrop-blur-xs overflow-y-auto animate-in fade-in duration-200"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      <div
        className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[92dvh] sm:max-h-[88vh] flex flex-col border border-slate-200 overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header - Fixed & High Contrast */}
        <div className="bg-gradient-to-r from-indigo-600 to-indigo-700 p-4 sm:p-5 text-white flex items-center justify-between shrink-0 shadow-xs">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-white/20">
              <Share2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="font-bold text-base sm:text-lg leading-tight">שיתוף האתר לתלמידים</h3>
              <p className="text-xs text-indigo-100">קישור ישיר למצב למידה עצמית ותרגול נקי</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-white hover:bg-white/20 active:bg-white/30 active:scale-95 transition-all touch-manipulation cursor-pointer flex items-center justify-center min-w-[38px] min-h-[38px]"
            title="סגור חלון"
            aria-label="סגור חלון שיתוף"
          >
            <X className="w-6 h-6 sm:w-5 sm:h-5" />
          </button>
        </div>

        {/* Content - Scrollable on mobile and desktop */}
        <div
          className="p-4 sm:p-5 space-y-4 text-right flex-1 overflow-y-auto overscroll-contain"
          dir="rtl"
        >
          {/* Explanation badge */}
          <div className="p-3.5 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-emerald-900 space-y-2">
            <p className="font-bold flex items-center gap-1.5 text-emerald-800">
              <Monitor className="w-4 h-4 text-emerald-600" />
              איך התלמידים רואים את האתר?
            </p>
            <p className="text-emerald-700 leading-relaxed">
              הקישור פותח ישירות את <strong>מצב התלמיד</strong>: האתר מוצג באופן נקי ומזמין עם אנימציות הכתיבה, לוח הציור והשמע, ללא כפתורי עריכה וניהול של מורה.
            </p>
            <div className="pt-1.5 border-t border-emerald-200/60 text-[11px] text-emerald-800 space-y-1 font-medium">
              <p>✨ <strong>ללא צורך בהרשמה:</strong> האתר אינו דורש שום מייל, סיסמה או רישום מהתלמידים.</p>
              <p>🔒 <strong>נעול לחלוטין לעריכה:</strong> הקישור מציג את התכנים הלימודיים בלבד. לתלמידים אין שום גישה או יכולת לשנות תכנים באתר.</p>
            </div>
          </div>

          {/* Copy URL Box */}
          <div className="space-y-1.5">
            <label className="block text-xs font-semibold text-slate-700">
              קישור ישיר לשליחה לתלמידים:
            </label>
            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={studentUrl}
                className="w-full text-xs font-mono bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-slate-700 select-all focus:outline-hidden"
              />
              <button
                type="button"
                onClick={handleCopy}
                className={`flex items-center gap-1.5 px-4 py-2.5 text-xs font-bold rounded-xl shrink-0 transition-all cursor-pointer touch-manipulation ${
                  copied
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-xs active:scale-95'
                }`}
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>הועתק!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>העתק</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
            {/* WhatsApp Share */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shadow-xs transition-colors touch-manipulation"
            >
              <Smartphone className="w-4 h-4" />
              <span>שליחה בוואטסאפ (WhatsApp)</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </a>

            {/* QR Code toggle */}
            <button
              type="button"
              onClick={() => setShowQr(!showQr)}
              className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors cursor-pointer touch-manipulation"
            >
              <QrCode className="w-4 h-4 text-indigo-600" />
              <span>{showQr ? 'הסתרת קוד QR' : 'הצגת קוד QR לסריקה'}</span>
            </button>
          </div>

          {/* QR Code Section (Collapsible) */}
          {showQr && (
            <div className="p-4 bg-slate-50 border border-slate-200 rounded-xl flex flex-col items-center justify-center text-center space-y-2 animate-in fade-in zoom-in-95 duration-200">
              <span className="text-xs font-semibold text-slate-600">
                סריקה באמצעות מצלמת טלפון / טאבלט:
              </span>
              <div className="bg-white p-3 rounded-xl border border-slate-200 shadow-xs">
                <img
                  src={qrCodeImageUrl}
                  alt="QR Code for student link"
                  className="w-40 h-40 object-contain mx-auto"
                />
              </div>
              <span className="text-[11px] text-slate-500">
                מתאים להקרנה בכיתה על לוח חכם כדי שהתלמידים יסרקו וייכנסו מיד
              </span>
            </div>
          )}

          {/* Quick open in new tab */}
          <div className="pt-1 text-center">
            <a
              href={studentUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs text-indigo-600 hover:text-indigo-800 font-medium transition-colors p-1"
            >
              <span>פתיחת האתר בתצוגת תלמיד בחלון חדש</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* GitHub Export / Download Section */}
          <div className="pt-3 border-t border-slate-200/80 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                <Globe className="w-4 h-4 text-slate-700" />
                הורדת קבצים להעלאה ל-GitHub (גישה חופשית ללא מייל)
              </span>
            </div>
            <p className="text-[11px] text-slate-500 leading-relaxed">
              העלאת האתר ל-GitHub Pages מאפשרת לכל תלמיד לפתוח אותו באופן חופשי לחלוטין מכל מכשיר, ללא צורך בהזנת מייל או התחברות לחשבון גוגל. הקובץ הראשי נקרא <strong>index.html</strong>.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1">
              <a
                href={`./arabic_website_dist.zip?t=${Date.now()}`}
                download="arabic_website_dist.zip"
                className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-slate-900 hover:bg-black text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer text-center touch-manipulation"
              >
                <Download className="w-4 h-4 text-emerald-400" />
                <span>הורדת קבצי האתר (ZIP)</span>
              </a>
              <a
                href={`./arabic_website_source.zip?t=${Date.now()}`}
                download="arabic_website_source.zip"
                className="flex items-center justify-center gap-2 p-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors cursor-pointer text-center touch-manipulation"
              >
                <FileArchive className="w-4 h-4 text-indigo-600" />
                <span>הורדת קוד מקור מלא (ZIP)</span>
              </a>
            </div>
            <div className="text-[10px] text-emerald-800 bg-emerald-50 rounded-xl p-2.5 border border-emerald-200 leading-relaxed text-right">
              ✓ <strong>סנכרון ענן פעיל בזמן אמת!</strong> לאחר העלאת הקבצים ל-GitHub, כל הוספה או עדכון של טפסי Google Forms ותכנים מתעדכנים ישירות בענן ומוצגים לכל התלמידים מיידית, ללא צורך להוריד מחדש קבצי ZIP או לעדכן שוב את GitHub.
            </div>
          </div>
        </div>

        {/* Footer - Always Visible & Reachable */}
        <div className="p-3 sm:p-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between shrink-0">
          <span className="text-[11px] text-slate-400 hidden sm:inline">ניתן ללחוץ מחוץ לחלון לסגירה</span>
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-6 py-2.5 text-xs font-bold text-slate-700 hover:text-slate-900 bg-white border border-slate-300 rounded-xl shadow-xs hover:bg-slate-100 active:scale-95 transition-all cursor-pointer touch-manipulation text-center"
          >
            סגור חלון
          </button>
        </div>
      </div>
    </div>
  );
};
