import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { asset, getGuestName, wedding } from "@/config/wedding";
import { Music } from "@/lib/music";
import { Cover } from "@/components/Cover";
import { BottomNav, MusicButton } from "@/components/Chrome";
import { BatikBand } from "@/components/Ornaments";
import { Closing, Countdown, Couple, Events, Gallery, Location, Opening } from "@/components/Sections";

export default function App() {
  const guest = useMemo(() => getGuestName(), []);
  const [opened, setOpened] = useState(false);
  const [playing, setPlaying] = useState(false);
  const music = useRef<Music | null>(null);

  useEffect(() => {
    document.title = wedding.title;
    music.current = new Music(asset(wedding.music));
    return () => music.current?.pause();
  }, []);

  // Kunci scroll selama cover tampil
  useEffect(() => {
    document.body.classList.toggle("locked", !opened);
    if (!opened) window.scrollTo(0, 0);
  }, [opened]);

  const open = useCallback(async () => {
    setOpened(true);
    // dipanggil dalam event klik -> diizinkan browser
    const ok = await music.current?.play();
    setPlaying(!!ok);
  }, []);

  const toggleMusic = useCallback(async () => {
    const on = await music.current?.toggle();
    setPlaying(!!on);
  }, []);

  return (
    <>
      <Cover guest={guest} open={opened} onOpen={open} />
      <main className={opened ? "" : "h-screen overflow-hidden"}>
        <Opening />
        <BatikBand variant="parang" />
        <Couple />
        <Events />
        <Countdown />
        <Location />
        <Gallery />
        <Closing />
      </main>
      {opened && (
        <>
          <MusicButton playing={playing} onToggle={toggleMusic} />
          <BottomNav />
        </>
      )}
    </>
  );
}
