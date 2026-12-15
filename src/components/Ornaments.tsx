import type { CSSProperties } from "react";

/** Bunga melati (SVG, 8 kelopak) */
export function Melati({ size = 28, className = "", style }: { size?: number; className?: string; style?: CSSProperties }) {
  return (
    <svg width={size} height={size} viewBox="-20 -20 40 40" className={className} style={style} aria-hidden="true">
      <g fill="#FFF9EF" stroke="#C6A15B" strokeWidth="0.9">
        {Array.from({ length: 8 }).map((_, i) => (
          <ellipse key={i} cx="0" cy="-10" rx="4.2" ry="9" transform={`rotate(${i * 45})`} />
        ))}
      </g>
      <circle r="3.6" fill="#C6A15B" />
      <circle r="1.4" fill="#795548" />
    </svg>
  );
}

/** Ilustrasi gunungan wayang (kayon) */
export function Gunungan({ className = "", style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 140" className={className} style={style} aria-hidden="true" fill="none">
      <path
        d="M50 3 C55 20 68 28 77 50 C88 70 95 100 92 137 L8 137 C5 100 12 70 23 50 C32 28 45 20 50 3 Z"
        fill="currentColor"
        fillOpacity="0.1"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M50 14 C54 27 63 34 70 52 C79 70 84 98 82 128 L18 128 C16 98 21 70 30 52 C37 34 46 27 50 14 Z"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.7"
      />
      {/* pohon hayat */}
      <path d="M50 38 V104" stroke="currentColor" strokeWidth="1.6" />
      <g stroke="currentColor" strokeWidth="1.3">
        <path d="M50 96 C38 96 30 88 30 76 C40 78 48 84 50 96" fill="currentColor" fillOpacity="0.25" />
        <path d="M50 96 C62 96 70 88 70 76 C60 78 52 84 50 96" fill="currentColor" fillOpacity="0.25" />
        <path d="M50 78 C40 76 34 68 35 58 C44 60 49 68 50 78" fill="currentColor" fillOpacity="0.25" />
        <path d="M50 78 C60 76 66 68 65 58 C56 60 51 68 50 78" fill="currentColor" fillOpacity="0.25" />
        <path d="M50 60 C43 56 41 48 44 42 C50 46 51 52 50 60" fill="currentColor" fillOpacity="0.25" />
        <path d="M50 60 C57 56 59 48 56 42 C50 46 49 52 50 60" fill="currentColor" fillOpacity="0.25" />
      </g>
      <circle cx="50" cy="34" r="2.4" fill="currentColor" />
      {/* gerbang */}
      <path d="M38 128 V112 C38 104 62 104 62 112 V128" stroke="currentColor" strokeWidth="1.4" fill="currentColor" fillOpacity="0.18" />
      <path d="M26 128 L74 128" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

/** Sulur klasik untuk sudut bingkai (default: pojok kiri-atas) */
export function CornerVine({ className = "", style }: { className?: string; style?: CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round">
      <path d="M3 97 C3 48 30 12 97 3" />
      <path d="M3 97 C3 70 14 50 30 38" strokeOpacity="0.6" />
      <path d="M12 56 c-2 -14 12 -20 20 -12 c6 7 -2 16 -10 12" />
      <path d="M44 22 c-1 -12 12 -16 18 -8 c5 7 -3 14 -10 10" />
      <g fill="currentColor" fillOpacity="0.28">
        <path d="M8 80 q-10 -6 -6 -18 q12 2 6 18z" />
        <path d="M18 50 q10 -3 13 -13 q-12 -2 -13 13z" />
        <path d="M34 34 q-2 -12 8 -16 q6 10 -8 16z" />
        <path d="M60 12 q4 -9 14 -8 q-2 10 -14 8z" />
        <path d="M78 8 q8 -4 14 2 q-8 6 -14 -2z" />
      </g>
      <circle cx="9" cy="91" r="2.2" fill="currentColor" />
      <circle cx="91" cy="9" r="2.2" fill="currentColor" />
    </svg>
  );
}

/** Bingkai ukiran: 4 sudut sulur + garis emas ganda */
export function CarvedFrame({ className = "", inset = 10 }: { className?: string; inset?: number | string }) {
  const v = "absolute w-14 h-14 sm:w-20 sm:h-20 text-gold";
  return (
    <div className={`pointer-events-none absolute ${className}`} style={{ inset }} aria-hidden="true">
      <div className="absolute inset-0 border border-gold/70" />
      <div className="absolute inset-[5px] border border-gold/40" />
      <CornerVine className={`${v} -left-1 -top-1`} />
      <CornerVine className={`${v} -right-1 -top-1`} style={{ transform: "scaleX(-1)" }} />
      <CornerVine className={`${v} -left-1 -bottom-1`} style={{ transform: "scaleY(-1)" }} />
      <CornerVine className={`${v} -right-1 -bottom-1`} style={{ transform: "scale(-1,-1)" }} />
    </div>
  );
}

/** Pembatas emas dengan melati di tengah */
export function GoldDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <span className="h-px w-14 sm:w-24 bg-gradient-to-r from-transparent to-gold" />
      <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
      <Melati size={26} />
      <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
      <span className="h-px w-14 sm:w-24 bg-gradient-to-l from-transparent to-gold" />
    </div>
  );
}

/** Pita batik (kawung / parang) sebagai pembatas antar bagian */
export function BatikBand({ variant = "kawung", className = "" }: { variant?: "kawung" | "parang"; className?: string }) {
  return (
    <div className={`relative h-10 sm:h-12 ${variant === "kawung" ? "batik-kawung" : "batik-parang"} ${className}`} aria-hidden="true">
      <span className="absolute inset-x-0 top-0 h-[3px] bg-gold" />
      <span className="absolute inset-x-0 top-[6px] h-px bg-gold/60" />
      <span className="absolute inset-x-0 bottom-[6px] h-px bg-gold/60" />
      <span className="absolute inset-x-0 bottom-0 h-[3px] bg-gold" />
    </div>
  );
}

/** Ornamen simetris untuk header/footer: gunungan di tengah + melati */
export function SymmetricCrest({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-end justify-center gap-3 sm:gap-6 text-gold ${className}`} aria-hidden="true">
      <div className="flex items-center gap-2 pb-4">
        <span className="h-px w-8 sm:w-20 bg-gradient-to-r from-transparent to-gold" />
        <Melati size={22} />
        <Melati size={16} />
      </div>
      <Gunungan className="h-24 sm:h-28 w-auto" />
      <div className="flex items-center gap-2 pb-4">
        <Melati size={16} />
        <Melati size={22} />
        <span className="h-px w-8 sm:w-20 bg-gradient-to-l from-transparent to-gold" />
      </div>
    </div>
  );
}
