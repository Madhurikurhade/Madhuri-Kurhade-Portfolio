import { useEffect } from 'react';
import { X } from 'lucide-react';

interface LightboxModalProps {
  src: string | null;
  alt: string;
  onClose: () => void;
}

export function LightboxModal({ src, alt, onClose }: LightboxModalProps) {
  useEffect(() => {
    if (!src) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [src, onClose]);

  if (!src) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 p-4 sm:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={alt}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close image preview"
        className="fixed top-4 right-4 z-[101] flex h-10 w-10 items-center justify-center rounded-full bg-white text-black shadow-md hover:bg-[#ffecdd] transition-colors cursor-pointer"
      >
        <X className="h-5 w-5" />
      </button>
      <div
        className="max-h-[90vh] max-w-[95vw] overflow-auto rounded bg-white p-2 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <img
          src={src}
          alt={alt}
          className="block max-h-[85vh] w-auto max-w-full object-contain"
        />
        {alt && (
          <p className="mt-2 px-1 text-center text-xs font-medium text-[#191100]/75">
            {alt}
          </p>
        )}
      </div>
    </div>
  );
}
