'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { X, ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';
import { ActivityCardItem } from '@/data/recentActivityData';

interface ActivityGalleryModalProps {
  card: ActivityCardItem;
  initialIndex?: number;
  isOpen: boolean;
  onClose: () => void;
}

export const ActivityGalleryModal: React.FC<ActivityGalleryModalProps> = ({
  card,
  initialIndex = 0,
  isOpen,
  onClose,
}) => {
  const images = card.galleryImages ?? [];
  const safeInitial = images.length > 0 ? Math.min(initialIndex, images.length - 1) : 0;
  const [activeIndex, setActiveIndex] = useState(safeInitial);
  const [failedUrls, setFailedUrls] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft' && images.length > 1) {
        setActiveIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
      } else if (event.key === 'ArrowRight' && images.length > 1) {
        setActiveIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, images.length, onClose]);

  if (!isOpen) return null;

  const declaredCount = card.photoCount ?? images.length;
  const currentImage = images[activeIndex];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 sm:p-6 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`gallery-title-${card.id}`}
      onClick={onClose}
    >
      <div
        className="w-full max-w-[780px] rounded-[20px] bg-white border border-[#e6e8ec] shadow-[0_24px_48px_-12px_rgba(16,24,40,0.28)] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-start justify-between gap-4 px-5 py-4 border-b border-[#eef0f3]">
          <div className="min-w-0">
            <h2
              id={`gallery-title-${card.id}`}
              className="font-heading text-[17px] font-bold text-[#111827] truncate"
            >
              {card.bizName} — Photo Collection
            </h2>
            <p className="font-body text-[12.5px] text-[#6b7280] mt-0.5">
              Uploaded by {card.userName} • {card.time}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo gallery"
            className="w-8 h-8 rounded-full border border-[#e6e8ec] bg-[#fafbfc] hover:bg-[#f2f4f7] text-[#4b5563] hover:text-[#111827] inline-flex items-center justify-center cursor-pointer transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-deep"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Main Viewer */}
        <div className="p-5 bg-[#f8f9fb]">
          {currentImage && !failedUrls[currentImage.url] ? (
            <div className="relative w-full h-[300px] sm:h-[400px] rounded-[14px] overflow-hidden bg-[#eef1f5] border border-[#e6e8ec]">
              <Image
                src={currentImage.url}
                alt={currentImage.alt}
                fill
                sizes="(max-width: 768px) 92vw, 720px"
                className="object-cover"
                onError={() =>
                  setFailedUrls((prev) => ({
                    ...prev,
                    [currentImage.url]: true,
                  }))
                }
              />

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) =>
                        prev === 0 ? images.length - 1 : prev - 1
                      )
                    }
                    aria-label="Previous photo"
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#1f2937] shadow-md inline-flex items-center justify-center cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-deep"
                  >
                    <ChevronLeft className="w-5 h-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) =>
                        prev === images.length - 1 ? 0 : prev + 1
                      )
                    }
                    aria-label="Next photo"
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-[#1f2937] shadow-md inline-flex items-center justify-center cursor-pointer transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-deep"
                  >
                    <ChevronRight className="w-5 h-5" aria-hidden="true" />
                  </button>
                </>
              )}

              <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-black/65 text-white text-[12px] font-medium tabular-nums">
                {activeIndex + 1} / {images.length}
              </div>
            </div>
          ) : (
            <div className="w-full h-[260px] rounded-[14px] bg-[#eef1f5] border border-dashed border-[#cfd5df] flex flex-col items-center justify-center gap-2 text-center px-6">
              <ImageIcon
                className="w-10 h-10 text-[#9aa3b2]"
                strokeWidth={1.5}
                aria-hidden="true"
              />
              <p className="font-heading text-[14px] font-semibold text-[#374151]">
                Development Photo Placeholder
              </p>
              <p className="font-body text-[12.5px] text-[#6b7280] max-w-[380px]">
                No uploaded photo assets are attached to this development record yet.
              </p>
            </div>
          )}

          {/* Thumbnails & Honest Placeholder Notice */}
          <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            {images.length > 1 ? (
              <div className="flex items-center gap-2 overflow-x-auto">
                {images.map((img, idx) => (
                  <button
                    key={img.url}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View photo ${idx + 1}: ${img.alt}`}
                    className={`relative w-14 h-14 rounded-[10px] overflow-hidden border-2 shrink-0 cursor-pointer transition-all ${
                      idx === activeIndex
                        ? 'border-forest-deep opacity-100'
                        : 'border-transparent opacity-65 hover:opacity-100'
                    }`}
                  >
                    <Image
                      src={img.url}
                      alt={img.alt}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </button>
                ))}
              </div>
            ) : (
              <div />
            )}

            <p className="font-body text-[12px] text-[#6b7280]">
              {images.length > 0
                ? `Showing ${images.length} available development preview ${
                    images.length === 1 ? 'photo' : 'photos'
                  }${declaredCount > images.length ? ` of ${declaredCount} listed` : ''}.`
                : `${declaredCount} photos referenced in development placeholder data.`}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
