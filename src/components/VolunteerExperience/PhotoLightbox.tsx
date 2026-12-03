import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { FaChevronLeft, FaChevronRight, FaMinus, FaPlus, FaTimes } from "react-icons/fa";

const MIN_SCALE = 1;
const MAX_SCALE = 4;
const CLICK_SCALE = 2.5;

const buttonClass =
  "w-11 h-11 rounded-full flex items-center justify-center text-white bg-white/15 hover:bg-white/30 transition-colors disabled:opacity-30 disabled:cursor-default";

/** Image that zooms with buttons, wheel, click or pinch, and pans by dragging. */
const ZoomableImage = ({ src, alt }: { src: string; alt: string }) => {
  const imgRef = useRef<HTMLImageElement>(null);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const moved = useRef(false);
  const [view, setView] = useState({ scale: MIN_SCALE, x: 0, y: 0 });

  /** Clamps the scale, and the pan so the image can't be dragged out of sight. */
  const update = (scale: number, x: number, y: number) => {
    const s = Math.min(MAX_SCALE, Math.max(MIN_SCALE, scale));
    const maxX = ((imgRef.current?.offsetWidth ?? 0) * (s - 1)) / 2;
    const maxY = ((imgRef.current?.offsetHeight ?? 0) * (s - 1)) / 2;
    setView({
      scale: s,
      x: Math.min(maxX, Math.max(-maxX, x)),
      y: Math.min(maxY, Math.max(-maxY, y)),
    });
  };

  const zoomBy = (factor: number) => update(view.scale * factor, view.x * factor, view.y * factor);

  const handlePointerDown = (e: React.PointerEvent) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    if (pointers.current.size === 0) moved.current = false;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    const previous = pointers.current.get(e.pointerId);
    if (!previous) return;
    const next = { x: e.clientX, y: e.clientY };
    const dx = next.x - previous.x;
    const dy = next.y - previous.y;
    if (Math.abs(dx) + Math.abs(dy) > 2) moved.current = true;

    const other = [...pointers.current].find(([id]) => id !== e.pointerId)?.[1];
    pointers.current.set(e.pointerId, next);

    if (other) {
      const before = Math.hypot(previous.x - other.x, previous.y - other.y);
      const after = Math.hypot(next.x - other.x, next.y - other.y);
      moved.current = true;
      if (before > 0) zoomBy(after / before);
    } else if (view.scale > MIN_SCALE) {
      update(view.scale, view.x + dx, view.y + dy);
    }
  };

  const handlePointerEnd = (e: React.PointerEvent) => {
    pointers.current.delete(e.pointerId);
  };

  const handleClick = () => {
    if (moved.current) return;
    update(view.scale > MIN_SCALE ? MIN_SCALE : CLICK_SCALE, 0, 0);
  };

  return (
    <>
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        draggable={false}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
        onClick={handleClick}
        onWheel={(e) => zoomBy(e.deltaY < 0 ? 1.2 : 1 / 1.2)}
        className="max-w-[92vw] max-h-[80vh] object-contain select-none touch-none"
        style={{
          transform: `translate(${view.x}px, ${view.y}px) scale(${view.scale})`,
          cursor: view.scale > MIN_SCALE ? "grab" : "zoom-in",
        }}
      />

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-3 px-3 py-2 rounded-full bg-black/60">
        <button
          type="button"
          className={buttonClass}
          onClick={() => zoomBy(1 / 1.5)}
          disabled={view.scale <= MIN_SCALE}
          aria-label="Zoom out"
        >
          <FaMinus />
        </button>
        <span className="w-14 text-center text-sm text-white tabular-nums">
          {Math.round(view.scale * 100)}%
        </span>
        <button
          type="button"
          className={buttonClass}
          onClick={() => zoomBy(1.5)}
          disabled={view.scale >= MAX_SCALE}
          aria-label="Zoom in"
        >
          <FaPlus />
        </button>
      </div>
    </>
  );
};

interface PhotoLightboxProps {
  src: string;
  alt: string;
  isVideo: boolean;
  position: number;
  total: number;
  onPaginate: (direction: number) => void;
  onClose: () => void;
}

/** Full-screen viewer, rendered into <body> so the card's 3D transform can't clip it. */
const PhotoLightbox = ({ src, alt, isVideo, position, total, onPaginate, onClose }: PhotoLightboxProps) => {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = "";
      opener?.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPaginate(-1);
      if (e.key === "ArrowRight") onPaginate(1);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose, onPaginate]);

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={alt}
      className="fixed inset-0 z-[9999] flex items-center justify-center overflow-hidden bg-black/95"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {isVideo ? (
        <video key={src} src={src} controls autoPlay muted playsInline className="max-w-[92vw] max-h-[80vh]" />
      ) : (
        <ZoomableImage key={src} src={src} alt={alt} />
      )}

      <button
        ref={closeRef}
        type="button"
        className={`${buttonClass} absolute top-4 right-4`}
        onClick={onClose}
        aria-label="Close viewer"
      >
        <FaTimes />
      </button>

      {total > 1 && (
        <>
          <span className="absolute top-4 left-1/2 -translate-x-1/2 px-3 py-1.5 rounded-full bg-black/60 text-sm text-white">
            {position} / {total}
          </span>
          <button
            type="button"
            className={`${buttonClass} absolute left-3 top-1/2 -translate-y-1/2`}
            onClick={() => onPaginate(-1)}
            aria-label="Previous photo"
          >
            <FaChevronLeft />
          </button>
          <button
            type="button"
            className={`${buttonClass} absolute right-3 top-1/2 -translate-y-1/2`}
            onClick={() => onPaginate(1)}
            aria-label="Next photo"
          >
            <FaChevronRight />
          </button>
        </>
      )}
    </div>,
    document.body,
  );
};

export default PhotoLightbox;
