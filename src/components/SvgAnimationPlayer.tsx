import React, { useState, useEffect, useRef } from 'react';
import { RotateCcw, Gauge, Eye, EyeOff, Play } from 'lucide-react';

interface SvgAnimationPlayerProps {
  svgContent: string;
  letterName: string;
  formLabel: string;
  isNonConnecting?: boolean;
}

export const SvgAnimationPlayer: React.FC<SvgAnimationPlayerProps> = ({
  svgContent,
  letterName,
  formLabel,
  isNonConnecting,
}) => {
  const [playCount, setPlayCount] = useState<number>(0);
  const [playbackSpeed, setPlaybackSpeed] = useState<'normal' | 'slow'>('normal');
  const [showBaselineGuide, setShowBaselineGuide] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const containerRef = useRef<HTMLDivElement>(null);

  // Trigger re-render of animation when svgContent or formLabel changes
  useEffect(() => {
    setPlayCount((prev) => prev + 1);
    setIsPlaying(true);
  }, [svgContent, formLabel]);

  const handleReplay = () => {
    setPlayCount((prev) => prev + 1);
    setIsPlaying(true);
  };

  const isNoContent = !svgContent || svgContent.trim() === '' || svgContent.trim() === '—';

  // Clean XML headers and sanitize
  let processedSvg = isNoContent
    ? ''
    : svgContent
        .replace(/<\?xml[\s\S]*?\?>/i, '')
        .replace(/<!DOCTYPE[\s\S]*?>/i, '')
        .trim();

  const isSlow = playbackSpeed === 'slow';
  const speedFactor = isSlow ? 1.8 : 1.0;

  if (isSlow) {
    // Scale both dur and begin values in <animate>
    processedSvg = processedSvg.replace(/dur="([0-9.]+)s"/g, (_match, p1) => {
      const num = parseFloat(p1);
      return `dur="${(num * speedFactor).toFixed(2)}s"`;
    });
    processedSvg = processedSvg.replace(/begin="([0-9.]+)s"/g, (_match, p1) => {
      const num = parseFloat(p1);
      return `begin="${(num * speedFactor).toFixed(2)}s"`;
    });
  }

  // Ensure responsive SVG scaling and viewBox fallback
  processedSvg = processedSvg.replace(/<svg\b([^>]*)>/i, (_match, attrs) => {
    let updated = attrs;
    if (!attrs.includes('preserveAspectRatio')) {
      updated += ' preserveAspectRatio="xMidYMid meet"';
    }
    if (!attrs.includes('viewBox')) {
      const wMatch = attrs.match(/width="([0-9.]+)(px)?"/i);
      const hMatch = attrs.match(/height="([0-9.]+)(px)?"/i);
      if (wMatch && hMatch) {
        updated += ` viewBox="0 0 ${wMatch[1]} ${hMatch[1]}"`;
      }
    }
    return `<svg ${updated}>`;
  });

  // Active SMIL animation trigger for dynamically injected SVGs in React DOM
  useEffect(() => {
    if (!containerRef.current) return;

    let timeoutIds: NodeJS.Timeout[] = [];

    const startTimer = setTimeout(() => {
      if (!containerRef.current) return;
      const svgEl = containerRef.current.querySelector('svg');
      if (svgEl) {
        // Method 1: Reset SVG document clock
        try {
          if (typeof (svgEl as any).setCurrentTime === 'function') {
            (svgEl as any).setCurrentTime(0);
          }
        } catch {
          // ignore
        }

        // Method 2: Restart SMIL animation tags
        const animElements = svgEl.querySelectorAll('animate, animateTransform, animateMotion, set');
        let maxMs = 1500 * speedFactor;

        animElements.forEach((anim) => {
          try {
            const beginAttr = anim.getAttribute('begin') || '';
            const durAttr = anim.getAttribute('dur') || '';
            const beginSecMatch = beginAttr.match(/^([0-9.]+)(s)?$/);
            const beginSec = beginSecMatch ? parseFloat(beginSecMatch[1]) : 0;
            const durSecMatch = durAttr.match(/^([0-9.]+)(s)?$/);
            const durSec = durSecMatch ? parseFloat(durSecMatch[1]) : 1.2;
            const totalMs = (beginSec + durSec) * 1000;
            if (totalMs > maxMs) maxMs = totalMs;

            if (beginSec <= 0 && (!beginAttr || beginAttr === '0s' || beginAttr === '0')) {
              if (typeof (anim as any).beginElement === 'function') {
                (anim as any).beginElement();
              }
            } else if (beginSec > 0) {
              const tId = setTimeout(() => {
                try {
                  if (typeof (anim as any).beginElement === 'function') {
                    (anim as any).beginElement();
                  }
                } catch {
                  // ignore
                }
              }, beginSec * 1000);
              timeoutIds.push(tId);
            }
          } catch {
            // ignore
          }
        });

        // Track animation playing state
        const finishTimer = setTimeout(() => {
          setIsPlaying(false);
        }, maxMs);
        timeoutIds.push(finishTimer);
      }
    }, 30);

    timeoutIds.push(startTimer);

    return () => {
      timeoutIds.forEach((id) => clearTimeout(id));
    };
  }, [playCount, processedSvg, speedFactor]);

  // If the form has no connection or no SVG (e.g. "—" or empty)
  if (isNoContent) {
    return null;
  }

  return (
    <div className="flex flex-col items-center bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
      {/* Top Controls Bar */}
      <div className="w-full flex items-center justify-between gap-2 pb-3 mb-2 border-b border-slate-100 text-xs text-slate-600">
        <div className="flex items-center gap-1.5 font-medium text-slate-700">
          <span>הדמיית כתיבה</span>
          <span className="text-slate-400">·</span>
          <span className="text-indigo-600 font-semibold">{formLabel}</span>
          {isPlaying && (
            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-full text-[10px] bg-indigo-50 text-indigo-700 font-medium animate-pulse">
              <span className="w-1.5 h-1.5 rounded-full bg-indigo-600" />
              כותב...
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          {/* Baseline Toggle */}
          <button
            type="button"
            onClick={() => setShowBaselineGuide(!showBaselineGuide)}
            className={`flex items-center gap-1 px-2 py-1 rounded-md transition-colors ${
              showBaselineGuide
                ? 'bg-slate-100 text-slate-800 font-medium'
                : 'text-slate-400 hover:text-slate-600'
            }`}
            title="הצג/הסתר קו בסיס לכתיבה"
          >
            {showBaselineGuide ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
            <span className="hidden sm:inline">קו שורה</span>
          </button>

          {/* Speed Toggle */}
          <button
            type="button"
            onClick={() => {
              setPlaybackSpeed((prev) => (prev === 'normal' ? 'slow' : 'normal'));
              setPlayCount((prev) => prev + 1);
            }}
            className={`flex items-center gap-1 px-2.5 py-1 rounded-md transition-colors ${
              playbackSpeed === 'slow'
                ? 'bg-amber-100 text-amber-900 font-medium'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
            title="מהירות האנימציה"
          >
            <Gauge className="w-3.5 h-3.5" />
            <span>{playbackSpeed === 'slow' ? 'איטי (0.6x)' : 'רגיל (1x)'}</span>
          </button>

          {/* Replay Button */}
          <button
            type="button"
            onClick={handleReplay}
            className="flex items-center gap-1 px-3 py-1 bg-indigo-600 hover:bg-indigo-700 text-white font-medium rounded-md shadow-xs transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>שוב</span>
          </button>
        </div>
      </div>

      {/* SVG Canvas Stage */}
      <div
        ref={containerRef}
        key={playCount}
        className="relative w-full max-w-[260px] aspect-square flex items-center justify-center p-3 bg-amber-50/30 rounded-xl border border-slate-100 overflow-hidden"
      >
        {/* Optional faint notebook ruled lines when user requests them */}
        {showBaselineGuide && (
          <div className="absolute inset-0 pointer-events-none opacity-30">
            <div className="absolute top-[30%] w-full border-b border-dashed border-slate-300" />
            <div className="absolute top-[70%] w-full border-b border-dashed border-slate-300" />
          </div>
        )}

        {/* The Animated SVG or external SVG image */}
        {svgContent.trim().startsWith('http://') ||
        svgContent.trim().startsWith('https://') ||
        svgContent.trim().startsWith('/') ||
        svgContent.trim().startsWith('data:image/') ? (
          <img
            src={svgContent.trim()}
            alt={`${letterName} - ${formLabel}`}
            className="w-full h-full max-w-[220px] max-h-[220px] object-contain"
          />
        ) : (
          <div
            className="w-full h-full flex items-center justify-center [&>svg]:w-full [&>svg]:h-full [&>svg]:max-w-[220px] [&>svg]:max-h-[220px]"
            dangerouslySetInnerHTML={{ __html: processedSvg }}
          />
        )}
      </div>

      {/* Guidance note */}
      <div className="mt-3 text-center">
        <span className="text-xs text-slate-500">
          שימו לב לכיוון משיכת הקולמוס – כותבים מימין לשמאל ומלמעלה למטה
        </span>
      </div>
    </div>
  );
};
