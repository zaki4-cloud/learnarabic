import React, { useRef, useState, useEffect } from 'react';
import { Eraser, Trash2, CheckCircle, Sparkles } from 'lucide-react';

interface DrawingPadProps {
  letterChar: string;
  letterName: string;
  onPracticeComplete?: () => void;
  hasPracticed?: boolean;
}

export const DrawingPad: React.FC<DrawingPadProps> = ({
  letterChar,
  letterName,
  onPracticeComplete,
  hasPracticed,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [strokeColor, setStrokeColor] = useState<string>('#5B4FCF');
  const [strokeWidth, setStrokeWidth] = useState<number>(6);
  const [showGhostGuide, setShowGhostGuide] = useState<boolean>(true);
  const [strokeCount, setStrokeCount] = useState<number>(0);
  const [celebrate, setCelebrate] = useState<boolean>(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Handle high DPI displays
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;
    ctx.scale(dpr, dpr);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    clearCanvas();
  }, [letterChar]);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setStrokeCount(0);
    setCelebrate(false);
  };

  const getCoordinates = (
    e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>
  ) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();

    if ('touches' in e && e.touches.length > 0) {
      return {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top,
      };
    } else if ('clientX' in e) {
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    }
    return { x: 0, y: 0 };
  };

  const startDrawing = (
    e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>
  ) => {
    e.preventDefault();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { x, y } = getCoordinates(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = strokeWidth;
    setIsDrawing(true);
  };

  const draw = (
    e: React.MouseEvent<HTMLCanvasElement> | React.TouchEvent<HTMLCanvasElement>
  ) => {
    if (!isDrawing) return;
    e.preventDefault();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { x, y } = getCoordinates(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    if (isDrawing) {
      setIsDrawing(false);
      setStrokeCount((prev) => {
        const next = prev + 1;
        if (next >= 1 && !celebrate) {
          setCelebrate(true);
          if (onPracticeComplete) {
            onPracticeComplete();
          }
        }
        return next;
      });
    }
  };

  return (
    <div className="flex flex-col items-center bg-white border border-slate-200 rounded-2xl p-4 shadow-xs">
      {/* Top Controls */}
      <div className="w-full flex items-center justify-between gap-2 pb-3 mb-2 border-b border-slate-100 text-xs text-slate-600">
        <div className="flex items-center gap-1.5 font-medium text-slate-700">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span>תרגול כתיבה עצמי</span>
        </div>

        <div className="flex items-center gap-2">
          {/* Guide ghost toggle */}
          <button
            type="button"
            onClick={() => setShowGhostGuide(!showGhostGuide)}
            className={`px-2 py-1 rounded-md transition-colors ${
              showGhostGuide
                ? 'bg-slate-100 text-slate-800 font-medium'
                : 'text-slate-400 hover:text-slate-600'
            }`}
            title="הצג קווי מתאר של האות"
          >
            <span>{showGhostGuide ? 'הסתר אות מנחה' : 'הצג אות מנחה'}</span>
          </button>

          {/* Color pickers */}
          <div className="flex items-center gap-1 bg-slate-100 p-0.5 rounded-lg">
            {[
              { color: '#5B4FCF', label: 'סגול' },
              { color: '#0284C7', label: 'כחול' },
              { color: '#10B981', label: 'ירוק' },
            ].map((c) => (
              <button
                key={c.color}
                type="button"
                onClick={() => setStrokeColor(c.color)}
                style={{ backgroundColor: c.color }}
                className={`w-5 h-5 rounded-full transition-transform ${
                  strokeColor === c.color ? 'ring-2 ring-offset-1 ring-slate-400 scale-110' : 'opacity-70 hover:opacity-100'
                }`}
                title={c.label}
              />
            ))}
          </div>

          {/* Clear button */}
          <button
            type="button"
            onClick={clearCanvas}
            className="flex items-center gap-1 px-2.5 py-1 text-slate-600 hover:text-rose-600 hover:bg-rose-50 rounded-md transition-colors"
            title="נקה לוח"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">נקה</span>
          </button>
        </div>
      </div>

      {/* Interactive Canvas Area */}
      <div className="relative w-full max-w-[260px] aspect-square flex items-center justify-center bg-slate-50 rounded-xl border border-slate-200 overflow-hidden cursor-crosshair select-none">

        {/* Ghost Letter Guide */}
        {showGhostGuide && (
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-15 select-none font-arabic text-8xl text-indigo-950 font-bold pb-4">
            {letterChar.replace(/ـ/g, '') || letterChar}
          </div>
        )}

        {/* Canvas for student drawing */}
        <canvas
          ref={canvasRef}
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
          className="relative z-10 w-full h-full drawing-touch-none"
        />

        {strokeCount === 0 && (
          <div className="absolute bottom-3 text-xs text-slate-400 pointer-events-none flex items-center gap-1">
            <span>כתבו כאן עם העכבר או האצבע</span>
          </div>
        )}
      </div>

      {/* Completion message */}
      <div className="mt-3 flex items-center justify-between w-full text-xs">
        <span className="text-slate-500">
          תרגלו את כתיבת {letterName} מספר פעמים להטמעה
        </span>
        {celebrate && (
          <span className="text-emerald-700 font-medium flex items-center gap-1 bg-emerald-50 px-2 py-0.5 rounded-md">
            <CheckCircle className="w-3.5 h-3.5" />
            מעולה!
          </span>
        )}
      </div>
    </div>
  );
};
