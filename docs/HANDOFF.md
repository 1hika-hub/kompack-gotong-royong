# Melanjutkan pengembangan Kompack!

Catatan serah terima untuk sesi Claude Code (atau pengembang) berikutnya.

## Keadaan sekarang

- Branch kerja: `claude/hackathon-multiplatform-app-qhsbtv`.
- Aturan desain yang mengikat ada di `design.md` (tema bawaan hitam-putih, Public Sans, peta ala Google Maps). Baca sebelum mengubah tampilan.
- Aplikasi web/PWA (React 19 + Vite + TypeScript), APK Android lewat Capacitor (`android/`), desktop lewat Tauri (`src-tauri/`), paket Windows lewat `npm run build:portable`.
- Data: mode standalone memakai IndexedDB; mode lokal bersama memakai server Node di `server/local.mjs` (lihat README).

## Peta & navigasi (bagian yang paling sering diubah)

| Berkas | Isi |
|---|---|
| `src/components/Map3D.tsx` | Peta MapLibre: penanda sebagai lapisan GPU, animasi, kamera ikut, panah navigasi, rute & progres |
| `src/components/mapStyle.ts` | Gaya peta vektor (OpenFreeMap) dan cadangan ubin OSM |
| `src/screens/MapHome.tsx` | Layar peta: pencarian, kategori, lembar detail, mode navigasi, simulasi jalan di mode uji |
| `src/components/NavigationMode.tsx` | UI navigasi: banner belokan, panel waktu tiba, daftar langkah, suara |
| `src/lib/routing.ts` | Rute Valhalla, proyeksi GPS, jarak ke belokan, cadangan rute perangkat |
| `src/lib/localRoute.ts` | Router di perangkat (Dijkstra di atas jalan OSM dari ubin peta) |
| `src/lib/location.ts` | GPS realtime (posisi, akurasi, arah kompas); `useTestPos` hanya untuk tombol mode uji |

## Karakter & keseruan

| Berkas | Isi |
|---|---|
| `src/components/cast.ts` | Ekspresi dan render SVG statis. Gambar keenam karakter beserta alat dan poros bahunya ada di `src/components/castArtwork.ts` |
| `src/components/KampungBuddy.tsx` | Animasi karakter: `Character` (napas, kedip, mata mengikuti jari, bicara, melambai, girang), `TapCharacter`, `BuddyTip`. Tumpuan kaki dan gerakan khas tiap karakter ada di `src/components/castMotion.ts`. `Pivot` memutar gambar di sendi yang ditentukan dalam koordinat SVG. |
| `src/lib/catalog.ts` | Tiap kategori punya `buddy` (karakter pendamping) dan `tip` |
| `src/components/MapGreeting.tsx` | Sapaan karakter sekali per sesi di peta (malam: Jaga) |
| `src/lib/streak.ts` | Pekan beruntun & target 100 poin per pekan (hanya dari aksi yang diterima RT) |
| `src/components/Celebration.tsx` | Perayaan setoran disetujui: karakter kategori melompat, cap, poin bergulir, koin terbang |

Ikon aplikasi dibuat dari `src/assets/kompi-mark.svg` di latar hitam #171717 (web `public/`, Android `mipmap-*`, Tauri `src-tauri/icons`). Setelah mengganti gambar sumber, jalankan `python scripts/render-icons.py` dengan Pillow dan resvg-py.

## Perintah

```bash
npm ci
npm run dev             # http://localhost:5173 — pilih "Coba di PC (mode uji)"
npm run test:routing    # tes rute & navigasi
npm run build           # cek TypeScript + build web/PWA
npm run android:apk     # butuh Android SDK + JDK 21
```

## Yang belum terbukti

- Peta dan rute dengan jaringan asli: sesi cloud sebelumnya tidak bisa menjangkau `tiles.openfreemap.org` dan `valhalla1.openstreetmap.de`, jadi pengujian memakai data peta sintetis. Uji di jaringan biasa dan di HP sungguhan.
- APK belum pernah dipasang di HP. Belum ada backend produksi (autentikasi, verifikasi bukti di server).
