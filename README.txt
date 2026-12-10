NIHONGO FLASHCARD - versi awal

Isi:
- index.html: tampilan aplikasi
- app.js: data kosakata dan logika flashcard
- manifest.webmanifest: konfigurasi PWA
- sw.js: cache offline
- icon.svg: ikon aplikasi

Cara menjalankan:
1. Upload seluruh isi folder ke hosting HTTPS statis (misalnya GitHub Pages).
2. Buka alamat situs dari Chrome Android.
3. Pilih menu Chrome > Tambahkan ke layar utama / Install app.
4. Buka aplikasi dari ikon di layar utama.

Catatan:
- Service worker dan instalasi PWA memerlukan HTTPS (atau localhost).
- Progres disimpan di browser/perangkat yang digunakan.
- Data kosakata pada versi awal masih contoh, belum merupakan daftar lengkap JLPT.
- Tambahkan kosakata di objek DATA pada app.js dengan format:
  ["Kanji","ひらがな","Arti Indonesia"]
