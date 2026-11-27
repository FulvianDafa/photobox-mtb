# Photobox MTB — KILAS Photobooth Studio

Prototipe web photobooth fisik dengan dua portal dalam satu aplikasi: booth pelanggan dan dashboard admin. Keduanya berbagi katalog frame, paket, transaksi, serta pengaturan booth.

## Fitur

- Booth pelanggan: pilih paket dan tema/frame, pemeriksaan webcam, QRIS simulasi, countdown, retake, filter, review dan hasil.
- Hasil digital: foto PNG, GIF animasi, dan klip Live/Motion Photo (MP4 atau WebM sesuai dukungan browser).
- Cetak: layout strip 2 × 6 inci (dua strip per lembar foto) atau collage 4 × 6 inci melalui dialog cetak browser.
- Frame Studio admin: tambah/edit/duplikat frame, unggah overlay PNG transparan, drag dan resize slot, teks serta dekorasi, draft dan publish.
- Admin: pengelolaan paket/harga/retake/lembar cetak, transaksi demo, pengaturan lokasi dan countdown.
- Koleksi contoh orisinal bernuansa Perunggu, superhero/Avengers, Tahun Baru, dan Natal. Tidak menyertakan logo atau karakter resmi pihak ketiga.

## Teknologi

| Bagian | Stack |
| --- | --- |
| Aplikasi web | React, TypeScript, Vinext (App Router), Vite |
| Backend | Cloudflare Worker dengan route API |
| Database | Cloudflare D1 (SQLite), Drizzle migrations |
| Overlay frame | Cloudflare R2 |
| Pemrosesan foto | Browser Canvas, MediaRecorder |
| Styling | CSS, Lucide React |

## Menjalankan secara lokal

Prasyarat: **Node.js 22.13 atau lebih baru**, npm, dan browser yang mendukung webcam/Canvas. Gunakan satu terminal di root repository.

```bash
git clone https://github.com/FulvianDafa/photobox-mtb.git
cd photobox-mtb
npm ci
npm run build
```

Inisialisasi database lokal satu kali (jalankan setelah build, jangan jalankan ulang migration yang sudah diterapkan):

```bash
node --import ./scripts/sites-env.mjs ./node_modules/wrangler/bin/wrangler.js d1 execute DB --local --config dist/server/wrangler.json --persist-to .wrangler/state --file drizzle/0000_safe_sunfire.sql
```

Lalu jalankan:

```bash
npm run start
```

Buka alamat lokal yang dicetak pada terminal (umumnya `http://127.0.0.1:8787`). Untuk pengembangan dengan hot reload, gunakan `npm run dev` setelah migration lokal. Pengaturan binding lokal ada di `.openai/hosting.json` (DB dan BUCKET), tanpa identitas deployment tertentu.

| Portal | Route |
| --- | --- |
| Photobooth Customer | `/` atau `/booth` |
| Admin | `/admin` |

Katalog contoh diinisialisasi otomatis pada akses API pertama. Gunakan **Gunakan foto demo** jika webcam tidak tersedia, lalu **Simulasikan pembayaran berhasil**.

## Struktur utama

```text
app/                 Halaman dan route API
components/kilas/    UI booth, admin, dan preview frame
lib/kilas-model.ts    Model dan seed katalog
lib/kilas-server.ts   Penyimpanan serta alur transaksi
lib/kilas-media.ts    Canvas, GIF, video, dan cetak
db/                   Skema D1
drizzle/              Migrasi database
public/demo/          Foto ilustrasi sintetis (untuk mode demo)
worker/               Worker entrypoint
```

## Status dan batasan prototipe

- QRIS **simulasi**, bukan QRIS yang dapat dibayar. Belum ada merchant, API gateway atau webhook produksi.
- Email **simulasi**: mencatat status dan alamat yang disamarkan, tidak mengirim email atau mengunggah hasil foto.
- Kamera memerlukan izin browser. Foto hasil sesi diproses di perangkat; akses webcam eksternal dan perangkat cetak fisik perlu UAT.
- Motion Photo adalah klip pendek, bukan Apple Live Photo native.
- Cetak menggunakan dialog OS/browser; printer memerlukan driver dan konfigurasi kertas 4 × 6 inci.
- Portal admin prototipe semula dilindungi akses privat pada hosting asal. **Untuk deployment mandiri atau publik, wajib menambahkan autentikasi/otorisasi admin server-side sebelum mengoperasikan booth**, serta integrasi pembayaran dan email, penanganan retry, privasi media dan pengujian operasional. Jangan menjalankan transaksi uang nyata dalam mode demo.
- Identitas proyek hosting, database operasional, kredensial, dan file hasil pelanggan tidak disertakan dalam repository ini.

Dokumentasi tambahan starter/runtime tersedia di [docs/STARTER.md](docs/STARTER.md).
