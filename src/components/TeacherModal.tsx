import React, { useState, useEffect, useRef } from 'react';
import {
  X,
  ArrowUp,
  ArrowDown,
  Plus,
  Trash2,
  Edit2,
  Download,
  Upload,
  Save,
  Check,
  Link as LinkIcon,
  FileCode,
  ArrowRight,
  Eye,
  RefreshCw,
  HelpCircle,
  Volume2,
  Copy,
  Clipboard,
  ExternalLink,
  HardDrive,
  FileArchive,
  Cloud
} from 'lucide-react';
import { LearningUnit, LetterItem, LetterFormsSvg, LetterFormType, GoogleFormItem } from '../types/curriculum';
import { playArabicAudio } from '../utils/audio';

interface TeacherModalProps {
  isOpen: boolean;
  onClose: () => void;
  units: LearningUnit[];
  onSaveUnits: (updatedUnits: LearningUnit[]) => void;
  onResetToDefaults: () => void;
  activeUnitId?: string;
  onSelectUnit?: (unitId: string) => void;
  directEditLetter?: LetterItem | null;
  onCloseDirectEditLetter?: () => void;
}

export const TeacherModal: React.FC<TeacherModalProps> = ({
  isOpen,
  onClose,
  units,
  onSaveUnits,
  onResetToDefaults,
  activeUnitId,
  onSelectUnit,
  directEditLetter,
  onCloseDirectEditLetter,
}) => {
  const [editingUnits, setEditingUnits] = useState<LearningUnit[]>(() =>
    JSON.parse(JSON.stringify(units))
  );
  const [selectedUnitId, setSelectedUnitId] = useState<string>(
    activeUnitId || (units[0]?.id ?? '')
  );

  // Unit Meta Edit state
  const [isEditingUnitMeta, setIsEditingUnitMeta] = useState<boolean>(false);
  const [unitMetaForm, setUnitMetaForm] = useState<Partial<LearningUnit>>({});

  // Letter Editing state inside the right pane (NO nested popup overlay bug!)
  const [letterInEdit, setLetterInEdit] = useState<LetterItem | null>(null);
  const [isAddingNewLetter, setIsAddingNewLetter] = useState<boolean>(false);
  const [activeSvgTab, setActiveSvgTab] = useState<LetterFormType>('isolated');

  // Success indicator
  const [saveSuccess, setSaveSuccess] = useState<boolean>(false);

  // Sync only when modal transitions from closed to open (prevents jumping back to activeUnitId while editing)
  const prevIsOpenRef = useRef<boolean>(false);
  useEffect(() => {
    if (isOpen && !prevIsOpenRef.current) {
      setEditingUnits(JSON.parse(JSON.stringify(units)));
      if (activeUnitId) {
        setSelectedUnitId(activeUnitId);
      }
      setLetterInEdit(null);
      setIsAddingNewLetter(false);
    }
    prevIsOpenRef.current = isOpen;
  }, [isOpen, units, activeUnitId]);

  // Handle direct edit trigger from main page
  useEffect(() => {
    if (directEditLetter) {
      const freshUnits: LearningUnit[] = JSON.parse(JSON.stringify(units));
      setEditingUnits(freshUnits);

      // Find the unit that owns this letter, or fallback to activeUnitId
      const owningUnit = freshUnits.find((u) =>
        u.letters.some((l) => l.id === directEditLetter.id)
      );

      if (owningUnit) {
        setSelectedUnitId(owningUnit.id);
        setIsAddingNewLetter(false);
      } else {
        if (activeUnitId) {
          setSelectedUnitId(activeUnitId);
        }
        setIsAddingNewLetter(true);
      }

      setLetterInEdit(JSON.parse(JSON.stringify(directEditLetter)));
      setActiveSvgTab('isolated');
    }
  }, [directEditLetter, units, activeUnitId]);

  if (!isOpen && !directEditLetter) return null;

  const currentUnit = editingUnits.find((u) => u.id === selectedUnitId) || editingUnits[0];

  // Unit Reordering Handlers
  const moveUnitUp = (index: number) => {
    if (index <= 0) return;
    const newUnits = [...editingUnits];
    const temp = newUnits[index];
    newUnits[index] = newUnits[index - 1];
    newUnits[index - 1] = temp;
    newUnits.forEach((u, i) => {
      u.order = i + 1;
    });
    setEditingUnits(newUnits);
  };

  const moveUnitDown = (index: number) => {
    if (index >= editingUnits.length - 1) return;
    const newUnits = [...editingUnits];
    const temp = newUnits[index];
    newUnits[index] = newUnits[index + 1];
    newUnits[index + 1] = temp;
    newUnits.forEach((u, i) => {
      u.order = i + 1;
    });
    setEditingUnits(newUnits);
  };

  const handleAddNewUnit = () => {
    const newId = `unit-${Date.now()}`;
    const newOrder = editingUnits.length + 1;
    const newUnit: LearningUnit = {
      id: newId,
      order: newOrder,
      title: `יחידה ${newOrder}: נושא חדש`,
      subtitle: 'תיאור קצר של היחידה',
      description: 'הסבר פדגוגי והערות למורה ולתלמידים עבור יחידה זו.',
      category: 'letters',
      badgeColor: 'indigo',
      letters: [],
      googleFormTitle: 'משימת חזרה ב-Google Forms',
      googleFormUrl: '',
    };
    const updated = [...editingUnits, newUnit];
    setEditingUnits(updated);
    setSelectedUnitId(newId);
    setUnitMetaForm(newUnit);
    setIsEditingUnitMeta(true);
    setLetterInEdit(null);
  };

  const handleDeleteUnit = (unitId: string) => {
    if (editingUnits.length <= 1) {
      alert('חייבת להישאר לפחות יחידת לימוד אחת במערכת.');
      return;
    }
    if (confirm('האם למחוק יחידת לימוד זו וכל התכנים שבה?')) {
      const remaining = editingUnits
        .filter((u) => u.id !== unitId)
        .map((u, idx) => ({ ...u, order: idx + 1 }));
      setEditingUnits(remaining);
      setSelectedUnitId(remaining[0].id);
      setLetterInEdit(null);
    }
  };

  const handleSaveUnitMeta = () => {
    if (!currentUnit) return;
    const updated = editingUnits.map((u) =>
      u.id === currentUnit.id
        ? {
            ...u,
            title: unitMetaForm.title || u.title,
            subtitle: unitMetaForm.subtitle || u.subtitle,
            description: unitMetaForm.description || u.description,
            category: (unitMetaForm.category as 'letters' | 'vowels' | 'rules') || u.category,
            googleFormTitle: unitMetaForm.googleFormTitle || u.googleFormTitle,
            googleFormUrl: unitMetaForm.googleFormUrl || '',
          }
        : u
    );
    setEditingUnits(updated);
    setIsEditingUnitMeta(false);
  };

  // Letter CRUD Handlers
  const handleOpenAddLetter = () => {
    const newLetter: LetterItem = {
      id: `letter-${Date.now()}`,
      char: '',
      name: '',
      nameArabic: '',
      hebrewSound: '',
      soundDescription: '',
      positionDescription: '',
      nonConnecting: false,
      svgForms: {
        isolated: '',
        initial: '',
        medial: '',
        final: '',
      },
      explanation: '',
      memoryTip: '',
      exampleWord: '',
      exampleTranslation: '',
      customAudioUrl: '',
    };
    setLetterInEdit(newLetter);
    setIsAddingNewLetter(true);
    setActiveSvgTab('isolated');
  };

  const handleSaveLetterForm = () => {
    if (!letterInEdit) return;
    if (!letterInEdit.char.trim() && !letterInEdit.name.trim()) {
      alert('אנא הזינו לפחות תו ערבי או שם לאות.');
      return;
    }

    // Identify which unit contains this letter
    let targetUnitIndex = editingUnits.findIndex((u) =>
      u.letters.some((l) => l.id === letterInEdit.id)
    );

    // If not found in any unit yet (e.g. newly added letter), match by selectedUnitId or activeUnitId
    if (targetUnitIndex === -1) {
      const preferredId = selectedUnitId || activeUnitId;
      targetUnitIndex = editingUnits.findIndex((u) => u.id === preferredId);
    }

    // Fallback to first unit if still not found
    if (targetUnitIndex === -1 && editingUnits.length > 0) {
      targetUnitIndex = 0;
    }

    if (targetUnitIndex === -1) return;

    const targetUnit = editingUnits[targetUnitIndex];
    const letterExists = targetUnit.letters.some((l) => l.id === letterInEdit.id);

    let updatedLetters: LetterItem[];
    if (letterExists) {
      updatedLetters = targetUnit.letters.map((l) =>
        l.id === letterInEdit.id ? letterInEdit : l
      );
    } else {
      updatedLetters = [...targetUnit.letters, letterInEdit];
    }

    const updatedUnits = editingUnits.map((u, idx) =>
      idx === targetUnitIndex ? { ...u, letters: updatedLetters } : u
    );

    setEditingUnits(updatedUnits);
    onSaveUnits(updatedUnits); // auto-persist immediately
    setLetterInEdit(null);
    setIsAddingNewLetter(false);

    if (onCloseDirectEditLetter) {
      onCloseDirectEditLetter();
    }
  };

  const handleDeleteLetter = (letterId: string) => {
    let targetUnitIndex = editingUnits.findIndex((u) =>
      u.letters.some((l) => l.id === letterId)
    );
    if (targetUnitIndex === -1 && currentUnit) {
      targetUnitIndex = editingUnits.findIndex((u) => u.id === currentUnit.id);
    }
    if (targetUnitIndex === -1) return;

    if (confirm('האם למחוק אות זו מהיחידה?')) {
      const targetUnit = editingUnits[targetUnitIndex];
      const updatedLetters = targetUnit.letters.filter((l) => l.id !== letterId);
      const updatedUnits = editingUnits.map((u, idx) =>
        idx === targetUnitIndex ? { ...u, letters: updatedLetters } : u
      );
      setEditingUnits(updatedUnits);
      onSaveUnits(updatedUnits);
      if (letterInEdit?.id === letterId) {
        setLetterInEdit(null);
      }
    }
  };

  // Apply All Changes & Close
  const handleApplyAllChanges = () => {
    let finalUnits = [...editingUnits];
    if (letterInEdit && (letterInEdit.char.trim() || letterInEdit.name.trim())) {
      let targetUnitIndex = finalUnits.findIndex((u) =>
        u.letters.some((l) => l.id === letterInEdit.id)
      );
      if (targetUnitIndex === -1) {
        const preferredId = selectedUnitId || activeUnitId;
        targetUnitIndex = finalUnits.findIndex((u) => u.id === preferredId);
      }
      if (targetUnitIndex === -1 && finalUnits.length > 0) {
        targetUnitIndex = 0;
      }
      if (targetUnitIndex !== -1) {
        const targetUnit = finalUnits[targetUnitIndex];
        const letterExists = targetUnit.letters.some((l) => l.id === letterInEdit.id);
        const updatedLetters = letterExists
          ? targetUnit.letters.map((l) => (l.id === letterInEdit.id ? letterInEdit : l))
          : [...targetUnit.letters, letterInEdit];
        finalUnits = finalUnits.map((u, idx) =>
          idx === targetUnitIndex ? { ...u, letters: updatedLetters } : u
        );
      }
    }

    setEditingUnits(finalUnits);
    onSaveUnits(finalUnits);
    setLetterInEdit(null);
    setIsAddingNewLetter(false);

    if (onCloseDirectEditLetter) {
      onCloseDirectEditLetter();
    }

    if (onSelectUnit && currentUnit) {
      onSelectUnit(currentUnit.id);
    }
    setSaveSuccess(true);
    setTimeout(() => {
      setSaveSuccess(false);
      onClose();
    }, 600);
  };

  // Export / Import
  const handleExportJson = () => {
    const dataStr =
      'data:text/json;charset=utf-8,' +
      encodeURIComponent(JSON.stringify(editingUnits, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute(
      'download',
      `arabic-course-curriculum-${new Date().toISOString().split('T')[0]}.json`
    );
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleImportJson = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target?.result as string);
        if (Array.isArray(parsed) && parsed.length > 0 && parsed[0].id) {
          setEditingUnits(parsed);
          setSelectedUnitId(parsed[0].id);
          onSaveUnits(parsed);
          alert('קובץ יחידות הלימוד נטען בהצלחה!');
        } else {
          alert('מבנה קובץ ה-JSON אינו תקין.');
        }
      } catch (err) {
        alert('שגיאה בקריאת הקובץ: ' + String(err));
      }
    };
    reader.readAsText(file);
  };

  // If this was triggered as directEditLetter on the main screen without full teacher modal:
  if (!isOpen && directEditLetter && letterInEdit) {
    return (
      <div className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-6 bg-slate-900/70 backdrop-blur-sm">
        <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[92vh] flex flex-col overflow-hidden shadow-2xl border border-slate-200">
          <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50 shrink-0">
            <div>
              <h4 className="text-base font-bold text-slate-900">
                עריכת {letterInEdit.name || letterInEdit.char}
              </h4>
              <p className="text-xs text-slate-500">
                שינוי הסבר פדגוגי, טיפ לזיכרון, צליל, מילת דוגמה וקודי SVG
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                if (onCloseDirectEditLetter) onCloseDirectEditLetter();
              }}
              className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 flex-1 overflow-y-auto space-y-4 text-xs">
            {renderLetterEditFields(
              letterInEdit,
              (updated) => setLetterInEdit(updated),
              activeSvgTab,
              setActiveSvgTab
            )}
          </div>

          <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between gap-2 shrink-0">
            <span className="text-xs text-slate-500 hidden sm:inline">
              השינויים נשמרים ישירות ליחידת הלימוד ומעודכנים מיד במסך.
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  if (onCloseDirectEditLetter) onCloseDirectEditLetter();
                }}
                className="px-4 py-2 text-slate-600 hover:bg-slate-200 rounded-xl text-xs font-medium cursor-pointer"
              >
                ביטול
              </button>
              <button
                type="button"
                onClick={handleSaveLetterForm}
                className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow-xs cursor-pointer flex items-center gap-1.5"
              >
                <Check className="w-4 h-4" />
                <span>שמירת שינויים</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-900/60 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-6xl max-h-[94vh] flex flex-col overflow-hidden border border-slate-200">
        {/* Top Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 bg-slate-50/80 shrink-0">
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-xl bg-indigo-100 text-indigo-700">
              <FileCode className="w-5 h-5" />
            </span>
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                מצב מורה – ניהול יחידות לימוד ותכנים
              </h2>
              <p className="text-xs text-slate-500">
                שינוי סדר יחידות הלימוד, עריכת הסברים, הוספת אותיות וקישורי Google Forms
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleApplyAllChanges}
              className={`flex items-center gap-1.5 px-4 py-2 font-medium rounded-xl text-sm shadow-xs transition-colors cursor-pointer ${
                saveSuccess
                  ? 'bg-emerald-600 text-white'
                  : 'bg-indigo-600 hover:bg-indigo-700 text-white'
              }`}
            >
              {saveSuccess ? <Check className="w-4 h-4" /> : <Save className="w-4 h-4" />}
              <span>{saveSuccess ? 'נשמר בהצלחה!' : 'שמירה וסיום'}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
              title="סגור"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* 2-Column Split: Left units sidebar + Right main workspace */}
        <div className="flex-1 flex flex-col md:flex-row min-h-0 overflow-hidden">
          {/* Left/Sidebar: Units list & reordering */}
          <div className="w-full md:w-80 border-b md:border-b-0 md:border-l border-slate-200 bg-slate-50/50 p-4 flex flex-col shrink-0 overflow-y-auto">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                סדר יחידות הלימוד ({editingUnits.length})
              </span>
              <button
                type="button"
                onClick={handleAddNewUnit}
                className="flex items-center gap-1 text-xs font-semibold text-indigo-600 hover:text-indigo-800 cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>הוסף יחידה</span>
              </button>
            </div>

            {/* Units Stack */}
            <div className="space-y-2 flex-1">
              {editingUnits.map((u, idx) => {
                const isSelected = u.id === selectedUnitId;
                return (
                  <div
                    key={u.id}
                    className={`flex items-center justify-between p-2.5 rounded-xl border transition-all ${
                      isSelected
                        ? 'bg-white border-indigo-500 shadow-xs ring-1 ring-indigo-200'
                        : 'bg-white/80 border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedUnitId(u.id);
                        setIsEditingUnitMeta(false);
                        setLetterInEdit(null);
                        setIsAddingNewLetter(false);
                      }}
                      className="flex-1 text-right min-w-0 pr-1 cursor-pointer"
                    >
                      <div className="flex items-center gap-1.5">
                        <span className="w-5 h-5 rounded-full bg-slate-100 text-slate-600 font-bold text-xs flex items-center justify-center shrink-0">
                          {idx + 1}
                        </span>
                        <span className="text-xs font-semibold text-slate-800 truncate block">
                          {u.title}
                        </span>
                      </div>
                      <span className="text-[11px] text-slate-500 block truncate mt-0.5">
                        {u.letters.length} פריטים · {u.category === 'vowels' ? 'תנועות' : 'אותיות'}
                      </span>
                    </button>

                    {/* Move Up / Down Buttons */}
                    <div className="flex items-center gap-0.5 shrink-0 pl-1">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => moveUnitUp(idx)}
                        className={`p-1 rounded-md ${
                          idx === 0
                            ? 'text-slate-300 cursor-not-allowed'
                            : 'text-slate-500 hover:text-indigo-600 hover:bg-slate-100 cursor-pointer'
                        }`}
                        title="הזז יחידה למעלה"
                      >
                        <ArrowUp className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === editingUnits.length - 1}
                        onClick={() => moveUnitDown(idx)}
                        className={`p-1 rounded-md ${
                          idx === editingUnits.length - 1
                            ? 'text-slate-300 cursor-not-allowed'
                            : 'text-slate-500 hover:text-indigo-600 hover:bg-slate-100 cursor-pointer'
                        }`}
                        title="הזז יחידה למטה"
                      >
                        <ArrowDown className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Quick backup / restore panel */}
            <div className="pt-4 mt-4 border-t border-slate-200 space-y-2 text-xs">
              <span className="font-semibold text-slate-600 block">גיבוי וייצוא מערך שיעור</span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleExportJson}
                  className="flex-1 flex items-center justify-center gap-1 py-1.5 px-2 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg text-slate-700 cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>ייצוא JSON</span>
                </button>

                <label className="flex-1 flex items-center justify-center gap-1 py-1.5 px-2 bg-white border border-slate-200 hover:bg-slate-50 rounded-lg text-slate-700 cursor-pointer">
                  <Upload className="w-3.5 h-3.5" />
                  <span>ייבוא</span>
                  <input
                    type="file"
                    accept=".json"
                    onChange={handleImportJson}
                    className="hidden"
                  />
                </label>
              </div>

              <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200/90 text-emerald-900 space-y-1 text-right">
                <div className="flex items-center gap-1.5 font-bold text-xs text-emerald-800">
                  <Cloud className="w-3.5 h-3.5 text-emerald-600 animate-pulse shrink-0" />
                  <span>סנכרון ענן פעיל בזמן אמת!</span>
                </div>
                <p className="text-[10px] leading-relaxed text-emerald-700">
                  כל הוספה, עריכה או קישור ל-Google Forms נשמרים ישירות בענן ומתעדכנים אצל התלמידים מיידית, ללא צורך בהורדת ZIP נוספת או העלאה מחודשת ל-GitHub.
                </p>
              </div>

              <a
                href={`./arabic_website_dist.zip?t=${Date.now()}`}
                download="arabic_website_dist.zip"
                className="w-full flex items-center justify-center gap-1.5 py-1.5 px-2 bg-slate-900 hover:bg-black text-white rounded-lg text-[11px] font-semibold cursor-pointer shadow-2xs"
                title="הורדת קובץ ZIP ראשוני או לגיבוי להעלאה ל-GitHub Pages"
              >
                <FileArchive className="w-3.5 h-3.5 text-emerald-400" />
                <span>הורדת קבצי האתר ל-GitHub (ZIP)</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  if (confirm('האם לאפס את כל התכנים ל-11 היחידות המקוריות המלאות?')) {
                    onResetToDefaults();
                    onClose();
                  }
                }}
                className="w-full text-slate-500 hover:text-rose-600 text-[11px] py-1 text-center flex items-center justify-center gap-1 cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" />
                <span>טעינה מחדש של 11 היחידות המלאות (28 אותיות)</span>
              </button>
            </div>
          </div>

          {/* Right Main Area: Unit Content OR Direct Letter Editor */}
          <div className="flex-1 p-5 overflow-y-auto min-h-0 bg-white">
            {letterInEdit ? (
              /* ======================================================= */
              /* VIEW A: DIRECT LETTER EDITOR (IN-PLACE, NO HIDDEN POPUP) */
              /* ======================================================= */
              <div className="space-y-5">
                {/* Header with Return Button */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-200">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setLetterInEdit(null);
                        setIsAddingNewLetter(false);
                      }}
                      className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-700 text-xs font-semibold cursor-pointer transition-colors"
                    >
                      <ArrowRight className="w-4 h-4 text-indigo-600" />
                      <span>חזרה לרשימת אותיות היחידה</span>
                    </button>

                    <h3 className="text-base font-bold text-slate-900">
                      {isAddingNewLetter
                        ? `הוספת אות/תו חדש ליחידה "${currentUnit?.title}"`
                        : `עריכת האות ${letterInEdit.name || letterInEdit.char}`}
                    </h3>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        setLetterInEdit(null);
                        setIsAddingNewLetter(false);
                      }}
                      className="px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-100 rounded-lg cursor-pointer"
                    >
                      ביטול
                    </button>
                    <button
                      type="button"
                      onClick={handleSaveLetterForm}
                      className="px-4 py-2 text-xs font-semibold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-xs cursor-pointer flex items-center gap-1.5"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>שמירת אות זו</span>
                    </button>
                  </div>
                </div>

                {/* Form Fields */}
                <div className="space-y-4">
                  {renderLetterEditFields(
                    letterInEdit,
                    (updated) => setLetterInEdit(updated),
                    activeSvgTab,
                    setActiveSvgTab
                  )}
                </div>

                {/* Bottom Save bar */}
                <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
                  <span className="text-xs text-slate-500">
                    לאחר השמירה, השינויים יופיעו מיד במסך הלמידה של התלמידים.
                  </span>
                  <button
                    type="button"
                    onClick={handleSaveLetterForm}
                    className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow-xs cursor-pointer flex items-center gap-1.5"
                  >
                    <Check className="w-4 h-4" />
                    <span>שמירת שינויים וחזרה לרשימה</span>
                  </button>
                </div>
              </div>
            ) : currentUnit ? (
              /* ======================================================= */
              /* VIEW B: UNIT OVERVIEW & LETTERS LIST                    */
              /* ======================================================= */
              <div className="space-y-6">
                {/* Unit Details Header Card */}
                <div className="p-4 rounded-xl border border-slate-200 bg-slate-50/50 space-y-3">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-semibold px-2 py-0.5 rounded-md bg-indigo-100 text-indigo-800">
                          מיקום {currentUnit.order} ברצף היחידות
                        </span>
                        <h3 className="text-lg font-bold text-slate-900">{currentUnit.title}</h3>
                      </div>
                      <p className="text-xs text-slate-600 mt-1">{currentUnit.subtitle}</p>
                      <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                        {currentUnit.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          if (onSelectUnit) onSelectUnit(currentUnit.id);
                          onClose();
                        }}
                        className="flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg shadow-xs cursor-pointer transition-colors"
                        title="צפייה ותרגול התוכן המלא של היחידה בעמוד הראשי"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        <span>צפייה בתוכן היחידה</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => {
                          setUnitMetaForm(currentUnit);
                          setIsEditingUnitMeta(true);
                        }}
                        className="flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg text-slate-700 shadow-xs cursor-pointer"
                      >
                        <Edit2 className="w-3.5 h-3.5 text-indigo-600" />
                        <span>עריכת פרטי היחידה</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDeleteUnit(currentUnit.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                        title="מחק יחידה זו"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Google Forms 1-4 Configuration (No window.prompt bug, Drive shortcut, separate rows) */}
                  <div className="pt-3 border-t border-slate-200 space-y-2.5">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs">
                      <div className="flex items-center gap-1.5 text-slate-700">
                        <LinkIcon className="w-4 h-4 text-indigo-600 shrink-0" />
                        <span className="font-bold text-slate-800">טופסי Google Forms ליחידה זו:</span>
                        <span className="text-slate-400 font-normal">
                          (1 עד 4 טפסים להצגה לתלמידים)
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        <a
                          href="https://drive.google.com/drive/search?q=type:form"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-[11px] font-semibold border border-emerald-200 transition-colors"
                          title="מעבר לחיפוש טפסים ב-Google Drive להעתקת קישור"
                        >
                          <HardDrive className="w-3 h-3 text-emerald-600" />
                          <span>מעבר ל-Drive לבחירת טופס</span>
                          <ExternalLink className="w-2.5 h-2.5 text-slate-400" />
                        </a>

                        {(() => {
                          const currentFormsList: GoogleFormItem[] = currentUnit.googleForms && currentUnit.googleForms.length > 0
                            ? currentUnit.googleForms
                            : currentUnit.googleFormUrl
                            ? [{ id: 'form-1', title: currentUnit.googleFormTitle || 'משימת סיכום וחזרה', url: currentUnit.googleFormUrl }]
                            : [];
                          return currentFormsList.length < 4 ? (
                            <button
                              type="button"
                              onClick={() => {
                                const newId = `form-${Date.now()}`;
                                const newFormItem: GoogleFormItem = {
                                  id: newId,
                                  title: `משימת חזרה ${currentFormsList.length + 1}: ${currentUnit.title}`,
                                  url: '',
                                };
                                const updatedList = [...currentFormsList, newFormItem];
                                const updated = editingUnits.map((u) =>
                                  u.id === currentUnit.id
                                    ? {
                                        ...u,
                                        googleForms: updatedList,
                                        googleFormUrl: updatedList[0]?.url || '',
                                        googleFormTitle: updatedList[0]?.title || '',
                                      }
                                    : u
                                );
                                setEditingUnits(updated);
                                onSaveUnits(updated);
                              }}
                              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-[11px] font-semibold border border-indigo-200 cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                              <span>+ הוספת טופס ({currentFormsList.length}/4)</span>
                            </button>
                          ) : null;
                        })()}
                      </div>
                    </div>

                    {/* Forms list rows */}
                    {(() => {
                      const currentFormsList: GoogleFormItem[] = currentUnit.googleForms && currentUnit.googleForms.length > 0
                        ? currentUnit.googleForms
                        : currentUnit.googleFormUrl
                        ? [{ id: 'form-1', title: currentUnit.googleFormTitle || 'משימת סיכום וחזרה', url: currentUnit.googleFormUrl }]
                        : [];

                      if (currentFormsList.length === 0) {
                        return (
                          <div className="p-3 rounded-lg border border-dashed border-slate-200 bg-slate-50 text-center text-xs text-slate-500">
                            עדיין לא צורפו טופסי גוגל פורמס ליחידה זו. לחצו על &quot;+ הוספת טופס&quot; או בחרו טופס מ-Drive.
                          </div>
                        );
                      }

                      return (
                        <div className="space-y-2">
                          {currentFormsList.map((form, fIdx) => (
                            <div
                              key={form.id || fIdx}
                              className="p-2.5 rounded-lg border border-slate-200 bg-white space-y-1.5 shadow-2xs"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <div className="flex items-center gap-1.5 min-w-0 flex-1">
                                  <span className="w-5 h-5 rounded-md bg-indigo-100 text-indigo-700 text-[10px] font-bold flex items-center justify-center shrink-0">
                                    #{fIdx + 1}
                                  </span>
                                  <input
                                    type="text"
                                    value={form.title}
                                    onChange={(e) => {
                                      const newTitle = e.target.value;
                                      const updatedList = currentFormsList.map((f, i) =>
                                        i === fIdx ? { ...f, title: newTitle } : f
                                      );
                                      const updated = editingUnits.map((u) =>
                                        u.id === currentUnit.id
                                          ? {
                                              ...u,
                                              googleForms: updatedList,
                                              googleFormUrl: updatedList[0]?.url || '',
                                              googleFormTitle: updatedList[0]?.title || '',
                                            }
                                          : u
                                      );
                                      setEditingUnits(updated);
                                    }}
                                    onBlur={() => onSaveUnits(editingUnits)}
                                    className="p-1 px-2 border border-slate-200 rounded text-xs font-semibold text-slate-800 flex-1"
                                    placeholder="כותרת הטופס לתלמיד..."
                                  />
                                </div>

                                <button
                                  type="button"
                                  onClick={() => {
                                    const updatedList = currentFormsList.filter((_, i) => i !== fIdx);
                                    const updated = editingUnits.map((u) =>
                                      u.id === currentUnit.id
                                        ? {
                                            ...u,
                                            googleForms: updatedList,
                                            googleFormUrl: updatedList[0]?.url || '',
                                            googleFormTitle: updatedList[0]?.title || '',
                                          }
                                        : u
                                    );
                                    setEditingUnits(updated);
                                    onSaveUnits(updated);
                                  }}
                                  className="text-slate-400 hover:text-rose-600 p-1 rounded hover:bg-rose-50 transition-colors cursor-pointer shrink-0"
                                  title="מחיקת טופס זה"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              </div>

                              <div className="flex items-center gap-2">
                                <input
                                  type="text"
                                  value={form.url}
                                  onChange={(e) => {
                                    const newUrl = e.target.value;
                                    const updatedList = currentFormsList.map((f, i) =>
                                      i === fIdx ? { ...f, url: newUrl } : f
                                    );
                                    const updated = editingUnits.map((u) =>
                                      u.id === currentUnit.id
                                        ? {
                                            ...u,
                                            googleForms: updatedList,
                                            googleFormUrl: updatedList[0]?.url || '',
                                            googleFormTitle: updatedList[0]?.title || '',
                                          }
                                        : u
                                    );
                                    setEditingUnits(updated);
                                  }}
                                  onBlur={() => onSaveUnits(editingUnits)}
                                  className="p-1 px-2 border border-slate-200 rounded text-xs font-mono text-slate-600 flex-1"
                                  placeholder="https://docs.google.com/forms/d/e/.../viewform"
                                  dir="ltr"
                                />
                                {form.url && (
                                  <a
                                    href={form.url}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="p-1 text-indigo-600 hover:text-indigo-800 shrink-0"
                                    title="פתיחה לבדיקה"
                                  >
                                    <ExternalLink className="w-3.5 h-3.5" />
                                  </a>
                                )}
                              </div>
                            </div>
                          ))}
                        </div>
                      );
                    })()}
                  </div>
                </div>

                {/* Letters / Content list in this unit */}
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <h4 className="text-sm font-bold text-slate-800">
                        אותיות ותכנים ביחידה זו ({currentUnit.letters.length})
                      </h4>
                      <span className="text-xs text-slate-500">
                        לחצו על כל אות כדי לערוך את ההסברים, הטיפים וקודי ה-SVG
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={handleOpenAddLetter}
                      className="flex items-center gap-1 px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-lg text-xs transition-colors shadow-xs cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>הוספת אות/תו חדש</span>
                    </button>
                  </div>

                  {currentUnit.letters.length === 0 ? (
                    <div className="text-center py-10 border border-dashed border-slate-200 rounded-xl bg-slate-50/50">
                      <p className="text-sm text-slate-500 mb-2">אין עדיין אותיות ביחידה זו.</p>
                      <button
                        type="button"
                        onClick={handleOpenAddLetter}
                        className="text-xs text-indigo-600 font-semibold underline cursor-pointer"
                      >
                        לחצו כאן להוספת האות הראשונה
                      </button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {currentUnit.letters.map((l) => (
                        <div
                          key={l.id}
                          onClick={() => {
                            setLetterInEdit(JSON.parse(JSON.stringify(l)));
                            setIsAddingNewLetter(false);
                            setActiveSvgTab('isolated');
                          }}
                          className="flex flex-col justify-between p-3.5 rounded-xl border border-slate-200 hover:border-indigo-500 hover:bg-indigo-50/20 bg-white shadow-xs cursor-pointer transition-all group relative"
                        >
                          <div className="flex items-start justify-between gap-3">
                            <div className="flex items-center gap-3 min-w-0">
                              <span className="w-12 h-12 rounded-xl bg-indigo-50 group-hover:bg-indigo-100 text-indigo-900 font-arabic text-2xl flex items-center justify-center font-bold shrink-0">
                                {l.char}
                              </span>
                              <div className="min-w-0">
                                <div className="flex items-center gap-2">
                                  <h5 className="text-sm font-bold text-slate-800 truncate">
                                    {l.name}
                                  </h5>
                                  {l.nameArabic && (
                                    <span className="text-xs font-arabic text-slate-400">
                                      ({l.nameArabic})
                                    </span>
                                  )}
                                </div>
                                <p className="text-xs text-slate-500 truncate">{l.hebrewSound}</p>
                              </div>
                            </div>

                            <div
                              className="flex items-center gap-1 shrink-0"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <button
                                type="button"
                                onClick={() => {
                                  setLetterInEdit(JSON.parse(JSON.stringify(l)));
                                  setIsAddingNewLetter(false);
                                  setActiveSvgTab('isolated');
                                }}
                                className="p-1.5 text-indigo-600 hover:bg-indigo-100 rounded-lg transition-colors cursor-pointer"
                                title="ערוך אות זו"
                              >
                                <Edit2 className="w-4 h-4" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleDeleteLetter(l.id)}
                                className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-colors cursor-pointer"
                                title="מחק אות זו"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </div>

                          {/* Preview snippet of explanation & example */}
                          <div className="mt-2.5 pt-2 border-t border-slate-100 text-[11px] text-slate-500 space-y-1">
                            <p className="line-clamp-1">{l.explanation}</p>
                            {l.exampleWord && (
                              <div className="flex items-center justify-between text-indigo-700 font-medium">
                                <span className="font-arabic font-bold text-xs">{l.exampleWord}</span>
                                <span>{l.exampleTranslation}</span>
                              </div>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="text-center py-12 text-slate-500">
                בחרו יחידת לימוד מהתפריט בצד
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Sub-modal: Edit Unit Details Meta Dialog */}
      {isEditingUnitMeta && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl border border-slate-200">
            <h3 className="text-base font-bold text-slate-900">עריכת פרטי יחידת הלימוד</h3>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">כותרת היחידה</label>
                <input
                  type="text"
                  value={unitMetaForm.title || ''}
                  onChange={(e) => setUnitMetaForm({ ...unitMetaForm, title: e.target.value })}
                  className="w-full p-2.5 border border-slate-300 rounded-lg text-sm"
                  placeholder="למשל: יחידה 2: התנועות בערבית (الحركات)"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">תת כותרת</label>
                <input
                  type="text"
                  value={unitMetaForm.subtitle || ''}
                  onChange={(e) => setUnitMetaForm({ ...unitMetaForm, subtitle: e.target.value })}
                  className="w-full p-2.5 border border-slate-300 rounded-lg text-sm"
                  placeholder="למשל: פתחה, כסרה, דמה וסוכון"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">הסבר והערות פדגוגיות</label>
                <textarea
                  rows={3}
                  value={unitMetaForm.description || ''}
                  onChange={(e) =>
                    setUnitMetaForm({ ...unitMetaForm, description: e.target.value })
                  }
                  className="w-full p-2.5 border border-slate-300 rounded-lg text-sm"
                  placeholder="הסבר כללי על היחידה והכללים הנלמדים בה..."
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">קטגוריה</label>
                <select
                  value={unitMetaForm.category || 'letters'}
                  onChange={(e) =>
                    setUnitMetaForm({
                      ...unitMetaForm,
                      category: e.target.value as 'letters' | 'vowels' | 'rules',
                    })
                  }
                  className="w-full p-2.5 border border-slate-300 rounded-lg text-sm"
                >
                  <option value="letters">אותיות (Letters)</option>
                  <option value="vowels">תנועות וסימני עזר (Vowels / Harakat)</option>
                  <option value="rules">כללי קריאה וכתיבה (Rules)</option>
                </select>
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">
                  קישור לטופס גוגל פורמס (Google Forms)
                </label>
                <input
                  type="text"
                  value={unitMetaForm.googleFormUrl || ''}
                  onChange={(e) =>
                    setUnitMetaForm({ ...unitMetaForm, googleFormUrl: e.target.value })
                  }
                  className="w-full p-2.5 border border-slate-300 rounded-lg text-sm"
                  placeholder="https://docs.google.com/forms/..."
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setIsEditingUnitMeta(false)}
                className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-xl text-xs font-medium cursor-pointer"
              >
                ביטול
              </button>
              <button
                type="button"
                onClick={handleSaveUnitMeta}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow-xs cursor-pointer"
              >
                שמור פרטים
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Helper renderer for all letter edit fields with live SVG preview
function renderLetterEditFields(
  form: LetterItem,
  onChange: (updated: LetterItem) => void,
  svgTab: LetterFormType,
  setSvgTab: (tab: LetterFormType) => void
) {
  const updateSvg = (key: keyof LetterFormsSvg, val: string) => {
    onChange({
      ...form,
      svgForms: {
        ...form.svgForms,
        [key]: val,
      },
    });
  };

  const currentSvgPreview = form.svgForms[svgTab] || '';

  return (
    <div className="space-y-4">
      {/* Basic identification */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div>
          <label className="font-semibold text-slate-700 block mb-1">תו בערבית</label>
          <input
            type="text"
            value={form.char}
            onChange={(e) => onChange({ ...form, char: e.target.value })}
            className="w-full p-2.5 border border-slate-300 rounded-lg text-center font-arabic text-2xl font-bold bg-indigo-50/30"
            placeholder="ا"
          />
        </div>
        <div>
          <label className="font-semibold text-slate-700 block mb-1">שם בעברית</label>
          <input
            type="text"
            value={form.name}
            onChange={(e) => onChange({ ...form, name: e.target.value })}
            className="w-full p-2.5 border border-slate-300 rounded-lg text-sm"
            placeholder="אליף"
          />
        </div>
        <div>
          <label className="font-semibold text-slate-700 block mb-1">שם בערבית</label>
          <input
            type="text"
            value={form.nameArabic || ''}
            onChange={(e) => onChange({ ...form, nameArabic: e.target.value })}
            className="w-full p-2.5 border border-slate-300 rounded-lg text-sm font-arabic"
            placeholder="ألف"
          />
        </div>
        <div>
          <label className="font-semibold text-slate-700 block mb-1">צליל מקביל בעברית</label>
          <input
            type="text"
            value={form.hebrewSound}
            onChange={(e) => onChange({ ...form, hebrewSound: e.target.value })}
            className="w-full p-2.5 border border-slate-300 rounded-lg text-sm"
            placeholder="מקבילה לאות א'"
          />
        </div>
      </div>

      {/* Non-connecting checkbox */}
      <div className="flex items-center gap-2 p-3 bg-amber-50 rounded-xl border border-amber-200">
        <input
          type="checkbox"
          id="nonConnCheckTeacher"
          checked={form.nonConnecting || false}
          onChange={(e) => onChange({ ...form, nonConnecting: e.target.checked })}
          className="rounded-sm text-indigo-600 focus:ring-indigo-500 w-4 h-4 cursor-pointer"
        />
        <label htmlFor="nonConnCheckTeacher" className="text-xs text-amber-900 cursor-pointer font-medium">
          אות מקבוצת "דוד ארז" (אינה מתחברת משמאל לעולם)
        </label>
      </div>

      {/* Sound & Position Descriptions (Essential for Vowels & Special Signs) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="font-semibold text-slate-700 block mb-1">
            הצליל שהתנועה/האות עושה (לתנועות וסימנים)
          </label>
          <input
            type="text"
            value={form.soundDescription || ''}
            onChange={(e) => onChange({ ...form, soundDescription: e.target.value })}
            className="w-full p-2.5 border border-slate-300 rounded-lg text-sm"
            placeholder="למשל: תנועת A קצרה ופתוחה - 'אַה'"
          />
        </div>
        <div>
          <label className="font-semibold text-slate-700 block mb-1">
            מיקום התנועה/הסימן ביחס לאות
          </label>
          <input
            type="text"
            value={form.positionDescription || ''}
            onChange={(e) => onChange({ ...form, positionDescription: e.target.value })}
            className="w-full p-2.5 border border-slate-300 rounded-lg text-sm"
            placeholder="למשל: קו אלכסוני מעל האות (فوق الحرف)"
          />
        </div>
      </div>

      {/* SVG forms inputs WITH LIVE PREVIEW */}
      <div className="space-y-2 p-3.5 bg-slate-50 border border-slate-200 rounded-xl">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
          <label className="font-semibold text-slate-700">קוד הדמיית SVG מונפשת</label>
          <div className="flex items-center gap-1 bg-white border border-slate-200 p-0.5 rounded-lg text-[11px]">
            {(['isolated', 'initial', 'medial', 'final'] as LetterFormType[]).map((tab) => {
              const labelMap = {
                isolated: 'בודדת',
                initial: 'תחילת מילה',
                medial: 'אמצע מילה',
                final: 'סוף מילה',
              };
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setSvgTab(tab)}
                  className={`px-2.5 py-1 rounded-md transition-colors cursor-pointer ${
                    svgTab === tab
                      ? 'bg-indigo-600 font-bold text-white shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {labelMap[tab]}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {/* SVG Code text area and upload/clipboard controls */}
          <div className="md:col-span-2 space-y-2">
            <textarea
              rows={4}
              value={form.svgForms[svgTab] || ''}
              onChange={(e) => updateSvg(svgTab, e.target.value)}
              className="w-full p-2.5 border border-slate-300 rounded-lg font-mono text-xs text-slate-800 bg-white"
              placeholder={`הדביקו כאן קוד SVG או העלו קובץ מהמחשב לצורה: ${svgTab}`}
            />

            <div className="flex flex-wrap items-center gap-2">
              <label className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-indigo-700 bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 rounded-lg transition-colors cursor-pointer shadow-2xs">
                <Upload className="w-3.5 h-3.5" />
                <span>העלאת קובץ SVG / טקסט מהמחשב</span>
                <input
                  type="file"
                  accept=".svg,.txt,.xml,text/plain,image/svg+xml"
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    const reader = new FileReader();
                    reader.onload = (event) => {
                      const text = event.target?.result as string;
                      if (text) {
                        updateSvg(svgTab, text);
                      }
                    };
                    reader.readAsText(file);
                    e.target.value = '';
                  }}
                  className="hidden"
                />
              </label>

              <button
                type="button"
                onClick={async () => {
                  try {
                    const text = await navigator.clipboard.readText();
                    if (text) updateSvg(svgTab, text);
                  } catch {
                    alert('לא ניתן לגשת ללוח הגזירים. אנא השתמשו ב-Ctrl+V להדבקה בתיבת הטקסט.');
                  }
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white hover:bg-slate-100 border border-slate-200 rounded-lg transition-colors cursor-pointer"
              >
                <Clipboard className="w-3.5 h-3.5" />
                <span>הדבק מהלוח</span>
              </button>

              {form.svgForms[svgTab] && (
                <>
                  <button
                    type="button"
                    onClick={async () => {
                      try {
                        await navigator.clipboard.writeText(form.svgForms[svgTab] || '');
                        alert('קוד ה-SVG הועתק ללוח בהצלחה!');
                      } catch {
                        // ignore
                      }
                    }}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-slate-600 hover:text-slate-900 bg-white hover:bg-slate-50 border border-slate-200 rounded-lg transition-colors cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    <span>העתק</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => updateSvg(svgTab, '')}
                    className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>נקה</span>
                  </button>
                </>
              )}
            </div>
          </div>

          {/* Live SVG Preview Box */}
          <div className="border border-slate-200 rounded-lg bg-white p-2 flex flex-col items-center justify-center min-h-[120px]">
            <span className="text-[10px] text-slate-400 mb-1">תצוגה מקדימה חיה:</span>
            {currentSvgPreview ? (
              currentSvgPreview.trim().startsWith('http://') ||
              currentSvgPreview.trim().startsWith('https://') ||
              currentSvgPreview.trim().startsWith('/') ||
              currentSvgPreview.trim().startsWith('data:image/') ? (
                <img
                  src={currentSvgPreview.trim()}
                  alt="תצוגה מקדימה"
                  className="w-20 h-20 object-contain"
                />
              ) : (
                <div
                  className="w-20 h-20 flex items-center justify-center [&>svg]:w-full [&>svg]:h-full"
                  dangerouslySetInnerHTML={{
                    __html: currentSvgPreview
                      .replace(/<\?xml[\s\S]*?\?>/i, '')
                      .replace(/<!DOCTYPE[\s\S]*?>/i, '')
                      .trim(),
                  }}
                />
              )
            ) : (
              <span className="text-[11px] text-slate-400">אין קוד SVG מוגדר לצורה זו</span>
            )}
          </div>
        </div>
      </div>

      {/* Explanation and tip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="font-semibold text-slate-700 block mb-1">
            הסבר פדגוגי בעברית (תומך בירידת שורות)
          </label>
          <textarea
            rows={5}
            value={form.explanation}
            onChange={(e) => onChange({ ...form, explanation: e.target.value })}
            className="w-full p-2.5 border border-slate-300 rounded-lg text-sm sm:text-base leading-relaxed font-sans"
            placeholder="הסבר על האות, כיוון הכתיבה, כללים וניקוד..."
          />
          <p className="text-[11px] text-slate-500 mt-1">
            💡 ניתן להוסיף אותיות מנוקדות כמו أَ, أُ, أْ, إِ — הן מוצגות לתלמידים בגופן ערבי מוגדל וברור.
          </p>
        </div>
        <div>
          <label className="font-semibold text-slate-700 block mb-1">טיפ לזיכרון</label>
          <textarea
            rows={3}
            value={form.memoryTip || ''}
            onChange={(e) => onChange({ ...form, memoryTip: e.target.value })}
            className="w-full p-2.5 border border-slate-300 rounded-lg text-sm"
            placeholder="טיפ קליט לתלמידים..."
          />
        </div>
      </div>

      {/* Word example & audio */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className="font-semibold text-slate-700 block mb-1">מילת דוגמה בערבית</label>
          <input
            type="text"
            value={form.exampleWord}
            onChange={(e) => onChange({ ...form, exampleWord: e.target.value })}
            className="w-full p-2.5 border border-slate-300 rounded-lg text-base font-arabic font-bold"
            placeholder="למשל: בַּיְת (بَيْت)"
          />
        </div>
        <div>
          <label className="font-semibold text-slate-700 block mb-1">תרגום המילה לעברית</label>
          <input
            type="text"
            value={form.exampleTranslation}
            onChange={(e) => onChange({ ...form, exampleTranslation: e.target.value })}
            className="w-full p-2.5 border border-slate-300 rounded-lg text-sm"
            placeholder="בית"
          />
        </div>
        <div>
          <label className="font-semibold text-slate-700 block mb-1">קישור שמע ייעודי (אופציונלי)</label>
          <input
            type="text"
            value={form.customAudioUrl || ''}
            onChange={(e) => onChange({ ...form, customAudioUrl: e.target.value })}
            className="w-full p-2.5 border border-slate-300 rounded-lg text-sm"
            placeholder="קישור לקובץ mp3 (ברירת מחדל: TTS ערבית)"
          />
        </div>
      </div>
    </div>
  );
}
