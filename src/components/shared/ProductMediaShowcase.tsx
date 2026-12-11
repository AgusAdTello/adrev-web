"use client";

import { useId, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, Pause, Play, X } from "lucide-react";
import type { ShowcaseMediaItem } from "@/config/showcaseMedia";

interface ProductMediaShowcaseProps {
  items: ShowcaseMediaItem[];
  emptyNotice?: string;
}

export function ProductMediaShowcase({
  items,
  emptyNotice,
}: ProductMediaShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const lightboxTitleId = useId();

  const safeIndex = activeIndex < items.length ? activeIndex : 0;
  const current = items[safeIndex];
  const mediaItemsCount = items.filter((item) => Boolean(item.src)).length;

  const openLightbox = () => {
    if (!current?.src) return;
    dialogRef.current?.showModal();
  };

  const closeLightbox = () => {
    dialogRef.current?.close();
  };

  const handleDialogClick = (e: React.MouseEvent<HTMLDialogElement>) => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;
    if (e.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    const inside =
      rect.top <= e.clientY &&
      e.clientY <= rect.top + rect.height &&
      rect.left <= e.clientX &&
      e.clientX <= rect.left + rect.width;
    if (!inside) {
      dialog.close();
    }
  };

  const toggleVideoPlayback = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      void video.play();
    } else {
      video.pause();
    }
  };

  const goPrev = () => {
    setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  };

  const goNext = () => {
    setActiveIndex((prev) => (prev + 1) % items.length);
  };

  if (!current) return null;

  return (
    <div className="bg-card border border-border overflow-hidden">
      {/* Navegación por funciones */}
      {items.length > 1 ? (
        <div className="border-b border-border bg-background/60 overflow-x-auto">
          <div
            role="tablist"
            aria-label="Vistas del sistema"
            className="flex items-stretch divide-x divide-border min-w-max"
          >
            {items.map((item, idx) => {
              const isSelected = idx === safeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveIndex(idx);
                    setIsPaused(false);
                  }}
                  className={`min-h-11 px-4 py-2.5 text-xs font-medium transition-colors cursor-pointer relative ${
                    isSelected
                      ? "bg-card text-foreground font-semibold"
                      : "text-muted-foreground hover:text-foreground hover:bg-card/60"
                  }`}
                >
                  <span className="font-mono text-[10px] text-muted-foreground mr-1.5 tabular-nums">
                    0{idx + 1}
                  </span>
                  {item.label}
                  {isSelected ? (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-0 bottom-0 h-0.5 bg-brand-accent"
                    />
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      {/* Cabecera contextual de la vista */}
      <div className="px-4 py-4 sm:px-6 border-b border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-0.5 max-w-2xl">
          <h3 className="text-sm sm:text-base font-semibold text-foreground">
            {current.title}
          </h3>
          <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
            {current.description}
          </p>
        </div>

        {current.src ? (
          <div className="flex items-center gap-2 shrink-0 self-start sm:self-center">
            {current.type === "video" ? (
              <button
                type="button"
                onClick={toggleVideoPlayback}
                className="min-h-9 inline-flex items-center gap-1.5 border border-border bg-background px-3 text-xs font-medium text-foreground hover:bg-surface-elevated transition-colors cursor-pointer"
              >
                {isPaused ? (
                  <>
                    <Play className="w-3.5 h-3.5" strokeWidth={1.6} />
                    <span>Reproducir</span>
                  </>
                ) : (
                  <>
                    <Pause className="w-3.5 h-3.5" strokeWidth={1.6} />
                    <span>Pausar</span>
                  </>
                )}
              </button>
            ) : null}

            <button
              type="button"
              onClick={openLightbox}
              className="min-h-9 inline-flex items-center gap-1.5 border border-border bg-background px-3 text-xs font-medium text-foreground hover:bg-surface-elevated transition-colors cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5" strokeWidth={1.6} />
              <span>Ampliar captura</span>
            </button>
          </div>
        ) : null}
      </div>

      {/* Área principal de imagen, video o ficha técnica */}
      {current.src ? (
        <div className="bg-background">
          {current.type === "video" ? (
            <video
              ref={videoRef}
              key={current.src}
              src={current.src}
              poster={current.poster}
              autoPlay
              muted
              loop
              playsInline
              onPlay={() => setIsPaused(false)}
              onPause={() => setIsPaused(true)}
              className="w-full aspect-[16/10] object-cover bg-background"
            />
          ) : (
            <button
              type="button"
              onClick={openLightbox}
              aria-label={`Ampliar captura: ${current.title}`}
              className="block w-full text-left cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-accent"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={current.src}
                alt={current.alt}
                className="w-full aspect-[16/10] object-cover object-top bg-background"
              />
            </button>
          )}
        </div>
      ) : (
        <div className="p-6 sm:p-8 bg-background/50 space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-border">
            <span className="font-mono text-xs text-brand-text">
              Vista · {current.label}
            </span>
            <span className="text-xs text-muted-foreground">
              {emptyNotice ||
                "Solicitá una demostración en vivo o capturas actualizadas por WhatsApp."}
            </span>
          </div>

          {current.specs && current.specs.length > 0 ? (
            <ul className="divide-y divide-border">
              {current.specs.map((spec, idx) => (
                <li
                  key={spec}
                  className="py-3 first:pt-0 last:pb-0 flex items-baseline gap-4 text-sm text-foreground"
                >
                  <span className="font-mono text-xs text-muted-foreground tabular-nums">
                    0{idx + 1}
                  </span>
                  <span>{spec}</span>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      )}

      {/* Tira de miniaturas cuando hay múltiples capturas */}
      {mediaItemsCount > 1 ? (
        <div className="border-t border-border bg-card">
          <div className="grid grid-cols-3 sm:grid-cols-6 divide-x divide-y sm:divide-y-0 divide-border">
            {items.map((item, idx) => {
              if (!item.src) return null;
              const isSelected = idx === safeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveIndex(idx)}
                  aria-label={`Ver ${item.label}`}
                  aria-pressed={isSelected}
                  className={`group p-2 text-left transition-colors cursor-pointer ${
                    isSelected
                      ? "bg-surface-elevated"
                      : "bg-card opacity-75 hover:opacity-100"
                  }`}
                >
                  <div
                    className={`border overflow-hidden ${
                      isSelected ? "border-brand-accent" : "border-border"
                    }`}
                  >
                    {item.type === "image" ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={item.src}
                        alt=""
                        className="w-full aspect-[16/10] object-cover object-top bg-background"
                      />
                    ) : (
                      <div className="w-full aspect-[16/10] bg-background flex items-center justify-center font-mono text-[11px] text-muted-foreground">
                        Video
                      </div>
                    )}
                  </div>
                  <span className="block pt-1.5 text-[11px] font-medium text-foreground truncate">
                    {item.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      {/* Lightbox en pantalla completa */}
      <dialog
        ref={dialogRef}
        {...({ closedby: "any" } as Record<string, string>)}
        onClick={handleDialogClick}
        aria-labelledby={lightboxTitleId}
        className="lightbox-dialog w-[min(95vw,1260px)] max-h-[92vh] m-auto border border-border bg-card text-foreground p-0 overflow-hidden"
      >
        <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-3 sm:px-5 bg-card">
          <div className="min-w-0">
            <p
              id={lightboxTitleId}
              className="text-sm font-semibold text-foreground truncate"
            >
              {current.title}
            </p>
            <p className="font-mono text-xs text-muted-foreground tabular-nums">
              {safeIndex + 1} / {items.length} · {current.label}
            </p>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            {items.length > 1 ? (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  aria-label="Vista anterior"
                  className="h-9 w-9 border border-border bg-background hover:bg-surface-elevated flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" strokeWidth={1.6} />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  aria-label="Siguiente vista"
                  className="h-9 w-9 border border-border bg-background hover:bg-surface-elevated flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" strokeWidth={1.6} />
                </button>
              </>
            ) : null}

            <button
              type="button"
              onClick={closeLightbox}
              aria-label="Cerrar vista ampliada"
              className="h-9 px-3 border border-border bg-background hover:bg-surface-elevated inline-flex items-center gap-1.5 text-xs font-medium cursor-pointer"
            >
              <X className="w-4 h-4" strokeWidth={1.6} />
              <span className="hidden sm:inline">Cerrar</span>
            </button>
          </div>
        </div>

        <div className="bg-background p-3 sm:p-5 flex items-center justify-center">
          {current.src && current.type === "video" ? (
            <video
              src={current.src}
              poster={current.poster}
              controls
              autoPlay
              muted
              loop
              playsInline
              className="max-h-[78vh] w-auto max-w-full"
            />
          ) : current.src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={current.src}
              alt={current.alt}
              className="max-h-[78vh] w-auto max-w-full object-contain"
            />
          ) : null}
        </div>
      </dialog>
    </div>
  );
}
