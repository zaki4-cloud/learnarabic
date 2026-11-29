import React, { useState } from 'react';
import {
  ExternalLink,
  ClipboardCheck,
  Edit3,
  Plus,
  Trash2,
  HardDrive,
  FileSpreadsheet,
  Check,
  X,
  AlertCircle,
  Cloud,
} from 'lucide-react';
import { LearningUnit, GoogleFormItem } from '../types/curriculum';

interface GoogleFormTaskCardProps {
  unit: LearningUnit;
  isTeacherMode?: boolean;
  onUpdateUnitForms?: (forms: GoogleFormItem[]) => void;
  onOpenTeacherEdit?: () => void;
}

export const GoogleFormTaskCard: React.FC<GoogleFormTaskCardProps> = ({
  unit,
  isTeacherMode = false,
  onUpdateUnitForms,
  onOpenTeacherEdit,
}) => {
  // Normalize existing forms list (supports 1 to 4 forms with backward compatibility)
  const forms: GoogleFormItem[] = React.useMemo(() => {
    if (unit.googleForms && Array.isArray(unit.googleForms) && unit.googleForms.length > 0) {
      return unit.googleForms.filter((f) => f && f.url && f.url.trim() !== '');
    }
    const legacyUrl = unit.googleFormUrl?.trim();
    if (
      legacyUrl &&
      legacyUrl !== '' &&
      !legacyUrl.startsWith('—') &&
      !legacyUrl.includes('example_')
    ) {
      return [
        {
          id: 'legacy-form-1',
          title: unit.googleFormTitle?.trim() || `משימת סיכום וחזרה ב-Google Forms`,
          url: legacyUrl,
        },
      ];
    }
    return [];
  }, [unit.googleForms, unit.googleFormUrl, unit.googleFormTitle]);

  // State for adding a new form
  const [isAdding, setIsAdding] = useState<boolean>(false);
  const [newTitle, setNewTitle] = useState<string>('');
  const [newUrl, setNewUrl] = useState<string>('');
  const [addError, setAddError] = useState<string>('');

  // State for editing an existing form
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState<string>('');
  const [editUrl, setEditUrl] = useState<string>('');
  const [editError, setEditError] = useState<string>('');

  const handleStartAdd = () => {
    setNewTitle(`משימת סיכום וחזרה ${forms.length + 1}: ${unit.title}`);
    setNewUrl('');
    setAddError('');
    setIsAdding(true);
  };

  const handleCancelAdd = () => {
    setIsAdding(false);
    setNewTitle('');
    setNewUrl('');
    setAddError('');
  };

  const handleSaveNewForm = () => {
    const trimmedUrl = newUrl.trim();
    if (!trimmedUrl) {
      setAddError('יש להדביק קישור תקין לטופס Google Forms');
      return;
    }
    if (!trimmedUrl.startsWith('http://') && !trimmedUrl.startsWith('https://')) {
      setAddError('הקישור חייב להתחיל ב-https:// או http://');
      return;
    }

    const titleToUse = newTitle.trim() || `משימת סיכום ${forms.length + 1}: ${unit.title}`;
    const newFormItem: GoogleFormItem = {
      id: `form-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      title: titleToUse,
      url: trimmedUrl,
    };

    const updated = [...forms, newFormItem].slice(0, 4);
    if (onUpdateUnitForms) {
      onUpdateUnitForms(updated);
    }
    setIsAdding(false);
    setNewTitle('');
    setNewUrl('');
    setAddError('');
  };

  const handleStartEdit = (form: GoogleFormItem) => {
    setEditingId(form.id);
    setEditTitle(form.title);
    setEditUrl(form.url);
    setEditError('');
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditTitle('');
    setEditUrl('');
    setEditError('');
  };

  const handleSaveEdit = (formId: string) => {
    const trimmedUrl = editUrl.trim();
    if (!trimmedUrl) {
      setEditError('יש להדביק קישור תקין לטופס');
      return;
    }
    if (!trimmedUrl.startsWith('http://') && !trimmedUrl.startsWith('https://')) {
      setEditError('הקישור חייב להתחיל ב-https:// או http://');
      return;
    }

    const updated = forms.map((f) =>
      f.id === formId
        ? {
            ...f,
            title: editTitle.trim() || f.title,
            url: trimmedUrl,
          }
        : f
    );

    if (onUpdateUnitForms) {
      onUpdateUnitForms(updated);
    }
    setEditingId(null);
    setEditTitle('');
    setEditUrl('');
    setEditError('');
  };

  const handleDeleteForm = (formId: string) => {
    let shouldDelete = true;
    try {
      if (typeof window !== 'undefined' && 'confirm' in window) {
        shouldDelete = window.confirm('האם להסיר טופס זה מיחידת הלימוד?');
      }
    } catch {
      shouldDelete = true;
    }
    if (shouldDelete) {
      const updated = forms.filter((f) => f.id !== formId);
      if (onUpdateUnitForms) {
        onUpdateUnitForms(updated);
      }
    }
  };

  return (
    <div className="relative overflow-hidden rounded-2xl border bg-gradient-to-br from-indigo-50/80 via-white to-purple-50/40 border-indigo-100 shadow-sm p-5 sm:p-7 space-y-5">
      {/* Header bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-indigo-100/80 pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-indigo-700">
            <ClipboardCheck className="w-4 h-4" />
            <span>משימות ותרגול ב-Google Forms</span>
            <span className="text-slate-300">·</span>
            <span className="text-slate-500 font-normal">
              {forms.length > 0 ? `${forms.length} מתוך 4 טפסים פעילים` : 'טפסים לתרגול היחידה'}
            </span>
          </div>
          <h3 className="text-lg font-bold text-slate-900 mt-1 flex items-center gap-2 flex-wrap">
            <span>טופסי חזרה וסיכום: {unit.title}</span>
            {isTeacherMode && (
              <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200/80 px-2 py-0.5 rounded-full">
                <Cloud className="w-3 h-3 text-emerald-600 animate-pulse" />
                <span>סנכרון ענן פעיל בזמן אמת</span>
              </span>
            )}
          </h3>
          <p className="text-xs text-slate-600 mt-0.5">
            התלמידים יכולים לפתוח כל טופס ישירות מהשורה שלו למענה ולבדיקת הבנה עצמית.
            {isTeacherMode && ' כל הוספה או עריכה נשמרת אוטומטית בענן ומתעדכנת אצל התלמידים מיידית!'}
          </p>
        </div>

        {/* Teacher tools: Drive shortcut & Add form */}
        {isTeacherMode && (
          <div className="flex items-center gap-2 flex-wrap shrink-0">
            <a
              href="https://drive.google.com/drive/search?q=type:form"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 hover:border-emerald-300 hover:bg-emerald-50 text-slate-700 hover:text-emerald-800 text-xs font-semibold shadow-xs transition-colors cursor-pointer"
              title="פתיחת Google Drive בחיפוש טפסים כדי לבחור טופס ולהעתיק קישור"
            >
              <HardDrive className="w-3.5 h-3.5 text-emerald-600" />
              <span>מעבר ל-Drive לבחירת טופס</span>
              <ExternalLink className="w-3 h-3 text-slate-400" />
            </a>

            {forms.length < 4 && !isAdding && (
              <button
                type="button"
                onClick={handleStartAdd}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
                title="הוספת טופס גוגל פורמס חדש (עד 4 טפסים)"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>הוספת טופס ({forms.length}/4)</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* Forms List: Each form is displayed on a separate row */}
      <div className="space-y-3">
        {forms.length > 0 ? (
          forms.map((form, index) => {
            const isEditingThis = editingId === form.id;

            if (isEditingThis) {
              return (
                <div
                  key={form.id}
                  className="p-4 rounded-xl border border-indigo-200 bg-white shadow-xs space-y-3 animate-fadeIn"
                >
                  <div className="flex items-center justify-between text-xs font-bold text-indigo-900">
                    <span>עריכת טופס #{index + 1}</span>
                    <button
                      type="button"
                      onClick={handleCancelEdit}
                      className="text-slate-400 hover:text-slate-600 p-1"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div>
                      <label className="font-semibold text-slate-700 block mb-1">
                        כותרת הטופס לתלמיד
                      </label>
                      <input
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        className="w-full p-2 border border-slate-300 rounded-lg text-xs"
                        placeholder="כותרת הטופס..."
                      />
                    </div>

                    <div>
                      <label className="font-semibold text-slate-700 block mb-1">
                        קישור לטופס Google Forms (URL)
                      </label>
                      <input
                        type="text"
                        value={editUrl}
                        onChange={(e) => setEditUrl(e.target.value)}
                        className="w-full p-2 border border-slate-300 rounded-lg text-xs font-mono"
                        placeholder="https://docs.google.com/forms/d/e/.../viewform"
                        dir="ltr"
                      />
                    </div>

                    {editError && (
                      <p className="text-xs text-rose-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {editError}
                      </p>
                    )}
                  </div>

                  <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
                    <button
                      type="button"
                      onClick={handleCancelEdit}
                      className="px-3 py-1.5 text-slate-600 hover:bg-slate-100 rounded-lg text-xs font-medium cursor-pointer"
                    >
                      ביטול
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSaveEdit(form.id)}
                      className="flex items-center gap-1 px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold shadow-xs cursor-pointer"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>שמירת שינויים</span>
                    </button>
                  </div>
                </div>
              );
            }

            return (
              <div
                key={form.id}
                className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-4 rounded-xl bg-white border border-slate-200/90 hover:border-indigo-300 hover:shadow-xs transition-all group"
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  {/* Badge & Number */}
                  <div className="w-9 h-9 rounded-xl bg-indigo-100/80 text-indigo-700 flex items-center justify-center shrink-0 font-bold text-xs shadow-xs">
                    #{index + 1}
                  </div>

                  {/* Title and URL preview */}
                  <div className="min-w-0 flex-1">
                    <h4 className="text-sm font-bold text-slate-900 truncate">
                      {form.title}
                    </h4>
                    <span className="text-[11px] text-slate-400 block truncate font-mono mt-0.5" dir="ltr">
                      {form.url}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 self-end sm:self-auto shrink-0 w-full sm:w-auto justify-end">
                  {isTeacherMode && (
                    <>
                      <button
                        type="button"
                        onClick={() => handleStartEdit(form)}
                        className="p-2 rounded-lg text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 transition-colors cursor-pointer"
                        title="עריכת טופס זה"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteForm(form.id)}
                        className="p-2 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
                        title="הסרת טופס זה"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </>
                  )}

                  <a
                    href={form.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-xl text-xs shadow-xs transition-colors cursor-pointer shrink-0"
                    title="פתיחת הטופס בלשונית חדשה"
                  >
                    <span>פתיחת הטופס</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })
        ) : (
          <div className="p-6 rounded-xl border border-dashed border-slate-200 bg-white/70 text-center space-y-3">
            <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center mx-auto">
              <ClipboardCheck className="w-5 h-5" />
            </div>
            <p className="text-xs text-slate-600 max-w-md mx-auto leading-relaxed">
              {isTeacherMode
                ? 'עדיין לא צורפו טופסי Google Forms ליחידה זו. באפשרותך לטעון 1 עד 4 טפסים באמצעות הדבקת קישור או בחירה ישירה מ-Google Drive.'
                : 'המורה עדיין לא צירף טופס Google Forms ליחידה זו.'}
            </p>

            {isTeacherMode && !isAdding && (
              <div className="flex items-center justify-center gap-2 pt-1 flex-wrap">
                <button
                  type="button"
                  onClick={handleStartAdd}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>הוספת טופס ראשון ליחידה זו</span>
                </button>

                <a
                  href="https://drive.google.com/drive/search?q=type:form"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
                >
                  <HardDrive className="w-3.5 h-3.5 text-emerald-600" />
                  <span>בחירת טופס מ-Drive</span>
                  <ExternalLink className="w-3 h-3 text-slate-400" />
                </a>
              </div>
            )}
          </div>
        )}

        {/* Adding Form Section */}
        {isAdding && (
          <div className="p-4 rounded-xl border border-indigo-300 bg-white shadow-sm space-y-3 animate-fadeIn">
            <div className="flex items-center justify-between border-b border-indigo-100 pb-2">
              <span className="text-xs font-bold text-indigo-900 flex items-center gap-1.5">
                <Plus className="w-4 h-4 text-indigo-600" />
                הוספת טופס Google Forms חדש ({forms.length + 1} מתוך 4)
              </span>
              <button
                type="button"
                onClick={handleCancelAdd}
                className="text-slate-400 hover:text-slate-600 p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">
                  כותרת המשימה שתוצג לתלמידים
                </label>
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full p-2.5 border border-slate-300 rounded-lg text-xs"
                  placeholder="לדוגמה: משימת סיכום חלק 1: אותיות דוד ארז"
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="font-semibold text-slate-700">
                    קישור לטופס Google Forms (URL)
                  </label>
                  <a
                    href="https://drive.google.com/drive/search?q=type:form"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[11px] text-emerald-700 hover:underline flex items-center gap-1"
                  >
                    <HardDrive className="w-3 h-3 text-emerald-600" />
                    <span>פתח את Google Drive כדי להעתיק קישור</span>
                    <ExternalLink className="w-2.5 h-2.5" />
                  </a>
                </div>
                <input
                  type="text"
                  value={newUrl}
                  onChange={(e) => setNewUrl(e.target.value)}
                  className="w-full p-2.5 border border-slate-300 rounded-lg text-xs font-mono"
                  placeholder="https://docs.google.com/forms/d/e/.../viewform"
                  dir="ltr"
                />
                <p className="text-[11px] text-slate-500 mt-1">
                  💡 פתחו את הטופס ב-Drive או Forms, לחצו על "שלח" (Send) &gt; סמל הקישור, העתיקו והדביקו כאן.
                </p>
                <div className="mt-2.5 p-2.5 rounded-lg bg-amber-50 border border-amber-200 text-[11px] text-amber-900 space-y-1 leading-relaxed">
                  <span className="font-bold block text-amber-950">📋 רוצים שהתלמיד ימלא את הטופס ללא צורך במייל/התחברות?</span>
                  <p>בהגדרות הטופס ב-Google Forms (לשונית Settings &gt; Responses):</p>
                  <ul className="list-disc list-inside space-y-0.5 text-amber-800 pr-1">
                    <li>כבו את <strong>"איסוף כתובות אימייל"</strong> (Do not collect).</li>
                    <li>כבו את <strong>"הגבל למשתמשים בארגון"</strong> (בחשבונות משרד החינוך).</li>
                    <li>כבו את <strong>"הגבל לתגובה אחת"</strong>.</li>
                    <li><strong>טיפ:</strong> הוסיפו שאלה ראשונה בטופס: "שם התלמיד/ה והכיתה".</li>
                  </ul>
                </div>
              </div>

              {addError && (
                <p className="text-xs text-rose-600 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" />
                  {addError}
                </p>
              )}
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={handleCancelAdd}
                className="px-3 py-1.5 text-slate-600 hover:bg-slate-100 rounded-lg text-xs font-medium cursor-pointer"
              >
                ביטול
              </button>
              <button
                type="button"
                onClick={handleSaveNewForm}
                className="flex items-center gap-1 px-4 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-semibold shadow-xs cursor-pointer"
              >
                <Check className="w-3.5 h-3.5" />
                <span>שמירת הטופס</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
