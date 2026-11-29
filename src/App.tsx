/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  Volume2,
  ChevronLeft,
  ChevronRight,
  BookOpen,
  Plus,
  Edit3,
  ExternalLink,
  MapPin,
  Mic,
  Lightbulb,
  Sparkles,
  Settings,
  RefreshCw,
  Edit2,
  Trash2,
  Layers,
  X,
  Eye,
  GraduationCap,
  ArrowRight,
  ArrowLeft,
  Menu,
  Lock,
  CheckCircle2
} from 'lucide-react';
import { LearningUnit, LetterItem, LetterFormType } from './types/curriculum';
import { INITIAL_CURRICULUM, CURRICULUM_VERSION_TIMESTAMP } from './data/initialCurriculum';
import { playArabicAudio } from './utils/audio';
import { SvgAnimationPlayer } from './components/SvgAnimationPlayer';
import { DrawingPad } from './components/DrawingPad';
import { GoogleFormTaskCard } from './components/GoogleFormTaskCard';
import { PracticeDrill } from './components/PracticeDrill';
import { TeacherModal } from './components/TeacherModal';
import { Navbar } from './components/Navbar';
import { ShareModal } from './components/ShareModal';
import {
  subscribeToCloudCurriculum,
  saveCurriculumToCloud,
  fetchCurriculumFromCloud,
} from './services/firebaseCurriculum';

// Storage keys
const CURRICULUM_STORAGE_KEY = 'arabic_curriculum_v29_sync';
const CURRICULUM_TIMESTAMP_KEY = 'arabic_curriculum_timestamp';

export default function App() {
  // Load Units from LocalStorage cache (which caches the latest Cloud Firestore sync) or Initial Seed
  const [units, setUnits] = useState<LearningUnit[]>(() => {
    try {
      const savedTime = Number(localStorage.getItem(CURRICULUM_TIMESTAMP_KEY) || 0);

      // If deployed static build is strictly newer than local cache (e.g. brand new app release),
      // show INITIAL_CURRICULUM initially until Cloud Firestore sync completes.
      if (!savedTime || (CURRICULUM_VERSION_TIMESTAMP && CURRICULUM_VERSION_TIMESTAMP > savedTime)) {
        localStorage.setItem(CURRICULUM_TIMESTAMP_KEY, String(CURRICULUM_VERSION_TIMESTAMP || 0));
        localStorage.setItem(CURRICULUM_STORAGE_KEY, JSON.stringify(INITIAL_CURRICULUM));
        return INITIAL_CURRICULUM;
      }

      // Use cached cloud-synced curriculum for instant render on reload (Cloud Firestore will sync right after mount)
      const saved = localStorage.getItem(CURRICULUM_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.sort((a: LearningUnit, b: LearningUnit) => a.order - b.order);
        }
      }
    } catch (e) {
      console.error('[Curriculum] Load error:', e);
    }
    return INITIAL_CURRICULUM;
  });

  // Track whether authoritative Cloud Firestore data has been received in this session
  // so stale static curriculum.json / local API fallbacks can NEVER overwrite live cloud updates!
  const hasCloudDataRef = useRef<boolean>(false);
  const latestCloudTimestampRef = useRef<number>(0);

  // Active View State
  const [activeUnitId, setActiveUnitId] = useState<string>(() => units[0]?.id || '');
  const [activeLetterId, setActiveLetterId] = useState<string>('');
  const [activeFormType, setActiveFormType] = useState<LetterFormType>('isolated');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [isPlayingExampleAudio, setIsPlayingExampleAudio] = useState(false);
  const [isPlayingVowelSound, setIsPlayingVowelSound] = useState(false);
  const [activeAlifAudioChar, setActiveAlifAudioChar] = useState<string | null>(null);
  const [isTeacherModalOpen, setIsTeacherModalOpen] = useState(false);
  const [activeNavSection, setActiveNavSection] = useState<string>('letter-studio');

  // Mode state: Strictly defaults to FALSE (Student Mode) so students NEVER see teacher edit controls!
  // Teacher mode is only enabled if explicitly requested via ?mode=teacher or by entering the teacher PIN.
  const [isTeacherMode, setIsTeacherMode] = useState<boolean>(() => {
    try {
      if (typeof window !== 'undefined' && window.location.search) {
        const params = new URLSearchParams(window.location.search);
        if (
          params.get('mode') === 'teacher' ||
          params.get('teacher') === 'true' ||
          params.get('admin') === 'true'
        ) {
          return true;
        }
      }
    } catch {
      // fallback
    }
    return false;
  });

  // Share with students modal state
  const [isShareModalOpen, setIsShareModalOpen] = useState<boolean>(false);

  // Teacher PIN Login Modal state
  const [isTeacherLoginModalOpen, setIsTeacherLoginModalOpen] = useState<boolean>(false);
  const [teacherPinInput, setTeacherPinInput] = useState<string>('');
  const [teacherPinError, setTeacherPinError] = useState<string>('');

  // Save feedback toast
  const [saveToast, setSaveToast] = useState<string | null>(null);

  // Collapsible Right Sidebar Drawer State:
  // Closed by default so full content is visible immediately without any obstruction!
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);

  // Direct In-Unit Editing State
  const [directEditingLetter, setDirectEditingLetter] = useState<LetterItem | null>(null);
  const [isEditingActiveUnitMeta, setIsEditingActiveUnitMeta] = useState(false);
  const [activeUnitMetaForm, setActiveUnitMetaForm] = useState<Partial<LearningUnit>>({});

  // Sync active unit
  const currentUnit = useMemo(() => {
    return units.find((u) => u.id === activeUnitId) || units[0] || null;
  }, [units, activeUnitId]);

  // Authoritative Cloud Firestore + fallback loading on startup:
  // Priority 1: Cloud Firestore (live server + real-time subscription)
  // Priority 2 (offline/fallback only): /api/curriculum or static ./curriculum.json
  useEffect(() => {
    let isMounted = true;

    const applyCloudCurriculum = (cloudUnits: LearningUnit[], timestamp: number) => {
      if (!isMounted || !Array.isArray(cloudUnits) || cloudUnits.length === 0) return;
      if (hasCloudDataRef.current && timestamp < latestCloudTimestampRef.current) {
        return;
      }
      hasCloudDataRef.current = true;
      latestCloudTimestampRef.current = timestamp;
      setUnits(cloudUnits);
      try {
        localStorage.setItem(CURRICULUM_TIMESTAMP_KEY, String(timestamp));
        localStorage.setItem(CURRICULUM_STORAGE_KEY, JSON.stringify(cloudUnits));
      } catch {
        // ignore storage full
      }
    };

    // Real-time Cloud Firestore listener (handles live teacher updates & initial sync)
    const unsubscribe = subscribeToCloudCurriculum((cloudUnits, timestamp, fromCache) => {
      // Apply immediately for fast UX, and if fromCache=true, getDocFromServer below will refresh with server truth
      if (!fromCache || !hasCloudDataRef.current) {
        applyCloudCurriculum(cloudUnits, timestamp);
      }
    });

    async function loadCurriculumWithCloudPriority() {
      // 1. Fetch directly from Cloud Firestore server first
      const cloudResult = await fetchCurriculumFromCloud();
      if (cloudResult && cloudResult.units.length > 0 && isMounted) {
        applyCloudCurriculum(cloudResult.units, cloudResult.timestamp);
        return;
      }

      // If real-time listener already received cloud data while fetching, do NOT overwrite with static files!
      if (hasCloudDataRef.current || !isMounted) return;

      // 2. Fallback: Try local dev server API
      try {
        const res = await fetch('/api/curriculum?t=' + Date.now());
        if (res.ok) {
          const data = await res.json();
          if (Array.isArray(data) && data.length > 0 && isMounted && !hasCloudDataRef.current) {
            setUnits(data);
            return;
          }
        }
      } catch {
        // server not available (e.g. static host like GitHub Pages)
      }

      if (hasCloudDataRef.current || !isMounted) return;

      // 3. Fallback: Try static public curriculum.json (only if Firestore is offline/unavailable)
      const candidateUrls: string[] = [
        './curriculum.json?t=' + Date.now(),
        'curriculum.json?t=' + Date.now(),
      ];
      try {
        const loc = window.location;
        let baseDir = loc.pathname;
        if (baseDir.endsWith('.html') || baseDir.endsWith('.htm')) {
          baseDir = baseDir.substring(0, baseDir.lastIndexOf('/') + 1);
        } else if (!baseDir.endsWith('/')) {
          baseDir = baseDir + '/';
        }
        candidateUrls.push(loc.origin + baseDir + 'curriculum.json?t=' + Date.now());
        candidateUrls.push(loc.origin + '/curriculum.json?t=' + Date.now());
      } catch {
        // ignore
      }

      for (const url of candidateUrls) {
        if (hasCloudDataRef.current || !isMounted) return;
        try {
          const staticRes = await fetch(url);
          if (staticRes.ok) {
            const staticData = await staticRes.json();
            if (
              Array.isArray(staticData) &&
              staticData.length > 0 &&
              isMounted &&
              !hasCloudDataRef.current
            ) {
              setUnits(staticData);
              try {
                localStorage.setItem(
                  CURRICULUM_TIMESTAMP_KEY,
                  String(CURRICULUM_VERSION_TIMESTAMP || 0)
                );
                localStorage.setItem(CURRICULUM_STORAGE_KEY, JSON.stringify(staticData));
              } catch {
                // ignore
              }
              return;
            }
          }
        } catch {
          // try next candidate
        }
      }
    }

    loadCurriculumWithCloudPriority();

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, []);

  // Sync active letter when unit changes
  useEffect(() => {
    if (currentUnit && currentUnit.letters.length > 0) {
      if (!currentUnit.letters.some((l) => l.id === activeLetterId)) {
        setActiveLetterId(currentUnit.letters[0].id);
        setActiveFormType('isolated');
      }
    } else {
      setActiveLetterId('');
    }
  }, [currentUnit, activeLetterId]);

  const currentLetter = useMemo(() => {
    if (!currentUnit) return null;
    return (
      currentUnit.letters.find((l) => l.id === activeLetterId) ||
      currentUnit.letters[0] ||
      null
    );
  }, [currentUnit, activeLetterId]);

  // Save changes from Teacher Mode or inline editor:
  // Updates local state, Cloud Firestore (live sync for all students & GitHub Pages), and server backend
  const handleSaveCurriculum = async (updatedUnits: LearningUnit[]) => {
    const sorted = [...updatedUnits].sort((a, b) => a.order - b.order);
    const saveTs = Math.max(Date.now(), latestCloudTimestampRef.current + 1);
    hasCloudDataRef.current = true;
    latestCloudTimestampRef.current = saveTs;

    setUnits(sorted);
    try {
      localStorage.setItem(CURRICULUM_TIMESTAMP_KEY, String(saveTs));
      localStorage.setItem(CURRICULUM_STORAGE_KEY, JSON.stringify(sorted));
    } catch {
      // storage full
    }

    // 1. Save directly to Cloud Firestore (Real-time live sync for all students & GitHub Pages)
    let cloudSuccess = false;
    try {
      setSaveToast('שומר בענן ומסנכרן את כל התלמידים בזמן אמת...');
      const cloudTime = await saveCurriculumToCloud(sorted, saveTs);
      if (cloudTime) {
        cloudSuccess = true;
        localStorage.setItem(CURRICULUM_TIMESTAMP_KEY, String(cloudTime));
      }
    } catch (cloudErr) {
      console.error('[Cloud Save] Firestore save error:', cloudErr);
    }

    // 2. Persist to server / backend file system if running in fullstack dev
    try {
      await fetch('/api/curriculum', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(sorted),
      });
    } catch {
      // static host like GitHub Pages
    }

    if (cloudSuccess) {
      setSaveToast('השינויים והטפסים נשמרו בענן ומתעדכנים אצל כל התלמידים בזמן אמת (ללא צורך בעדכון GitHub)!');
    } else {
      setSaveToast('שגיאה בשמירה לענן — השינויים נשמרו מקומית בלבד. אנא בדקו חיבור לאינטרנט ונסו שוב.');
    }
    setTimeout(() => setSaveToast(null), 4000);
  };

  const handleTeacherLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const entered = teacherPinInput.trim().toUpperCase();
    if (entered === 'Z0404') {
      setIsTeacherMode(true);
      setIsTeacherLoginModalOpen(false);
      setTeacherPinInput('');
      setTeacherPinError('');
      setSaveToast('ברוכים הבאים למצב מורה ועריכה!');
      setTimeout(() => setSaveToast(null), 3000);
    } else {
      setTeacherPinError('קוד גישה שגוי. אנא נסו שוב.');
    }
  };

  const handleResetToDefaults = () => {
    setUnits(INITIAL_CURRICULUM);
    localStorage.removeItem(CURRICULUM_STORAGE_KEY);
    localStorage.removeItem(CURRICULUM_TIMESTAMP_KEY);
    if (INITIAL_CURRICULUM[0]) {
      setActiveUnitId(INITIAL_CURRICULUM[0].id);
      setActiveLetterId(INITIAL_CURRICULUM[0].letters[0]?.id || '');
    }
  };

  // Delete a letter/item directly from inside the active unit
  const handleDeleteLetterFromUnit = (letterIdToDelete?: string) => {
    if (!currentUnit) return;
    const targetId = letterIdToDelete || activeLetterId;
    const targetItem = currentUnit.letters.find((l) => l.id === targetId);
    if (!targetItem) return;

    if (
      confirm(`האם למחוק את האות/הפריט "${targetItem.name || targetItem.char}" מיחידה זו?`)
    ) {
      const updatedLetters = currentUnit.letters.filter((l) => l.id !== targetId);
      const updatedUnits = units.map((u) =>
        u.id === currentUnit.id ? { ...u, letters: updatedLetters } : u
      );
      handleSaveCurriculum(updatedUnits);

      if (activeLetterId === targetId) {
        if (updatedLetters.length > 0) {
          setActiveLetterId(updatedLetters[0].id);
        } else {
          setActiveLetterId('');
        }
      }
    }
  };

  // Delete entire unit
  const handleDeleteActiveUnit = () => {
    if (!currentUnit) return;
    if (units.length <= 1) {
      alert('חייבת להישאר לפחות יחידת לימוד אחת במערכת.');
      return;
    }
    if (confirm(`האם למחוק את היחידה "${currentUnit.title}" וכל התכנים שבה?`)) {
      const remainingUnits = units
        .filter((u) => u.id !== currentUnit.id)
        .map((u, idx) => ({ ...u, order: idx + 1 }));
      handleSaveCurriculum(remainingUnits);
      setActiveUnitId(remainingUnits[0].id);
    }
  };

  // Audio Playback
  const handlePlayLetterAudio = () => {
    if (!currentLetter) return;
    setIsPlayingAudio(true);
    playArabicAudio(
      currentLetter.char,
      currentLetter.customAudioUrl,
      () => setIsPlayingAudio(true),
      () => setIsPlayingAudio(false),
      false
    );
  };

  // Audio Playback for Example Word - STRICTLY in Waqf without final vowels
  const handlePlayExampleWordAudio = () => {
    if (!currentLetter?.exampleWord) return;
    setIsPlayingExampleAudio(true);
    playArabicAudio(
      currentLetter.exampleWord,
      undefined,
      () => setIsPlayingExampleAudio(true),
      () => setIsPlayingExampleAudio(false),
      true // strips final vowels/tanween for clean Waqf pronunciation
    );
  };

  // Audio Playback for Vowel phoneme sound
  const handlePlayVowelPhonemeAudio = () => {
    if (!currentLetter) return;
    setIsPlayingVowelSound(true);
    playArabicAudio(
      currentLetter.char,
      undefined,
      () => setIsPlayingVowelSound(true),
      () => setIsPlayingVowelSound(false),
      false
    );
  };

  // Audio Playback for specific Alif vowel variations
  const handlePlayAlifVowel = (arabicChar: string) => {
    setActiveAlifAudioChar(arabicChar);
    playArabicAudio(
      arabicChar,
      undefined,
      () => setActiveAlifAudioChar(arabicChar),
      () => setActiveAlifAudioChar(null),
      false
    );
  };

  // Helper to format explanation text: preserves line breaks and magnifies Arabic characters & harakat
  const renderPedagogicalText = (text: string) => {
    if (!text) return null;
    const lines = text.split('\n');
    return (
      <div className="space-y-2">
        {lines.map((line, lIdx) => {
          if (!line.trim()) return <div key={lIdx} className="h-1.5" />;
          // Split along Arabic character chunks with diacritics
          const parts = line.split(
            /([\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFF]+[\u064B-\u0652]*)/g
          );
          return (
            <p key={lIdx} className="text-base sm:text-lg text-slate-800 leading-relaxed font-medium">
              {parts.map((part, pIdx) => {
                if (/[\u0600-\u06FF]/.test(part)) {
                  return (
                    <span
                      key={pIdx}
                      className="font-arabic text-2xl sm:text-3xl font-bold text-indigo-950 px-1 inline-block align-middle"
                      dir="rtl"
                    >
                      {part}
                    </span>
                  );
                }
                return <span key={pIdx}>{part}</span>;
              })}
            </p>
          );
        })}
      </div>
    );
  };

  // Unit navigation
  const currentUnitIndex = useMemo(() => {
    return units.findIndex((u) => u.id === activeUnitId);
  }, [units, activeUnitId]);

  const goToNextUnit = () => {
    if (currentUnitIndex < units.length - 1) {
      const nextU = units[currentUnitIndex + 1];
      setActiveUnitId(nextU.id);
      if (nextU.letters.length > 0) {
        setActiveLetterId(nextU.letters[0].id);
      }
      setIsSidebarOpen(false);
    }
  };

  const goToPrevUnit = () => {
    if (currentUnitIndex > 0) {
      const prevU = units[currentUnitIndex - 1];
      setActiveUnitId(prevU.id);
      if (prevU.letters.length > 0) {
        setActiveLetterId(prevU.letters[0].id);
      }
      setIsSidebarOpen(false);
    }
  };

  // Letter navigation within current unit
  const currentLetterIndex = useMemo(() => {
    if (!currentUnit) return -1;
    return currentUnit.letters.findIndex((l) => l.id === activeLetterId);
  }, [currentUnit, activeLetterId]);

  const goToNextLetter = () => {
    if (!currentUnit) return;
    if (currentLetterIndex < currentUnit.letters.length - 1) {
      setActiveLetterId(currentUnit.letters[currentLetterIndex + 1].id);
      setActiveFormType('isolated');
      setIsSidebarOpen(false);
    }
  };

  const goToPrevLetter = () => {
    if (!currentUnit) return;
    if (currentLetterIndex > 0) {
      setActiveLetterId(currentUnit.letters[currentLetterIndex - 1].id);
      setActiveFormType('isolated');
      setIsSidebarOpen(false);
    }
  };

  // Direct In-Unit Add Letter handler
  const handleDirectAddLetter = () => {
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
    setDirectEditingLetter(newLetter);
  };

  // Save in-unit unit meta edit
  const handleSaveActiveUnitMeta = () => {
    if (!currentUnit) return;
    const updated = units.map((u) => {
      if (u.id !== currentUnit.id) return u;
      const newUrl = activeUnitMetaForm.googleFormUrl?.trim() || '';
      const newTitle = activeUnitMetaForm.googleFormTitle?.trim() || '';
      let forms = u.googleForms ? [...u.googleForms] : [];
      if (newUrl && forms.length === 0) {
        forms = [{ id: `form-${Date.now()}`, title: newTitle || 'משימת סיכום ב-Google Forms', url: newUrl }];
      } else if (newUrl && forms.length > 0) {
        forms[0] = { ...forms[0], url: newUrl, title: newTitle || forms[0].title };
      }
      return {
        ...u,
        title: activeUnitMetaForm.title || u.title,
        subtitle: activeUnitMetaForm.subtitle || u.subtitle,
        description: activeUnitMetaForm.description || u.description,
        category: (activeUnitMetaForm.category as 'letters' | 'vowels' | 'rules') || u.category,
        googleFormTitle: newTitle || u.googleFormTitle,
        googleFormUrl: newUrl,
        googleForms: forms,
      };
    });
    handleSaveCurriculum(updated);
    setIsEditingActiveUnitMeta(false);
  };

  // Form labels for letters with multiple positions
  const formLabels: { key: LetterFormType; label: string; sub: string }[] = [
    { key: 'isolated', label: 'בודדת', sub: 'Isolated' },
    { key: 'initial', label: 'תחילת מילה', sub: 'Initial' },
    { key: 'medial', label: 'אמצע מילה', sub: 'Medial' },
    { key: 'final', label: 'סוף מילה', sub: 'Final' },
  ];

  const currentSvg = useMemo(() => {
    if (!currentLetter) return '';
    return currentLetter.svgForms[activeFormType] || '';
  }, [currentLetter, activeFormType]);

  const scrollToSection = (id: string) => {
    setActiveNavSection(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/70 text-slate-800 w-full max-w-full overflow-x-hidden relative">
      {/* Top Bar Navigation */}
      <Navbar
        onOpenTeacherModal={() => setIsTeacherModalOpen(true)}
        onOpenShareModal={() => setIsShareModalOpen(true)}
        activeSection={activeNavSection}
        onNavigateSection={scrollToSection}
        progressPercent={Math.round(((currentUnitIndex + 1) / units.length) * 100)}
        isTeacherMode={isTeacherMode}
        onToggleTeacherMode={() => setIsTeacherMode(!isTeacherMode)}
      />

      {/* Teacher Mode Active Sticky Banner */}
      {isTeacherMode && (
        <div className="bg-amber-500 text-white text-xs font-semibold py-2 px-3 sm:px-6 shadow-xs sticky top-16 z-30 flex items-center justify-between border-b border-amber-600">
          <div className="max-w-7xl mx-auto w-full flex items-center justify-between gap-2">
            <span className="flex items-center gap-1.5 truncate">
              <GraduationCap className="w-4 h-4 shrink-0" />
              <span className="truncate">מצב מורה (עריכה) פעיל — כל שינוי נשמר ישירות ומשפיע על כל גרסאות השיתוף</span>
            </span>
            <button
              type="button"
              onClick={() => setIsTeacherMode(false)}
              className="bg-white/20 hover:bg-white/30 text-white px-2.5 py-1 rounded-lg text-[11px] sm:text-xs transition-colors shrink-0 cursor-pointer font-bold whitespace-nowrap"
            >
              נעילה ומעבר למצב תלמיד
            </button>
          </div>
        </div>
      )}

      {/* Floating Right Sidebar Trigger Tab (Always accessible on right edge, non-overflowing) */}
      <div className="fixed top-20 sm:top-24 right-0 z-40 pointer-events-auto">
        <button
          type="button"
          onClick={() => setIsSidebarOpen(true)}
          className="flex items-center gap-1.5 sm:gap-2 py-2 sm:py-3 px-2 sm:px-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-l-2xl shadow-xl border-y border-l border-indigo-400 transition-all cursor-pointer group select-none"
          title="לחצו לפתיחת סרגל אותיות היחידה"
        >
          <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4 group-hover:-translate-x-0.5 transition-transform" />
          <span className="font-arabic text-base sm:text-lg font-bold">{currentLetter?.char || 'ـ'}</span>
          <span className="hidden sm:inline">סרגל אותיות ({currentUnit?.letters.length})</span>
        </button>
      </div>

      {/* Main Container - Strict overflow prevention and mobile paddings */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 py-4 sm:py-7 space-y-5 sm:space-y-6 overflow-x-hidden">
        {/* Top Units Carousel & Unit Selector Bar */}
        <section id="units" className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 shadow-xs space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="p-2.5 rounded-xl bg-indigo-50 text-indigo-700 shrink-0">
                <BookOpen className="w-5 h-5" />
              </span>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-semibold text-indigo-600 block">
                    יחידה {currentUnit?.order || 1} מתוך {units.length}
                  </span>
                  <span className="text-slate-300">·</span>
                  <span className="text-xs text-slate-500 font-medium">
                    {currentUnit?.category === 'vowels'
                      ? 'התנועות וסימני העזר (5 תנועות יסוד)'
                      : 'אותיות האלפבית הערבי'}
                  </span>
                </div>
                <h1 className="text-lg sm:text-xl font-bold text-slate-900 mt-0.5">
                  {currentUnit?.title}
                </h1>
                <p className="text-xs text-slate-500 mt-0.5">
                  {currentUnit?.subtitle}
                </p>
              </div>
            </div>

            {/* Direct Unit Management Actions */}
            <div className="flex items-center gap-2 self-start md:self-auto shrink-0 flex-wrap">
              {/* Button to open letters drawer */}
              <button
                type="button"
                onClick={() => setIsSidebarOpen(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-colors cursor-pointer shadow-xs"
                title="פתיחת סרגל האותיות מצד ימין"
              >
                <Menu className="w-3.5 h-3.5" />
                <span>רשימת אותיות היחידה ({currentUnit?.letters.length})</span>
              </button>

              {isTeacherMode ? (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      if (currentUnit) {
                        setActiveUnitMetaForm(currentUnit);
                        setIsEditingActiveUnitMeta(true);
                      }
                    }}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-xs font-semibold transition-colors cursor-pointer"
                    title="עריכת כותרת, הסבר וקישור Google Forms של יחידה זו"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>עריכת פרטי היחידה</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleDirectAddLetter}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold transition-colors cursor-pointer shadow-xs"
                    title="הוספת אות, תנועה או תו חדש ישירות לתוך יחידה זו"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>הוספת תוכן ליחידה זו</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleDeleteActiveUnit}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold transition-colors cursor-pointer"
                    title="מחיקת יחידת לימוד זו"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>מחיקת יחידה</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsTeacherModalOpen(true)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold transition-colors cursor-pointer"
                    title="פתיחת מסך סדר הפרקים וגיבוי"
                  >
                    <Settings className="w-3.5 h-3.5" />
                    <span>סדר פרקים</span>
                  </button>
                </>
              ) : null}
            </div>
          </div>

          {/* Units Segmented Buttons Carousel */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1.5 pt-1 border-t border-slate-100">
            {units.map((u, idx) => {
              const isSelected = u.id === activeUnitId;
              return (
                <button
                  key={u.id}
                  type="button"
                  onClick={() => {
                    setActiveUnitId(u.id);
                    if (u.letters.length > 0) {
                      setActiveLetterId(u.letters[0].id);
                    }
                    setIsSidebarOpen(false); // Slides sidebar to right
                  }}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all border cursor-pointer shrink-0 ${
                    isSelected
                      ? 'bg-indigo-600 text-white border-indigo-600 shadow-xs ring-2 ring-indigo-200'
                      : 'bg-white hover:bg-slate-50 text-slate-700 border-slate-200'
                  }`}
                >
                  <span className="font-mono">{idx + 1}.</span>
                  <span>
                    {u.category === 'vowels'
                      ? 'התנועות'
                      : u.title.split(':')[1]?.trim().split('(')[0]?.trim() || u.title}
                  </span>
                  <span
                    className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                      isSelected ? 'bg-indigo-700 text-indigo-100' : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {u.letters.length}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* ========================================================================= */}
        {/* FULL-WIDTH ACTIVE LETTER STUDIO (100% UNOBSTRUCTED, NO SIDEBAR OVERLAP)   */}
        {/* ========================================================================= */}
        {currentLetter ? (
          <section id="letter-studio" className="space-y-6">
            {/* 1. Hero Letter Header Banner */}
            <div className="bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5">
              <div className="flex items-center gap-4 sm:gap-5">
                {/* Big Visual Character Box */}
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-indigo-50 to-purple-50 border border-indigo-100 flex items-center justify-center font-arabic text-5xl font-bold text-indigo-900 shadow-inner shrink-0">
                  {currentLetter.char}
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h2 className="text-2xl font-extrabold text-slate-900">
                      {currentLetter.name}
                    </h2>
                    {currentLetter.nameArabic && (
                      <span className="text-base font-arabic font-bold text-slate-400">
                        ({currentLetter.nameArabic})
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-slate-600 font-medium">
                    {currentLetter.hebrewSound}
                  </p>

                  {/* Rule metadata */}
                  {currentLetter.nonConnecting && (
                    <span className="inline-block text-xs text-amber-700 bg-amber-50 px-2 py-0.5 rounded-md font-medium mt-1">
                      מאותיות "דוד ארז" שאינן מתחברות משמאל
                    </span>
                  )}
                </div>
              </div>

              {/* Quick Letter Stepper Navigation + Actions */}
              <div className="flex items-center gap-2.5 w-full sm:w-auto flex-wrap">
                {/* Quick Prev / Next Letter in Header */}
                <div className="flex items-center gap-1 bg-slate-50 p-1 rounded-xl border border-slate-200">
                  <button
                    type="button"
                    disabled={currentLetterIndex <= 0}
                    onClick={goToPrevLetter}
                    className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed text-slate-700 text-xs font-medium cursor-pointer transition-colors"
                    title="האות הקודמת"
                  >
                    <ChevronRight className="w-3.5 h-3.5" />
                    <span>הקודמת</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsSidebarOpen(true)}
                    className="px-2 py-1.5 text-xs text-indigo-600 font-semibold hover:bg-indigo-50 rounded-lg cursor-pointer transition-colors"
                    title="פתיחת סרגל האותיות מצד ימין"
                  >
                    <span>{currentLetterIndex + 1} / {currentUnit?.letters.length}</span>
                  </button>

                  <button
                    type="button"
                    disabled={
                      !currentUnit || currentLetterIndex >= currentUnit.letters.length - 1
                    }
                    onClick={goToNextLetter}
                    className="flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 disabled:opacity-30 disabled:cursor-not-allowed text-slate-700 text-xs font-medium cursor-pointer transition-colors"
                    title="האות הבאה"
                  >
                    <span>הבאה</span>
                    <ChevronLeft className="w-3.5 h-3.5" />
                  </button>
                </div>

                {isTeacherMode && (
                  <>
                    <button
                      type="button"
                      onClick={() => setDirectEditingLetter(currentLetter)}
                      className="flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold transition-colors cursor-pointer shadow-xs"
                      title="עריכת ההסברים, ה-SVG וההגדרות של אות זו"
                    >
                      <Edit3 className="w-4 h-4 text-indigo-600" />
                      <span>עריכת אות זו</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDeleteLetterFromUnit()}
                      className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-700 text-xs font-semibold transition-colors cursor-pointer shadow-xs"
                      title="מחיקת אות/פריט זה מתוך יחידת הלימוד"
                    >
                      <Trash2 className="w-4 h-4 text-rose-600" />
                      <span>מחיקת אות זו</span>
                    </button>
                  </>
                )}

                <button
                  type="button"
                  onClick={handlePlayLetterAudio}
                  className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm transition-all shadow-xs cursor-pointer ${
                    isPlayingAudio
                      ? 'bg-amber-500 text-white scale-105'
                      : 'bg-indigo-600 hover:bg-indigo-700 text-white'
                  }`}
                  title="האזנה להגייה"
                >
                  <Volume2 className={`w-4 h-4 ${isPlayingAudio ? 'animate-bounce' : ''}`} />
                  <span>{isPlayingAudio ? 'משמיע...' : 'השמעת הגייה'}</span>
                </button>
              </div>
            </div>

            {/* 2. PEDAGOGICAL EXPLANATION & MEMORY TIP (PLACED IMMEDIATELY AT TOP FOR ZERO OBSCURITY!) */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wider">
                  <Lightbulb className="w-4 h-4 text-amber-500" />
                  <span>הסבר פדגוגי וכללי כתיבה</span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setIsSidebarOpen(true)}
                    className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 flex items-center gap-1 cursor-pointer"
                  >
                    <span>החלפת אות בסרגל</span>
                    <ArrowLeft className="w-3.5 h-3.5" />
                  </button>

                  {isTeacherMode && (
                    <button
                      type="button"
                      onClick={() => setDirectEditingLetter(currentLetter)}
                      className="text-xs text-indigo-600 hover:text-indigo-800 font-semibold cursor-pointer mr-2"
                    >
                      עריכת הסבר זה ✎
                    </button>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Hebrew Explanation & Memory Tip */}
                <div className="md:col-span-2 space-y-3">
                  {renderPedagogicalText(currentLetter.explanation)}

                  {currentLetter.memoryTip && (
                    <div className="p-3.5 bg-amber-50/80 border border-amber-200/70 rounded-xl text-sm text-amber-900 leading-relaxed flex items-start gap-2.5">
                      <span className="font-bold shrink-0">💡 טיפ לזיכרון:</span>
                      <span>{currentLetter.memoryTip}</span>
                    </div>
                  )}
                </div>

                {/* Example Word Card with clean Waqf audio (NO final vowels/tanween) */}
                {currentLetter.exampleWord ? (
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-3">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span className="font-semibold">מילה לדוגמה:</span>
                    </div>

                    <div className="flex items-center justify-between">
                      <span className="font-arabic text-3xl font-bold text-indigo-900">
                        {currentLetter.exampleWord}
                      </span>

                      <button
                        type="button"
                        onClick={handlePlayExampleWordAudio}
                        className={`p-2.5 rounded-xl transition-all cursor-pointer ${
                          isPlayingExampleAudio
                            ? 'bg-amber-500 text-white scale-110'
                            : 'bg-white text-indigo-600 hover:bg-indigo-50 border border-slate-200 shadow-xs'
                        }`}
                        title="השמעת המילה לדוגמה"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                    </div>

                    <span className="text-xs text-slate-700 font-medium">
                      תרגום: {currentLetter.exampleTranslation}
                    </span>
                  </div>
                ) : (
                  <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center text-xs text-slate-400">
                    אין מילת דוגמה מוגדרת
                  </div>
                )}
              </div>

              {/* Dedicated Visual Showcase for Alif Vowels (أَ, أُ, أْ, إِ) with Large, Legible Typography */}
              {currentLetter.id === 'alif' && (
                <div className="mt-5 pt-5 border-t border-slate-200/90 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="p-1.5 rounded-lg bg-indigo-100 text-indigo-700">
                      <Sparkles className="w-4 h-4" />
                    </span>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">
                        תנועות האות אליף בתוספת המזה (الحركات مع الهمزة)
                      </h4>
                      <p className="text-xs text-slate-500">
                        תצוגה מוגדלת וברורה של צורות האליף המנוקדות — הקליקו על כפתור השמע להאזנה להגייה
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {[
                      {
                        char: 'أَ',
                        sound: 'נשמע כ-a',
                        translit: 'אַ (פתחה)',
                        desc: 'הפתחה מעל האות בתוספת המזה',
                        badge: 'bg-emerald-100 text-emerald-800 border-emerald-200',
                      },
                      {
                        char: 'أُ',
                        sound: 'נשמע כ-u',
                        translit: 'אוּ (דמה)',
                        desc: 'הדמה מעל האות בתוספת המזה',
                        badge: 'bg-blue-100 text-blue-800 border-blue-200',
                      },
                      {
                        char: 'أْ',
                        sound: 'נשמע כ--e (אֶ)',
                        translit: 'אֶ (סוכון)',
                        desc: 'הסוכון מעל האות בתוספת המזה',
                        badge: 'bg-amber-100 text-amber-800 border-amber-200',
                      },
                      {
                        char: 'إِ',
                        sound: 'נשמע כ-אי',
                        translit: 'אִי (כסרה)',
                        desc: 'הכסרה מתחת עם המזה חוצצת',
                        badge: 'bg-purple-100 text-purple-800 border-purple-200',
                      },
                    ].map((vItem, vIdx) => {
                      const isPlayingThis = activeAlifAudioChar === vItem.char;
                      return (
                        <div
                          key={vIdx}
                          className="p-4 rounded-xl bg-slate-50/90 hover:bg-white border border-slate-200 hover:border-indigo-300 transition-all flex flex-col justify-between shadow-xs gap-3 group"
                        >
                          <div className="flex items-start justify-between">
                            <span
                              className="font-arabic text-4xl sm:text-5xl font-bold text-indigo-950 leading-none select-none drop-shadow-xs py-1"
                              dir="rtl"
                            >
                              {vItem.char}
                            </span>
                            <span
                              className={`text-xs px-2.5 py-0.5 rounded-full font-bold border ${vItem.badge}`}
                            >
                              {vItem.sound}
                            </span>
                          </div>

                          <div className="space-y-1">
                            <p className="text-xs text-slate-800 font-medium leading-relaxed">
                              {vItem.desc}
                            </p>
                            <span className="text-[11px] text-slate-500 block">
                              צליל: <strong className="text-slate-800">{vItem.translit}</strong>
                            </span>
                          </div>

                          <button
                            type="button"
                            onClick={() => handlePlayAlifVowel(vItem.char)}
                            className={`w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold cursor-pointer shadow-2xs transition-all active:scale-95 ${
                              isPlayingThis
                                ? 'bg-amber-500 text-white scale-102'
                                : 'bg-white hover:bg-indigo-600 hover:text-white text-slate-700 border border-slate-200 hover:border-indigo-600'
                            }`}
                            title={`האזנה להגיית ${vItem.char}`}
                          >
                            <Volume2 className={`w-3.5 h-3.5 ${isPlayingThis ? 'animate-bounce' : ''}`} />
                            <span>{isPlayingThis ? 'משמיע...' : `השמעת הגייה (${vItem.char})`}</span>
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* 3. Special Callouts for Vowels (Position & Sound) */}
            {(currentLetter.soundDescription || currentLetter.positionDescription) && (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {currentLetter.soundDescription && (
                  <div className="p-4 rounded-xl bg-emerald-50/80 border border-emerald-200/70 flex items-start justify-between gap-3 shadow-xs">
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-emerald-100 text-emerald-800 shrink-0">
                        <Mic className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="text-xs font-bold text-emerald-900 block">
                          הצליל שהתנועה עושה:
                        </span>
                        <p className="text-xs text-emerald-800 mt-0.5 leading-relaxed font-medium">
                          {currentLetter.soundDescription}
                        </p>
                      </div>
                    </div>

                    {/* Pronounce pure vowel sound */}
                    <button
                      type="button"
                      onClick={handlePlayVowelPhonemeAudio}
                      className="p-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold shrink-0 cursor-pointer flex items-center gap-1 shadow-xs transition-colors"
                      title="השמעת צליל התנועה"
                    >
                      <Volume2 className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">צליל התנועה</span>
                    </button>
                  </div>
                )}

                {currentLetter.positionDescription && (
                  <div className="p-4 rounded-xl bg-sky-50/80 border border-sky-200/70 flex items-start gap-3 shadow-xs">
                    <div className="p-2 rounded-lg bg-sky-100 text-sky-800 shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-xs font-bold text-sky-900 block">
                        מיקום התנועה ביחס לאות:
                      </span>
                      <p className="text-xs text-sky-800 mt-0.5 leading-relaxed font-medium">
                        {currentLetter.positionDescription}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* 4. Forms Tabs Selector (For letters with position variations) */}
            {currentUnit?.category === 'letters' && (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    צורות כתיבה של האות:
                  </span>
                  <span className="text-xs text-slate-400">
                    {currentLetter.nonConnecting
                      ? 'אות זו אינה מתחברת משמאל (תחילת מילה נכתבת כבודדת, אמצע כסופית)'
                      : 'בחרו צורה לצפייה בהדמיית הכתיבה'}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {formLabels.map((f) => {
                    const isSelected = activeFormType === f.key;
                    const isAvailable = Boolean(currentLetter.svgForms[f.key]);

                    return (
                      <button
                        key={f.key}
                        type="button"
                        disabled={!isAvailable}
                        onClick={() => setActiveFormType(f.key)}
                        className={`p-3 rounded-xl border text-right transition-all flex flex-col justify-between cursor-pointer ${
                          !isAvailable
                            ? 'opacity-40 bg-slate-100 border-slate-200 cursor-not-allowed'
                            : isSelected
                            ? 'bg-white border-indigo-600 shadow-sm ring-1 ring-indigo-200'
                            : 'bg-white/80 border-slate-200 hover:border-slate-300'
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span
                            className={`font-bold text-sm ${
                              isSelected ? 'text-indigo-600' : 'text-slate-800'
                            }`}
                          >
                            {f.label}
                          </span>
                          <span className="text-[10px] text-slate-400 font-mono">
                            {f.sub}
                          </span>
                        </div>
                        <span className="text-[11px] text-slate-500 mt-1">
                          {!isAvailable
                            ? 'לא קיימת הדמיה'
                            : isSelected
                            ? 'מוצגת הדמיה'
                            : 'לחצו לצפייה'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* 5. Two-Zone Stage: SVG Stroke Demonstration + Drawing Pad (Cancelled exclusively in vowels unit) */}
            {currentUnit?.category !== 'vowels' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                {/* Left: Animated SVG Stroke Player */}
                <SvgAnimationPlayer
                  svgContent={currentSvg}
                  letterName={currentLetter.name}
                  formLabel={
                    formLabels.find((f) => f.key === activeFormType)?.label || 'בודדת'
                  }
                  isNonConnecting={currentLetter.nonConnecting}
                />

                {/* Right: Interactive Student Tracing Blackboard */}
                <DrawingPad
                  letterChar={currentLetter.char}
                  letterName={currentLetter.name}
                />
              </div>
            )}
          </section>
        ) : (
          <div className="text-center py-16 bg-white border border-slate-200 rounded-2xl p-6">
            <p className="text-slate-500 text-sm mb-3">אין עדיין אותיות או תכנים ביחידה זו.</p>
            {isTeacherMode && (
              <button
                type="button"
                onClick={handleDirectAddLetter}
                className="px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-semibold cursor-pointer"
              >
                + הוספת פריט ראשון ליחידה זו
              </button>
            )}
          </div>
        )}

        {/* In-App Quick Drill */}
        {currentUnit && (
          <section id="practice-drill" className="space-y-3">
            <PracticeDrill key={currentUnit.id} unit={currentUnit} />
          </section>
        )}

        {/* Google Forms Task Card (Clean direct links row by row, 1-4 forms per unit) */}
        {currentUnit && (
          <section id="google-form">
            <GoogleFormTaskCard
              unit={currentUnit}
              isTeacherMode={isTeacherMode}
              onUpdateUnitForms={(newForms) => {
                const updatedUnits = units.map((u) =>
                  u.id === currentUnit.id
                    ? {
                        ...u,
                        googleForms: newForms,
                        googleFormUrl: newForms[0]?.url || '',
                        googleFormTitle: newForms[0]?.title || '',
                      }
                    : u
                );
                handleSaveCurriculum(updatedUnits);
              }}
              onOpenTeacherEdit={() => {
                setActiveUnitMetaForm(currentUnit);
                setIsEditingActiveUnitMeta(true);
              }}
            />
          </section>
        )}
      </main>

      {/* ========================================================================= */}
      {/* COLLAPSIBLE SIDEBAR DRAWER ON THE RIGHT (סרגל נשלף מצד ימין)              */}
      {/* Automatically slides to the right when a letter or unit is selected!      */}
      {/* ========================================================================= */}
      {/* Backdrop */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs transition-opacity duration-300"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Drawer Container - Invisible & inert when closed to prevent mobile RTL viewport stretching */}
      <aside
        className={`fixed inset-y-0 right-0 z-50 w-full max-w-[85vw] sm:max-w-md bg-white shadow-2xl border-l border-slate-200 flex flex-col transition-all duration-300 ease-in-out ${
          isSidebarOpen
            ? 'translate-x-0 opacity-100 pointer-events-auto visible'
            : 'translate-x-full opacity-0 pointer-events-none invisible'
        }`}
      >
        {/* Drawer Header */}
        <div className="p-4 border-b border-slate-200 bg-slate-50/80 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="p-2 rounded-xl bg-indigo-100 text-indigo-700">
              <Layers className="w-4 h-4" />
            </span>
            <div>
              <h3 className="text-sm font-bold text-slate-900">
                {currentUnit?.category === 'vowels' ? 'רשימת התנועות ביחידה' : 'אותיות היחידה'}
              </h3>
              <p className="text-[11px] text-slate-500">
                בחרו אות והסרגל יזוז ימינה כדי להציג את התוכן במלואו
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsSidebarOpen(false)}
            className="p-1.5 text-slate-400 hover:text-slate-700 hover:bg-slate-200 rounded-xl transition-colors cursor-pointer"
            title="סגירת הסרגל ימינה"
          >
            <ChevronRight className="w-5 h-5 text-indigo-600" />
          </button>
        </div>

        {/* Scrollable Letter Cards List in Drawer */}
        <div className="flex-1 p-3 space-y-2 overflow-y-auto">
          {currentUnit?.letters.map((letter, idx) => {
            const isSelected = letter.id === activeLetterId;

            return (
              <div
                key={letter.id}
                className={`w-full flex items-center justify-between p-3 rounded-xl border text-right transition-all group cursor-pointer ${
                  isSelected
                    ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm ring-2 ring-indigo-200'
                    : 'bg-white hover:bg-indigo-50/60 text-slate-800 border-slate-200 hover:border-indigo-300'
                }`}
                onClick={() => {
                  setActiveLetterId(letter.id);
                  setActiveFormType('isolated');
                  setIsSidebarOpen(false); // Slides sidebar to the right immediately!
                }}
              >
                <div className="flex items-center gap-3 min-w-0 flex-1">
                  {/* Large Arabic Character Avatar */}
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center font-arabic text-2xl font-bold shrink-0 transition-colors ${
                      isSelected
                        ? 'bg-white/20 text-white'
                        : 'bg-slate-100 group-hover:bg-indigo-100 text-indigo-900'
                    }`}
                  >
                    {letter.char}
                  </div>

                  {/* Name & Sound */}
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-bold truncate block">
                        {letter.name}
                      </span>
                      {letter.nameArabic && (
                        <span
                          className={`text-xs font-arabic ${
                            isSelected ? 'text-indigo-200' : 'text-slate-400'
                          }`}
                        >
                          ({letter.nameArabic})
                        </span>
                      )}
                    </div>
                    <span
                      className={`text-xs block truncate mt-0.5 ${
                        isSelected ? 'text-indigo-100' : 'text-slate-500'
                      }`}
                    >
                      {letter.hebrewSound}
                    </span>
                  </div>
                </div>

                {/* Direct In-Unit Controls for Teacher: Edit + Delete */}
                {isTeacherMode && (
                  <div
                    className="flex items-center gap-1 mr-1 shrink-0"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setDirectEditingLetter(letter);
                        setIsSidebarOpen(false);
                      }}
                      className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                        isSelected
                          ? 'text-white hover:bg-white/20'
                          : 'text-slate-400 hover:text-indigo-600 hover:bg-slate-100'
                      }`}
                      title="עריכת תוכן פריט זה"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleDeleteLetterFromUnit(letter.id)}
                      className={`p-1.5 rounded-lg transition-colors cursor-pointer ${
                        isSelected
                          ? 'text-rose-200 hover:text-white hover:bg-rose-700'
                          : 'text-slate-400 hover:text-rose-600 hover:bg-rose-50'
                      }`}
                      title="מחיקת פריט זה מהיחידה"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {/* Ordinal indicator */}
                <span
                  className={`text-xs font-mono px-2 py-0.5 rounded-md shrink-0 ${
                    isSelected ? 'bg-white/20 text-white' : 'text-slate-400'
                  }`}
                >
                  #{idx + 1}
                </span>
              </div>
            );
          })}
        </div>

        {/* Drawer Footer Actions */}
        <div className="p-4 border-t border-slate-200 bg-slate-50/70 space-y-2">
          {isTeacherMode && (
            <button
              type="button"
              onClick={() => {
                handleDirectAddLetter();
                setIsSidebarOpen(false);
              }}
              className="w-full flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold transition-colors cursor-pointer shadow-xs"
            >
              <Plus className="w-4 h-4" />
              <span>הוספת אות/תו חדש ליחידה זו</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setIsSidebarOpen(false)}
            className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-white hover:bg-slate-100 border border-slate-200 text-slate-700 text-xs font-medium transition-colors cursor-pointer"
          >
            <span>סגירת הסרגל ימינה וצפייה בתוכן</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </aside>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-6 mt-12 text-center text-xs text-slate-500 space-y-1">
        <p className="font-medium text-slate-700">
          ערבית בכיף - לומדים אותיות ומילים
        </p>
        <p className="text-slate-400">
          פורטל אינטראקטיבי לתרגול השפה הערבית · מותאם למחשבים, טאבלטים ומסכי מגע
        </p>
      </footer>

      {/* Direct In-Unit Unit Meta Editor Dialog */}
      {isEditingActiveUnitMeta && currentUnit && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 bg-slate-900/70 backdrop-blur-sm">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 space-y-4 shadow-2xl border border-slate-200">
            <div className="flex items-center justify-between pb-2 border-b border-slate-100">
              <h3 className="text-base font-bold text-slate-900">
                עריכת פרטי היחידה ו-Google Forms
              </h3>
              <button
                type="button"
                onClick={() => setIsEditingActiveUnitMeta(false)}
                className="p-1.5 text-slate-400 hover:text-slate-600 rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="font-semibold text-slate-700 block mb-1">כותרת היחידה</label>
                <input
                  type="text"
                  value={activeUnitMetaForm.title || ''}
                  onChange={(e) =>
                    setActiveUnitMetaForm({ ...activeUnitMetaForm, title: e.target.value })
                  }
                  className="w-full p-2.5 border border-slate-300 rounded-lg text-sm"
                  placeholder="למשל: יחידה 2: התנועות בערבית (الحركات)"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">תת כותרת</label>
                <input
                  type="text"
                  value={activeUnitMetaForm.subtitle || ''}
                  onChange={(e) =>
                    setActiveUnitMetaForm({ ...activeUnitMetaForm, subtitle: e.target.value })
                  }
                  className="w-full p-2.5 border border-slate-300 rounded-lg text-sm"
                  placeholder="למשל: פתחה, כסרה, דמה וסוכון"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">הסבר פדגוגי</label>
                <textarea
                  rows={3}
                  value={activeUnitMetaForm.description || ''}
                  onChange={(e) =>
                    setActiveUnitMetaForm({ ...activeUnitMetaForm, description: e.target.value })
                  }
                  className="w-full p-2.5 border border-slate-300 rounded-lg text-sm"
                  placeholder="הסבר כללי על היחידה והכללים הנלמדים בה..."
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="font-semibold text-slate-700">
                    קישור לטופס גוגל פורמס (Google Forms)
                  </label>
                  <a
                    href="https://drive.google.com/drive/search?q=type:form"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs text-emerald-700 hover:underline flex items-center gap-1 font-semibold"
                  >
                    <span>מעבר ל-Google Drive לבחירת טופס</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <input
                  type="text"
                  value={activeUnitMetaForm.googleFormUrl || ''}
                  onChange={(e) =>
                    setActiveUnitMetaForm({
                      ...activeUnitMetaForm,
                      googleFormUrl: e.target.value,
                    })
                  }
                  className="w-full p-2.5 border border-slate-300 rounded-lg text-sm font-mono"
                  placeholder="https://docs.google.com/forms/d/e/.../viewform"
                  dir="ltr"
                />
              </div>

              <div>
                <label className="font-semibold text-slate-700 block mb-1">
                  כותרת כרטיסיית המשימה
                </label>
                <input
                  type="text"
                  value={activeUnitMetaForm.googleFormTitle || ''}
                  onChange={(e) =>
                    setActiveUnitMetaForm({
                      ...activeUnitMetaForm,
                      googleFormTitle: e.target.value,
                    })
                  }
                  className="w-full p-2.5 border border-slate-300 rounded-lg text-sm"
                  placeholder="משימת סיכום וחזרה"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-slate-100">
              <button
                type="button"
                onClick={() => setIsEditingActiveUnitMeta(false)}
                className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-xl text-xs font-medium cursor-pointer"
              >
                ביטול
              </button>
              <button
                type="button"
                onClick={handleSaveActiveUnitMeta}
                className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-semibold shadow-xs cursor-pointer"
              >
                שמירת פרטים
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Teacher Management Modal */}
      <ShareModal
        isOpen={isShareModalOpen}
        onClose={() => setIsShareModalOpen(false)}
        currentUnitTitle={currentUnit?.title}
      />

      <TeacherModal
        isOpen={isTeacherModalOpen}
        onClose={() => setIsTeacherModalOpen(false)}
        units={units}
        onSaveUnits={handleSaveCurriculum}
        onResetToDefaults={handleResetToDefaults}
        activeUnitId={activeUnitId}
        onSelectUnit={(id) => {
          setActiveUnitId(id);
          setIsSidebarOpen(false);
        }}
        directEditLetter={directEditingLetter}
        onCloseDirectEditLetter={() => setDirectEditingLetter(null)}
      />

      {/* Teacher PIN Login Modal (Allows teacher to access editor without exposing buttons to students) */}
      {isTeacherLoginModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto"
          onClick={() => {
            setIsTeacherLoginModalOpen(false);
            setTeacherPinError('');
            setTeacherPinInput('');
          }}
        >
          <div
            className="bg-white rounded-2xl shadow-xl max-w-sm w-full p-5 space-y-4 border border-slate-200 text-right my-auto"
            dir="rtl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                <Lock className="w-4 h-4 text-indigo-600" />
                <span>כניסת מורה לעריכת תכנים</span>
              </h3>
              <button
                type="button"
                onClick={() => {
                  setIsTeacherLoginModalOpen(false);
                  setTeacherPinError('');
                  setTeacherPinInput('');
                }}
                className="text-slate-400 hover:text-slate-600 p-2 rounded-xl hover:bg-slate-100 active:scale-95 transition-all touch-manipulation cursor-pointer flex items-center justify-center"
                aria-label="סגור חלון"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleTeacherLogin} className="space-y-3">
              <p className="text-xs text-slate-600 leading-relaxed">
                מצב זה מיועד למורים בלבד ומאפשר עריכת אותיות, הסברים, קישורים וסדר פרקים:
              </p>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  קוד גישה למורה:
                </label>
                <input
                  type="password"
                  autoFocus
                  value={teacherPinInput}
                  onChange={(e) => setTeacherPinInput(e.target.value)}
                  placeholder="הזינו סיסמת מורה..."
                  className="w-full text-center tracking-widest text-base font-mono p-2.5 border border-slate-300 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              {teacherPinError && (
                <p className="text-xs text-rose-600 font-medium">{teacherPinError}</p>
              )}

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    setIsTeacherLoginModalOpen(false);
                    setTeacherPinError('');
                    setTeacherPinInput('');
                  }}
                  className="flex-1 py-2 text-xs font-medium text-slate-600 bg-slate-100 hover:bg-slate-200 rounded-xl cursor-pointer"
                >
                  ביטול
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-xl shadow-xs cursor-pointer"
                >
                  כניסה לעריכה
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Global Save Toast Notification */}
      {saveToast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-slate-900 text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-2xl shadow-2xl flex items-center gap-2 border border-slate-700">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{saveToast}</span>
        </div>
      )}

      {/* Footer with Discreet Teacher Entry */}
      <footer className="w-full border-t border-slate-200/80 bg-white/70 py-5 px-4 text-center mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© ערבית בכיף - לומדים אותיות ומילים | פורטל אינטראקטיבי לתרגול ולמידה</p>
          <div className="flex items-center gap-4">
            {!isTeacherMode ? (
              <button
                type="button"
                onClick={() => setIsTeacherLoginModalOpen(true)}
                className="text-xs text-slate-400 hover:text-indigo-600 transition-colors flex items-center gap-1 cursor-pointer"
                title="כניסת מורה לעריכת תכנים"
              >
                <Lock className="w-3.5 h-3.5" />
                <span>כניסת מורה</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => setIsTeacherMode(false)}
                className="text-xs text-amber-600 hover:text-amber-700 font-semibold flex items-center gap-1 cursor-pointer"
              >
                <GraduationCap className="w-3.5 h-3.5" />
                <span>חזרה למצב תלמיד (נעילה)</span>
              </button>
            )}
          </div>
        </div>
      </footer>
    </div>
  );
}
