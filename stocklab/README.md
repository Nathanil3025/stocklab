# StockLab Digital

Game kartu saham (HTML + CSS + JavaScript biasa, tanpa build). Cocok untuk GitHub Pages.

## Struktur

```
index.html            kerangka halaman (hanya HTML)
css/                  tampilan, 6 file (urutan dimuat = urutan di index.html)
js/                   kode game, 18 file (angka depan nama file = urutan dimuat)
audio/
  index.js            daftar klip suara bank
  bank-voice.bin      gabungan 365 klip suara bank (MP3)
.nojekyll             biar GitHub Pages tidak memproses file lewat Jekyll
```

| File JS | Isi |
|---|---|
| 00-boot | deteksi HP (skala tampilan), jalan paling awal |
| 01-data | ikon, dek kartu, tampilan kartu |
| 02-state | status game, suara TTS cadangan, tap/zoom kartu |
| 03-audio | mesin suara bank (klip audio) |
| 04-ui | papan, tray, daftar pemain, tanya pemain, jeda |
| 05-bots | otak bot |
| 06-flow | alur game: bidding, aksi, jual, ekonomi |
| 07-setup | avatar pemain, layar awal, podium |
| 08-online | mode online (MQTT) |
| 09-sfx | efek suara sintetis |
| 10-bank-avatar | avatar bank (bibir, tangan, gestur) |
| 11-session | gabung lagi setelah refresh |
| 12-fx | partikel, kembang api, banner fase |
| 13-competitive | mode kompetitif |
| 14-voice-queue | antrean suara bank di klien |
| 15-timer-worker | timer anti-throttle |
| 16-voice-timing | durasi klip suara |
| 17-main | titik mulai game |

## Pasang di GitHub Pages

1. Di repo, hapus `index.html` lama, lalu upload **seluruh isi** folder ini
   (`index.html`, `css`, `js`, `audio`, `.nojekyll`). Struktur folder harus tetap sama.
   Total hanya 29 file, jadi muat dalam satu kali upload lewat web GitHub.
2. Settings -> Pages -> Source: Deploy from a branch -> `main` / `(root)`.
3. Buka `https://<username>.github.io/<nama-repo>/`.

## Tes di komputer sendiri

Jangan klik ganda `index.html`: browser memblokir pemuatan audio dari `file://`
(game tetap jalan, tapi suara bank diam). Jalankan server lokal di folder ini:

```
python -m http.server 8000
```

lalu buka http://localhost:8000 (atau pakai ekstensi Live Server di VS Code).

## Kalau mengedit

- Semua file JS adalah skrip biasa yang berbagi satu ruang global, sama seperti
  saat masih satu file. **Urutan `<script>` di index.html jangan diubah.**
- Setelah mengubah sebuah file, naikkan angka `?v=1` pada file itu di `index.html`
  (jadi `?v=2`) supaya HP pemain tidak memakai versi lama dari cache.
- Satu-satunya perubahan kode dari versi satu-file: fungsi `getB` di
  `js/03-audio.js` sekarang mengambil klip dari `audio/bank-voice.bin`
  (data audio dulu tertanam sebagai teks base64 di dalam HTML).
