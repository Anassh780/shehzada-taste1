import type { ReactNode } from "react";

type IconProps = { className?: string };

export function WhatsAppIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

export function FacebookIcon({ className = "h-5 w-5" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
    </svg>
  );
}

function StrokeIcon({
  className = "h-5 w-5",
  children,
}: IconProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export function PhoneIcon({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
    </StrokeIcon>
  );
}

export function ArrowRightIcon({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <path d="M5 12h14" />
      <path d="M12 5l7 7-7 7" />
    </StrokeIcon>
  );
}

export function ArrowDownIcon({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <path d="M12 5v14" />
      <path d="M19 12l-7 7-7-7" />
    </StrokeIcon>
  );
}

export function ChevronLeftIcon({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <path d="M15 18l-6-6 6-6" />
    </StrokeIcon>
  );
}

export function ChevronRightIcon({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <path d="M9 18l6-6-6-6" />
    </StrokeIcon>
  );
}

export function MapPinIcon({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 1 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </StrokeIcon>
  );
}

export function PlusIcon({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <path d="M12 5v14" />
      <path d="M5 12h14" />
    </StrokeIcon>
  );
}

export function MinusIcon({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <path d="M5 12h14" />
    </StrokeIcon>
  );
}

export function MenuIcon({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </StrokeIcon>
  );
}

export function CloseIcon({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <path d="M6 6l12 12" />
      <path d="M18 6L6 18" />
    </StrokeIcon>
  );
}

export function CheckIcon({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <path d="M20 6L9 17l-5-5" />
    </StrokeIcon>
  );
}

export function TicketIcon({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <path d="M3 8a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v2a2 2 0 0 0 0 4v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 0 0-4V8z" />
      <path d="M14.5 6v1.5M14.5 11v2M14.5 16.5V18" />
    </StrokeIcon>
  );
}

export function TrashIcon({ className }: IconProps) {
  return (
    <StrokeIcon className={className}>
      <path d="M3 6h18" />
      <path d="M8 6V4h8v2" />
      <path d="M19 6l-1 14H6L5 6" />
      <path d="M10 11v6" />
      <path d="M14 11v6" />
    </StrokeIcon>
  );
}

/**
 * Horizontal truck-art strip: repeated diamonds, petals and leaves along a
 * painted beam. Used at the top of the page and on section borders.
 */
export function TruckBorder({ className = "" }: { className?: string }) {
  const motifs = Array.from({ length: 14 }, (_, index) => index);
  return (
    <div
      className={`h-6 w-full overflow-hidden bg-indigo-deep ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1120 24"
        preserveAspectRatio="none"
        className="h-full w-full"
      >
        <rect width="1120" height="24" fill="var(--color-indigo-deep)" />
        {motifs.map((index) => {
          const x = index * 80;
          return (
            <g key={index} transform={`translate(${x} 0)`}>
              <rect x="0" y="10" width="80" height="4" fill="var(--color-chilli)" />
              <path
                d="M8 12l8-8 8 8-8 8z"
                fill="var(--color-sunrise)"
                stroke="var(--color-cream)"
                strokeWidth="1.2"
              />
              <circle cx="16" cy="12" r="2.4" fill="var(--color-chilli)" />
              <path
                d="M34 12c4-7 11-7 14 0-3 7-10 7-14 0z"
                fill="var(--color-mint)"
                stroke="var(--color-cream)"
                strokeWidth="1"
              />
              <circle cx="52" cy="12" r="5.5" fill="var(--color-cream)" />
              <circle cx="52" cy="12" r="2.4" fill="var(--color-chilli)" />
              <path
                d="M64 6c3 0 5 2 5 6s-2 6-5 6-5-2-5-6 2-6 5-6z"
                fill="var(--color-sunrise)"
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/** Torn-paper edge that reveals the next section. */
export function TornEdge({
  className = "",
  fill = "var(--color-cream)",
}: {
  className?: string;
  fill?: string;
}) {
  return (
    <svg
      viewBox="0 0 1440 56"
      preserveAspectRatio="none"
      className={`block h-10 w-full sm:h-12 ${className}`}
      aria-hidden="true"
    >
      <path
        d="M0 26 L38 18 L76 28 L118 12 L154 24 L204 14 L246 26 L294 10 L338 22 L384 16 L430 30 L478 14 L522 24 L566 12 L612 28 L660 16 L708 26 L752 10 L798 22 L844 14 L890 28 L938 16 L984 26 L1028 12 L1076 26 L1124 16 L1170 28 L1216 14 L1262 24 L1310 12 L1352 26 L1398 18 L1440 24 L1440 56 L0 56 Z"
        fill={fill}
      />
    </svg>
  );
}

/** Enamel number plate used for stop badges and location markers. */
export function EnamelPlate({
  children,
  className = "",
  tone = "cream",
}: {
  children: ReactNode;
  className?: string;
  tone?: "cream" | "indigo";
}) {
  const colour =
    tone === "cream"
      ? "border-indigo bg-cream text-indigo"
      : "border-cream bg-indigo-deep text-cream";
  const positioned = className.includes("absolute");
  return (
    <span
      className={`enamel-plate ${positioned ? "" : "relative "}inline-flex items-center justify-center gap-1.5 rounded-full border-2 px-3.5 py-1.5 font-mono text-[11px] font-semibold uppercase leading-none tracking-[0.14em] shadow-paper ${colour} ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute left-1.5 top-1/2 h-1 w-1 -translate-y-1/2 rounded-full bg-current opacity-40"
      />
      <span
        aria-hidden="true"
        className="absolute right-1.5 top-1/2 h-1 w-1 -translate-y-1/2 rounded-full bg-current opacity-40"
      />
      <span className="px-1.5">{children}</span>
    </span>
  );
}

/** Hand-painted arch frame for food photography. */
export function PaintedArch({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`relative rounded-t-[999px] rounded-b-[18px] border-2 border-sunrise bg-indigo-deep p-2 shadow-plate ${className}`}
    >
      <div className="h-full overflow-hidden rounded-t-[999px] rounded-b-[12px] border-2 border-cream">
        {children}
      </div>
    </div>
  );
}

export function StarMark({ className = "h-4 w-4" }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 1.5l2.7 6.3 6.8.6-5.2 4.5 1.6 6.7L12 16l-5.9 3.6 1.6-6.7L2.5 8.4l6.8-.6L12 1.5z" />
    </svg>
  );
}
