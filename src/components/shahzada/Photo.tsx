"use client";

import { useEffect, useRef, useState } from "react";

type PhotoProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  imgClassName?: string;
  priority?: boolean;
  srcSet?: string;
  sizes?: string;
};

type PhotoState = "loading" | "loaded" | "error";

export function Photo({
  src,
  alt,
  width,
  height,
  className = "",
  imgClassName = "",
  priority = false,
  srcSet,
  sizes,
}: PhotoProps) {
  const [state, setState] = useState<PhotoState>("loading");
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;
    if (img.complete) {
      setState(img.naturalWidth > 0 ? "loaded" : "error");
    }
  }, [src]);

  return (
    <span
      className={`relative block overflow-hidden ${className}`}
      data-photo-state={state}
    >
      {state !== "error" && (
        <img
          ref={imgRef}
          src={src}
          srcSet={srcSet}
          sizes={sizes}
          alt={alt}
          width={width}
          height={height}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          fetchPriority={priority ? "high" : "auto"}
          draggable={false}
          onLoad={() => setState("loaded")}
          onError={() => setState("error")}
          className={`h-full w-full object-cover transition-opacity duration-300 ${
            state === "loaded" ? "opacity-100" : "opacity-0"
          } ${imgClassName}`}
        />
      )}

      {state === "loading" && (
        <span
          aria-hidden="true"
          className="img-frame absolute inset-0 animate-pulse"
        />
      )}

      {state === "error" && (
        <span
          role="img"
          aria-label={`Photo slot: ${alt}`}
          className="flex h-full min-h-28 w-full flex-col items-center justify-center gap-1.5 border-2 border-dashed border-current bg-indigo-deep p-4 text-center font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-cream"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-6 w-6 text-sunrise"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <circle cx="9" cy="10" r="1.5" />
            <path d="M21 15l-5-4-8 7" />
          </svg>
          <span>Photo slot</span>
          <span className="max-w-[24ch] text-[10px] normal-case tracking-normal text-muted-light">
            {alt}
          </span>
        </span>
      )}
    </span>
  );
}
