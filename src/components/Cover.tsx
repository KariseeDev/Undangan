import { asset, formatLongDate, wedding } from "@/config/wedding";
import { BatikBand, CarvedFrame, Gunungan, Melati } from "./Ornaments";

export function Cover({
  guest,
  open,
  onOpen,
}: {
  guest: string;
  open: boolean;
  onOpen: () => void;
}) {
  const { groom, bride } = wedding;
  return (
    <div className={`cover ${open ? "open" : ""}`} aria-hidden={open}>
      <div
        className="cover-bg"
        style={{ backgroundImage: `url(${asset(wedding.cover)})` }}
      />
      <div className="cover-shade" />

      <BatikBand variant="parang" className="absolute inset-x-0 top-0" />
      <BatikBand variant="parang" className="absolute inset-x-0 bottom-0" />
      <CarvedFrame inset="60px 16px" />

      <div className="relative z-10 h-full w-full overflow-y-auto px-9 py-[84px]">
        <div className="mx-auto flex min-h-full w-full max-w-xl flex-col items-center justify-center text-center">
          <div
            className="fade-in-up text-gold"
            style={{ ["--d" as string]: "100ms" }}
          >
            <Gunungan className="sway mx-auto h-20 w-auto sm:h-24" />
          </div>

          <p
            className="display fade-in-up mt-4 text-[0.78rem] text-gold sm:text-sm"
            style={{ ["--d" as string]: "300ms" }}
          >
            The Wedding of
          </p>

          <h1
            className="script gold-text fade-in-up my-3 text-[3.6rem] leading-[1.05] sm:text-[5.2rem]"
            style={{ ["--d" as string]: "500ms" }}
          >
            {groom.nickname}
            <span className="mx-2 text-[0.6em] align-middle">&amp;</span>
            {bride.nickname}
          </h1>

          <div
            className="fade-in-up flex items-center gap-3 text-gold"
            style={{ ["--d" as string]: "700ms" }}
          >
            <span className="h-px w-10 bg-gold/70" />
            <Melati size={20} />
            <span className="display text-[0.82rem] tracking-[0.25em] text-ivory sm:text-sm">
              {formatLongDate(wedding.events.akad.date)}
            </span>
            <Melati size={20} />
            <span className="h-px w-10 bg-gold/70" />
          </div>

          <div
            className="fade-in-up mt-8 w-full max-w-xs border border-gold/50 bg-ink/55 px-5 py-5 backdrop-blur-sm"
            style={{ ["--d" as string]: "900ms" }}
          >
            <p className="text-[0.95rem] italic text-cream/85">Kepada Yth.</p>
            <p
              className="mt-1 break-words text-[1.45rem] font-semibold leading-snug text-ivory"
              data-testid="guest-name"
            >
              {guest}
            </p>
            <p className="mt-2 text-[0.85rem] italic text-cream/70">
              Mohon maaf apabila ada kesalahan penulisan nama atau gelar.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpen}
            className="btn btn-gold fade-in-up mt-7"
            style={{ ["--d" as string]: "1100ms" }}
          >
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 8l9 6 9-6" />
              <rect x="3" y="5" width="18" height="14" rx="1.5" />
            </svg>
            Buka Undangan
          </button>
        </div>
      </div>
    </div>
  );
}
