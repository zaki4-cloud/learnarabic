import React from 'react';
import { Settings, BookOpen, GraduationCap, Eye, Edit3, Share2 } from 'lucide-react';

interface NavbarProps {
  onOpenShareModal?: () => void;
  onOpenTeacherModal: () => void;
  activeSection: string;
  onNavigateSection: (sectionId: string) => void;
  progressPercent: number;
  isTeacherMode: boolean;
  onToggleTeacherMode: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenTeacherModal,
  activeSection,
  onNavigateSection,
  progressPercent,
  isTeacherMode,
  onToggleTeacherMode,
  onOpenShareModal,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4 sm:gap-8 h-16">
        {/* Zone 1: Brand wordmark */}
        <div className="flex items-center gap-3 whitespace-nowrap shrink-0">
          <button
            type="button"
            onClick={() => onNavigateSection('units')}
            className="flex items-center gap-2.5 text-right cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 to-purple-600 text-white flex items-center justify-center font-bold font-arabic text-xl shadow-xs group-hover:scale-105 transition-transform">
              ض
            </div>
            <div>
              <span className="text-base sm:text-lg font-bold tracking-tight text-slate-900 block leading-tight">
                ערבית בכיף
              </span>
              <span className="text-[11px] text-slate-500 block leading-none font-medium">
                לומדים אותיות ומילים
              </span>
            </div>
          </button>
        </div>

        {/* Zone 2: Navigation links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-slate-600">
          <button
            type="button"
            onClick={() => onNavigateSection('units')}
            className={`hover:text-indigo-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeSection === 'units' ? 'text-indigo-600 font-semibold' : ''
            }`}
          >
            יחידות לימוד
          </button>

          <button
            type="button"
            onClick={() => onNavigateSection('letter-studio')}
            className={`hover:text-indigo-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeSection === 'letter-studio' ? 'text-indigo-600 font-semibold' : ''
            }`}
          >
            הדמיית כתיבה
          </button>

          <button
            type="button"
            onClick={() => onNavigateSection('practice-drill')}
            className={`hover:text-indigo-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeSection === 'practice-drill' ? 'text-indigo-600 font-semibold' : ''
            }`}
          >
            מבדק ידע
          </button>

          <button
            type="button"
            onClick={() => onNavigateSection('google-form')}
            className={`hover:text-indigo-600 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              activeSection === 'google-form' ? 'text-indigo-600 font-semibold' : ''
            }`}
          >
            משימת סיכום
          </button>
        </nav>

        {/* Zone 3: Mode Toggle & Action */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          {/* Student Progress Bar (visible in student mode) */}
          {!isTeacherMode && (
            <div className="hidden sm:flex items-center gap-2 text-xs text-slate-500 pl-2">
              <span>התקדמות:</span>
              <div className="w-16 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-emerald-500 transition-all duration-500"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <span className="font-mono tabular-nums text-slate-700 font-semibold">
                {progressPercent}%
              </span>
            </div>
          )}

                    {/* Share with Students Button */}
          {onOpenShareModal && (
            <button
              type="button"
              onClick={onOpenShareModal}
              className="flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 text-xs font-semibold rounded-xl border border-indigo-200 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 transition-all cursor-pointer whitespace-nowrap shadow-2xs"
              title="שיתוף קישור ישיר לתלמידים וקוד QR"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>שיתוף לתלמידים</span>
            </button>
          )}

          {/* Toggle between Teacher Mode and Student View - only visible when Teacher Mode is already active! */}
          {isTeacherMode && (
            <button
              type="button"
              onClick={onToggleTeacherMode}
              className="flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 text-xs font-semibold rounded-xl border bg-amber-500 hover:bg-amber-600 text-white border-amber-500 shadow-xs cursor-pointer whitespace-nowrap"
              title="לחצו למעבר לתצוגת תלמיד נקייה ונעילת עריכה"
            >
              <GraduationCap className="w-4 h-4" />
              <span>חזרה למצב תלמיד</span>
            </button>
          )}

          {/* Settings / Curriculum Reordering Modal */}
          {isTeacherMode && (
            <button
              type="button"
              onClick={onOpenTeacherModal}
              className="flex items-center gap-1.5 px-3 py-1.5 sm:px-3.5 sm:py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl transition-colors whitespace-nowrap cursor-pointer"
              title="ניהול סדר הפרקים וגיבוי מערך שיעור"
            >
              <Settings className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">ניהול סדר פרקים</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
