import Image from "next/image";
import { ImageIcon, CheckCircle2 } from "lucide-react";

interface ScreenshotFrameProps {
  title: string;
  windowLabel: string;
  caption: string;
  imageSrc?: string;
  imageAlt: string;
  highlights: string[];
}

export function ScreenshotFrame({
  title,
  windowLabel,
  caption,
  imageSrc,
  imageAlt,
  highlights,
}: ScreenshotFrameProps) {
  return (
    <figure className="rounded-2xl border border-border bg-card overflow-hidden shadow-sm">
      {/* Barra superior estilo ventana */}
      <div className="px-4 py-3 border-b border-border bg-secondary/60 flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-2.5 h-2.5 rounded-full bg-border" />
          <span className="w-2.5 h-2.5 rounded-full bg-border" />
          <span className="w-2.5 h-2.5 rounded-full bg-border" />
        </div>
        <span className="text-xs font-medium text-muted-foreground truncate">
          {windowLabel}
        </span>
        <span className="w-10" aria-hidden="true" />
      </div>

      {/* Área de captura optimizada o vista previa limpia */}
      {imageSrc ? (
        <div className="relative aspect-video w-full bg-secondary">
          <Image
            src={imageSrc}
            alt={imageAlt}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1024px"
            className="object-cover"
          />
        </div>
      ) : (
        <div className="p-6 sm:p-10 bg-secondary/30 grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-5 flex flex-col items-center justify-center text-center p-6 rounded-xl border border-dashed border-border bg-background/70 min-h-[190px]">
            <div className="w-11 h-11 rounded-xl bg-accent text-brand-text flex items-center justify-center mb-3">
              <ImageIcon className="w-5 h-5" />
            </div>
            <p className="text-sm font-semibold text-foreground">{title}</p>
            <p className="text-xs text-muted-foreground mt-1">
              Capturas de la nueva versión próximamente disponibles.
            </p>
          </div>

          <div className="md:col-span-7 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-brand-text">
              Qué incluye esta vista
            </p>
            <ul className="space-y-2.5">
              {highlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-foreground"
                >
                  <CheckCircle2 className="w-4 h-4 text-brand-text shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <figcaption className="px-4 py-3 border-t border-border bg-card text-xs text-muted-foreground">
        {caption}
      </figcaption>
    </figure>
  );
}