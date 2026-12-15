/**
 * KONFIGURASI UNDANGAN  (setara config/wedding.php)
 * Semua data undangan diubah dari file ini saja.
 */

const ADDRESS =
  "Jl. Raya Ampelgading No.98, Karangtengah Dua, Karangtengah, Kec. Ampelgading, Kabupaten Pemalang, Jawa Tengah 52364";

export const wedding = {
  title: "The Wedding of Bagas & Ayu",

  groom: {
    nickname: "Bagas",
    fullName: "Bagas Prasetyo Adi, S.T.",
    father: "Bapak Sutrisno Adi",
    mother: "Ibu Siti Rahayu",
    photo: "images/groom.jpg",
  },
  bride: {
    nickname: "Ayu",
    fullName: "Ayu Lestari Widyaningsih, S.Pd.",
    father: "Bapak Hartono Wibowo",
    mother: "Ibu Sri Wahyuni",
    photo: "images/bride.jpg",
  },

  // Tanggal & waktu utama (dipakai countdown). Zona waktu WIB (+07:00)
  weddingDate: "2026-12-20T08:00:00+07:00",

  events: {
    akad: {
      name: "Akad Nikah",
      date: "2026-12-20",
      time: "08.00 WIB – 10.00 WIB",
      note: "Dimohon hadir tepat waktu",
    },
    resepsi: {
      name: "Resepsi Pernikahan",
      date: "2026-12-20",
      time: "11.00 WIB – 14.00 WIB",
      note: "Ngunduh mantu & jamuan kasih",
    },
  },

  // Lokasi acara (akad & resepsi)
  venue_name: "Kediaman Mempelai Wanita",
  venue_address: ADDRESS,
  maps_url:
    "https://www.google.com/maps/search/?api=1&query=" +
    "Jl.+Raya+Ampelgading+No.98%2C+Karangtengah+Dua%2C+Karangtengah%2C+Kec.+Ampelgading%2C+Kabupaten+Pemalang%2C+Jawa+Tengah+52364",
  directions_url:
    "https://www.google.com/maps/dir/?api=1&destination=" +
    encodeURIComponent(ADDRESS),
  // Embed berbasis alamat (tanpa API key & tanpa koordinat karangan)
  maps_embed_url:
    "https://www.google.com/maps?q=" +
    encodeURIComponent(ADDRESS) +
    "&hl=id&z=16&output=embed",

  cover: "images/cover.jpg",

  gallery: [
    { src: "images/gallery/foto-1.jpg", caption: "Langkah pertama menuju selamanya" },
    { src: "images/gallery/foto-2.jpg", caption: "Berpijak pada tanah leluhur" },
    { src: "images/gallery/foto-3.jpg", caption: "Cincin & doa" },
    { src: "images/gallery/foto-4.jpg", caption: "Senyum yang sama" },
    { src: "images/gallery/foto-5.jpg", caption: "Adat yang kami junjung" },
  ],

  music: "music/background.mp3",

  // Batas panjang nama tamu
  guestMaxLength: 40,
  guestDefault: "Bapak/Ibu/Saudara/i",
};

export type Wedding = typeof wedding;

/** Ambil nama tamu dari ?to= — divalidasi, dibatasi panjangnya, tidak disimpan. */
export function getGuestName(): string {
  try {
    const raw = new URLSearchParams(window.location.search).get("to") ?? "";
    const clean = raw
      .normalize("NFKC")
      .replace(/[^\p{L}\p{N}\s.,'’\-]/gu, "") // hanya huruf, angka, spasi, tanda baca sederhana
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, wedding.guestMaxLength)
      .trim();
    return clean || wedding.guestDefault;
  } catch {
    return wedding.guestDefault;
  }
}

export function formatLongDate(iso: string): string {
  return new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Jakarta",
  }).format(new Date(iso + "T12:00:00+07:00"));
}

export const asset = (p: string) => `${import.meta.env.BASE_URL}${p}`;
