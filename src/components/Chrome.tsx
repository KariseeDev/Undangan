import { useEffect, useState } from "react";

const items = [
  { id: "pembuka", label: "Pembuka", d: "M4 20V9l8-6 8 6v11M9 20v-6h6v6" },
  { id: "mempelai", label: "Mempelai", d: "M12 21s-7-4.5-9-9a5 5 0 019-3 5 5 0 019 3c-2 4.5-9 9-9 9z" },
  { id: "acara", label: "Acara", d: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4" },
  { id: "lokasi", label: "Lokasi", d: "M12 21s7-6.2 7-11a7 7 0 10-14 0c0 4.8 7 11 7 11zM12 12a2.5 2.5 0 100-5 2.5 2.5 0 000 5z" },
  { id: "galeri", label: "Galeri", d: "M3 5h18v14H3zM3 16l5-5 4 4 3-3 6 6M15.5 9.5h.01" },
];

/** Navigasi bawah menuju bagian halaman, menandai bagian aktif */
export function BottomNav() {
  const [active, setActive] = useState("pembuka");

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    items.forEach((i) => {
      const el = document.getElementById(i.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  return (
    <nav
      aria-label="Navigasi undangan"
      className="fixed bottom-3 left-1/2 z-40 flex w-[calc(100%-1.5rem)] max-w-md -translate-x-1/2 justify-between border border-gold/60 bg-ink/90 px-1 py-1 shadow-2xl backdrop-blur-md"
      style={{ borderRadius: 4 }}
    >
      {items.map((i) => {
        const on = active === i.id;
        return (
          <a
            key={i.id}
            href={`#${i.id}`}
            aria-current={on ? "true" : undefined}
            className={`flex min-h-[48px] flex-1 flex-col items-center justify-center gap-0.5 rounded-sm px-1 text-[0.62rem] uppercase tracking-[0.08em] transition-colors ${
              on ? "bg-gold/20 text-gold" : "text-cream/70 hover:text-gold"
            }`}
            style={{ fontFamily: "var(--font-display)" }}
          >
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d={i.d} />
            </svg>
            {i.label}
          </a>
        );
      })}
    </nav>
  );
}

/** Tombol kontrol musik + indikator aktif/nonaktif */
export function MusicButton({ playing, onToggle }: { playing: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={playing}
      aria-label={playing ? "Matikan musik" : "Nyalakan musik"}
      className="fixed bottom-[86px] right-3 z-40 flex h-12 items-center gap-2 border border-gold/70 bg-ink/90 pl-3 pr-3.5 text-gold shadow-xl backdrop-blur-md transition hover:bg-brown-deep"
      style={{ borderRadius: 999 }}
    >
      <span className={`eq flex h-4 items-end gap-[3px] ${playing ? "" : "off"}`} aria-hidden="true">
        <span />
        <span />
        <span />
        <span />
      </span>
      <span className="text-[0.62rem] uppercase tracking-[0.14em]" style={{ fontFamily: "var(--font-display)" }}>
        {playing ? "Musik On" : "Musik Off"}
      </span>
    </button>
  );
}
