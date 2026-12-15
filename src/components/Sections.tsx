import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { asset, formatLongDate, wedding } from "@/config/wedding";
import { BatikBand, CarvedFrame, CornerVine, GoldDivider, Gunungan, Melati, SymmetricCrest } from "./Ornaments";
import { Reveal } from "./Reveal";

function Heading({ kicker, title, light = false }: { kicker: string; title: string; light?: boolean }) {
  return (
    <div className="mb-8 text-center">
      <Reveal>
        <p className={`display text-[0.72rem] ${light ? "text-gold" : "text-brown-mid"}`}>{kicker}</p>
        <h2 className={`script mt-1 text-[2.9rem] sm:text-6xl ${light ? "gold-text" : "text-brown-deep"}`}>{title}</h2>
        <GoldDivider className="mt-3" />
      </Reveal>
    </div>
  );
}

/* ---------------------------------------------------------------- B. PEMBUKAAN */
export function Opening() {
  return (
    <section id="pembuka" className="parchment relative scroll-mt-4 overflow-hidden px-6 pb-20 pt-14 text-center">
      <div className="batik-parang-light pointer-events-none absolute inset-x-0 top-0 h-40 opacity-70 [mask-image:linear-gradient(#000,transparent)]" aria-hidden="true" />
      <div className="relative mx-auto max-w-2xl">
        <Reveal>
          <SymmetricCrest />
        </Reveal>

        <Reveal delay={150}>
          <h2 className="script gold-text mt-6 text-[2.6rem] leading-tight sm:text-6xl">Bismillahirrahmanirrahim</h2>
          <p className="mt-3 text-[1.05rem] italic text-brown-mid">
            Assalamu’alaikum Warahmatullahi Wabarakatuh
          </p>
        </Reveal>

        <Reveal delay={200}>
          <GoldDivider className="my-7" />
          <figure className="card-jawa relative mx-auto px-6 py-10 sm:px-12">
            <CarvedFrame inset={7} />
            <p dir="rtl" lang="ar" className="text-[1.65rem] leading-[2.2] text-brown-deep sm:text-[1.9rem]" style={{ fontFamily: "Amiri, serif" }}>
              وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُمْ مِنْ أَنْفُسِكُمْ أَزْوَاجًا لِتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُمْ مَوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِقَوْمٍ يَتَفَكَّرُونَ
            </p>
            <blockquote className="mt-5 text-[1.12rem] italic leading-relaxed text-ink/85">
              “Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang. Sungguh, pada yang demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir.”
            </blockquote>
            <figcaption className="display mt-4 text-[0.78rem] text-gold" style={{ color: "#9a7634" }}>
              QS. Ar-Rum : 21
            </figcaption>
          </figure>
        </Reveal>

        <Reveal delay={250}>
          <p className="mt-9 text-[1.12rem] leading-relaxed text-ink/90">
            Dengan memohon rahmat dan ridho Allah SWT, serta dengan penuh suka cita, kami bermaksud menyelenggarakan pernikahan putra-putri kami. Merupakan suatu kehormatan dan kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir untuk memberikan doa restu kepada kedua mempelai.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- C. MEMPELAI */
function Profile({ p, role, parentLabel }: { p: typeof wedding.groom; role: string; parentLabel: string }) {
  return (
    <Reveal zoom className="mx-auto w-full max-w-[19rem] text-center">
      <div className="relative mx-auto">
        <div className="photo-arch border border-gold bg-ivory p-2 shadow-[0_16px_34px_-14px_rgba(46,29,23,0.6)]">
          <div className="photo-arch aspect-[3/4] w-full overflow-hidden bg-cream">
            <img src={asset(p.photo)} alt={`Foto ${p.fullName}`} loading="lazy" decoding="async" className="h-full w-full object-cover object-top" />
          </div>
        </div>
        <Melati size={44} className="absolute -bottom-5 left-1/2 -translate-x-1/2 drop-shadow" />
      </div>
      <p className="display mt-10 text-[0.72rem] text-brown-mid">{role}</p>
      <h3 className="script mt-1 text-[2.3rem] leading-tight text-brown-deep sm:text-[2.6rem]">{p.fullName}</h3>
      <p className="mt-2 text-[1.05rem] italic text-brown-mid">{parentLabel}</p>
      <p className="text-[1.1rem] font-medium text-ink">{p.father}</p>
      <p className="text-[0.95rem] text-brown-mid">&amp;</p>
      <p className="text-[1.1rem] font-medium text-ink">{p.mother}</p>
    </Reveal>
  );
}

export function Couple() {
  const { groom, bride } = wedding;
  return (
    <section id="mempelai" className="parchment-ivory relative scroll-mt-4 overflow-hidden px-6 py-16">
      <div className="batik-kawung-light pointer-events-none absolute inset-0 opacity-80 [mask-image:linear-gradient(transparent,#000_20%,#000_80%,transparent)]" aria-hidden="true" />
      <CornerVine className="pointer-events-none absolute left-1 top-1 h-20 w-20 text-gold/70" />
      <CornerVine className="pointer-events-none absolute right-1 top-1 h-20 w-20 text-gold/70" style={{ transform: "scaleX(-1)" }} />

      <div className="relative mx-auto max-w-4xl">
        <Heading kicker="Mempelai" title="Dua Hati, Satu Jiwa" />
        <div className="grid items-center gap-6 md:grid-cols-[1fr_auto_1fr]">
          <Profile p={groom} role="Mempelai Pria" parentLabel="Putra dari" />
          <Reveal delay={150} className="text-center">
            <span className="script gold-text block text-[5rem] leading-none sm:text-[6.5rem]">&amp;</span>
          </Reveal>
          <Profile p={bride} role="Mempelai Wanita" parentLabel="Putri dari" />
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- D. ACARA */
function EventCard({ ev, icon, delay }: { ev: typeof wedding.events.akad; icon: ReactNode; delay: number }) {
  return (
    <Reveal delay={delay}>
      <article className="card-jawa parchment-ivory mx-auto max-w-md px-7 pb-10 pt-12 text-center">
        <CarvedFrame inset={8} />
        <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full border border-gold text-brown-deep">{icon}</div>
        <h3 className="script text-[2.5rem] text-brown-deep">{ev.name}</h3>
        <GoldDivider className="my-3" />
        <p className="display text-[0.95rem] leading-relaxed text-brown-deep">{formatLongDate(ev.date)}</p>
        <p className="mt-1 text-[1.25rem] font-semibold text-ink">
          <span className="mr-1 text-gold">❖</span>
          {ev.time}
        </p>
        <div className="mx-auto my-4 h-px w-16 bg-gold/70" />
        <p className="text-[1.15rem] font-semibold text-brown-deep">{wedding.venue_name}</p>
        <p className="mt-1 text-[1.02rem] leading-relaxed text-ink/80">{wedding.venue_address}</p>
        <p className="mt-4 text-[0.98rem] italic text-brown-mid">{ev.note}</p>
      </article>
    </Reveal>
  );
}

export function Events() {
  const { akad, resepsi } = wedding.events;
  return (
    <section id="acara" className="batik-kawung relative scroll-mt-4 overflow-hidden px-5 py-16">
      <div className="absolute inset-0 bg-gradient-to-b from-ink/80 via-brown-deep/70 to-ink/85" aria-hidden="true" />
      <div className="relative mx-auto max-w-4xl">
        <Heading kicker="Rangkaian Acara" title="Hari Bahagia Kami" light />
        <div className="grid gap-8 md:grid-cols-2">
          <EventCard
            ev={akad}
            delay={0}
            icon={
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                <circle cx="8.5" cy="12" r="5" />
                <circle cx="15.5" cy="12" r="5" />
              </svg>
            }
          />
          <EventCard
            ev={resepsi}
            delay={150}
            icon={<Gunungan className="h-9 w-auto" />}
          />
        </div>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- E. COUNTDOWN */
const pad = (n: number) => String(n).padStart(2, "0");

export function Countdown() {
  const start = new Date(wedding.weddingDate).getTime();
  const end = start + 6 * 3600 * 1000;
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const t = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(t);
  }, []);

  const diff = Math.max(0, start - now);
  const parts = [
    { label: "Hari", v: Math.floor(diff / 86400000) },
    { label: "Jam", v: Math.floor((diff % 86400000) / 3600000) },
    { label: "Menit", v: Math.floor((diff % 3600000) / 60000) },
    { label: "Detik", v: Math.floor((diff % 60000) / 1000) },
  ];

  return (
    <section id="countdown" className="relative overflow-hidden px-5 py-16 text-center text-ivory">
      <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${asset(wedding.cover)})` }} aria-hidden="true" />
      <div className="absolute inset-0 bg-ink/85" aria-hidden="true" />
      <div className="batik-parang absolute inset-0 opacity-25" aria-hidden="true" />
      <div className="relative mx-auto max-w-xl">
        <Heading kicker="Menuju Hari Bahagia" title="Hitung Mundur" light />
        {now < start ? (
          <Reveal>
            <div className="grid grid-cols-4 gap-2.5 sm:gap-4" role="timer" aria-live="off">
              {parts.map((p) => (
                <div key={p.label} className="relative border border-gold/70 bg-ink/60 px-1 py-4 backdrop-blur-sm sm:py-6">
                  <span className="absolute -left-px -top-px h-2 w-2 border-l-2 border-t-2 border-gold" />
                  <span className="absolute -right-px -top-px h-2 w-2 border-r-2 border-t-2 border-gold" />
                  <span className="absolute -bottom-px -left-px h-2 w-2 border-b-2 border-l-2 border-gold" />
                  <span className="absolute -bottom-px -right-px h-2 w-2 border-b-2 border-r-2 border-gold" />
                  <div className="gold-text text-[2.1rem] font-semibold leading-none tabular-nums sm:text-5xl" style={{ fontFamily: "var(--font-display)" }}>
                    {p.label === "Hari" ? p.v : pad(p.v)}
                  </div>
                  <div className="display mt-2 text-[0.58rem] tracking-[0.16em] text-cream/80 sm:text-xs">{p.label}</div>
                </div>
              ))}
            </div>
            <p className="mt-6 italic text-cream/85">{formatLongDate(wedding.events.akad.date)} · {wedding.events.akad.time.split("–")[0].trim()}</p>
          </Reveal>
        ) : (
          <Reveal>
            <div className="card-jawa mx-auto border border-gold px-6 py-8 text-brown-deep">
              <Melati size={34} className="mx-auto mb-2" />
              <p className="script text-[2.2rem]">{now < end ? "Acara Telah Dimulai" : "Acara Telah Selesai"}</p>
              <p className="mt-2 text-[1.05rem] text-ink/80">
                {now < end
                  ? "Hari bahagia kami sedang berlangsung. Terima kasih atas doa dan kehadiran Anda."
                  : "Terima kasih atas doa, restu, dan kehadiran Bapak/Ibu/Saudara/i. Semoga kebaikan Anda dibalas berlipat ganda."}
              </p>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- F. LOKASI */
const PinIcon = ({ s = 30 }: { s?: number }) => (
  <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M12 21.5s7-6.2 7-11.5a7 7 0 10-14 0c0 5.3 7 11.5 7 11.5z" fill="currentColor" fillOpacity="0.12" />
    <circle cx="12" cy="10" r="2.6" />
  </svg>
);

export function Location() {
  return (
    <section id="lokasi" className="parchment relative scroll-mt-4 overflow-hidden px-5 py-16">
      <div className="batik-kawung-light pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-2xl">
        <Heading kicker="Lokasi Acara" title="Tempat Berbahagia" />
        <Reveal>
          <div className="card-jawa parchment-ivory px-6 pb-8 pt-10 text-center sm:px-10">
            <CarvedFrame inset={8} />
            <div className="relative z-10">
              <div className="mx-auto mb-2 flex h-16 w-16 items-center justify-center rounded-full border border-gold bg-cream text-brown-deep">
                <PinIcon />
              </div>
              <h3 className="script text-[2.4rem] text-brown-deep">{wedding.venue_name}</h3>
              <p className="mx-auto mt-2 max-w-sm text-[1.1rem] leading-relaxed text-ink/90" data-testid="venue-address">
                {wedding.venue_address}
              </p>
              <GoldDivider className="my-5" />

              <div className="map-wrap overflow-hidden border border-gold bg-cream p-1.5">
                <iframe
                  title={`Peta lokasi: ${wedding.venue_address}`}
                  src={wedding.maps_embed_url}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="!inset-[6px] !h-[calc(100%-12px)] !w-[calc(100%-12px)]"
                />
              </div>

              <div className="mt-6 flex flex-col items-stretch justify-center gap-3 sm:flex-row">
                <a href={wedding.maps_url} target="_blank" rel="noopener noreferrer" className="btn btn-brown">
                  <PinIcon s={18} />
                  Buka Google Maps
                </a>
                <a href={wedding.directions_url} target="_blank" rel="noopener noreferrer" className="btn btn-gold">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M3 11l18-8-8 18-2-8-8-2z" />
                  </svg>
                  Petunjuk Arah
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ---------------------------------------------------------------- G. GALERI */
function Lightbox({ index, onClose, onNav }: { index: number; onClose: () => void; onNav: (d: number) => void }) {
  const item = wedding.gallery[index];
  const touch = useRef<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNav(1);
      if (e.key === "ArrowLeft") onNav(-1);
    };
    window.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose, onNav]);

  const btn = "absolute z-10 flex h-12 w-12 items-center justify-center border border-gold/70 bg-ink/70 text-gold hover:bg-brown-deep";

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label="Galeri foto"
      onClick={onClose}
      onTouchStart={(e) => (touch.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touch.current === null) return;
        const dx = e.changedTouches[0].clientX - touch.current;
        if (Math.abs(dx) > 50) onNav(dx < 0 ? 1 : -1);
        touch.current = null;
      }}
    >
      <button ref={closeRef} className={`${btn} right-3 top-3`} onClick={onClose} aria-label="Tutup">
        ✕
      </button>
      <button className={`${btn} left-2 top-1/2 -translate-y-1/2`} onClick={(e) => { e.stopPropagation(); onNav(-1); }} aria-label="Foto sebelumnya">
        ‹
      </button>
      <button className={`${btn} right-2 top-1/2 -translate-y-1/2`} onClick={(e) => { e.stopPropagation(); onNav(1); }} aria-label="Foto berikutnya">
        ›
      </button>
      <figure className="max-h-full max-w-full px-14 text-center" onClick={(e) => e.stopPropagation()}>
        <img src={asset(item.src)} alt={item.caption} className="mx-auto max-h-[78vh] max-w-full border border-gold/70 bg-ink object-contain p-1.5" />
        <figcaption className="mt-3 italic text-cream/90">
          {item.caption} <span className="text-gold/80">· {index + 1}/{wedding.gallery.length}</span>
        </figcaption>
      </figure>
    </div>
  );
}

export function Gallery() {
  const [open, setOpen] = useState<number | null>(null);
  const n = wedding.gallery.length;
  const nav = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + n) % n)), [n]);
  const close = useCallback(() => setOpen(null), []);

  const cls = (i: number) =>
    i === 0 ? "col-span-2 aspect-[16/10]" : i % 3 === 1 ? "aspect-[4/5]" : "aspect-[4/5] md:aspect-square";

  return (
    <section id="galeri" className="parchment-ivory relative scroll-mt-4 overflow-hidden px-4 py-16">
      <div className="mx-auto max-w-4xl">
        <Heading kicker="Galeri" title="Momen Kebersamaan" />
        <div className="grid grid-cols-2 gap-2.5 sm:gap-4 md:grid-cols-3">
          {wedding.gallery.map((g, i) => (
            <Reveal key={g.src} delay={(i % 3) * 100} zoom className={cls(i)}>
              <button
                type="button"
                onClick={() => setOpen(i)}
                className="gallery-item group relative block h-full w-full overflow-hidden border border-gold/80 bg-cream p-1 shadow-[0_10px_24px_-14px_rgba(46,29,23,0.7)] outline-none focus-visible:ring-2 focus-visible:ring-gold"
                aria-label={`Perbesar foto: ${g.caption}`}
              >
                <span className="block h-full w-full overflow-hidden">
                  <img src={asset(g.src)} alt={g.caption} loading="lazy" decoding="async" className="h-full w-full object-cover" />
                </span>
                <span className="pointer-events-none absolute inset-1 flex items-end bg-gradient-to-t from-ink/75 via-transparent to-transparent p-3 text-left text-[0.92rem] italic text-ivory opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
                  {g.caption}
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>
      {open !== null && <Lightbox index={open} onClose={close} onNav={nav} />}
    </section>
  );
}

/* ---------------------------------------------------------------- H. PENUTUP */
export function Closing() {
  const { groom, bride } = wedding;
  return (
    <footer id="penutup" className="relative overflow-hidden bg-ink pb-32 text-center text-ivory">
      <BatikBand variant="kawung" />
      <div className="batik-parang absolute inset-x-0 bottom-0 top-12 opacity-[0.12]" aria-hidden="true" />
      <div className="relative mx-auto max-w-xl px-6 pt-14">
        <Reveal>
          <SymmetricCrest />
          <p className="mt-8 text-[1.12rem] leading-relaxed text-cream/90">
            Merupakan kebahagiaan dan kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu kepada kedua mempelai. Atas kehadiran dan doa restunya, kami ucapkan terima kasih.
          </p>
          <p className="mt-5 italic text-cream/80">Wassalamu’alaikum Warahmatullahi Wabarakatuh</p>
        </Reveal>
        <Reveal delay={150}>
          <GoldDivider className="my-8" />
          <p className="display text-[0.72rem] text-gold">Kami yang berbahagia</p>
          <p className="script gold-text mt-2 text-[3.6rem] leading-tight sm:text-7xl">
            {groom.nickname} <span className="text-[0.65em]">&amp;</span> {bride.nickname}
          </p>
          <p className="mt-2 text-[1.02rem] text-cream/75">
            {groom.fullName} &amp; {bride.fullName}
          </p>
          <p className="mt-1 text-[0.95rem] italic text-cream/60">Beserta keluarga besar</p>
        </Reveal>
        <p className="display mt-12 text-[0.6rem] tracking-[0.25em] text-gold/60">Hamemayu Hayuning Bawana</p>
      </div>
    </footer>
  );
}
