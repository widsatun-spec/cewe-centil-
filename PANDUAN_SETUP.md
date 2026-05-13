# Panduan Setup Web Profil X TKJ & Google Sheets

Karena kamu belum memiliki Spreadsheet dan AppScript, jangan khawatir! Kamu sudah bisa melihat desain web profilnya berjalan secara offline dengan data yang sudah di-set:
- Wali Kelas: **Bu Herliana**
- Ketua Kelas: **Hayatun Nafizah**
- Wakil Ketua: **Widya Sari**
- Sekretaris: **Sarah**

Untuk mengaktifkan database Google Sheets dan menghubungkannya, ikuti langkah berikut:

## 1. Buat Google Sheets
1. Buka [Google Sheets](https://sheets.google.com) dan buat dokumen baru (Blank).
2. Ubah nama `Sheet1` di bagian bawah menjadi `DataSiswa` (harus persis huruf besar/kecilnya).
3. Buat header di baris pertama:
   - Kolom A: **No**
   - Kolom B: **Nama Lengkap**
   - Kolom C: **NISN**
   - Kolom D: **Jabatan**
4. Isi datanya di baris ke-2 dan seterusnya. (Pastikan ada yang menjabat 'Wali Kelas', 'Ketua Kelas', dan 'Wakil Ketua')
5. Perhatikan URL Spreadsheet kamu di atas browser. Bentuknya akan seperti ini:
   `https://docs.google.com/spreadsheets/d/1ABC123xyz_ID_KAMU_DISINI/edit`
   Copy teks panjang yang berada setelah `/d/` dan sebelum `/edit`. Itu adalah **SPREADSHEET_ID** kamu.

## 2. Buat AppScript
1. Di Google Sheets yang baru kamu buat, klik menu **Ekstensi** > **Apps Script**.
2. Akan terbuka tab baru. Hapus semua kode yang ada di `Code.gs`.
3. Buka file `Code.gs` yang ada di dalam folder proyek web ini, lalu copy seluruh isinya, dan paste ke dalam Apps Script.
4. Ganti teks `'GANTI_DENGAN_ID_SPREADSHEET_KAMU'` di baris kedua dengan **SPREADSHEET_ID** yang kamu copy tadi.
5. Klik ikon **Save** (simpan) atau tekan `Ctrl+S`.

## 3. Deploy AppScript (Publikasikan)
1. Di kanan atas halaman Apps Script, klik tombol **Terapkan** (Deploy) > **Deployment Baru** (New Deployment).
2. Di sebelah teks "Pilih jenis", klik ikon gerigi ⚙️ dan pilih **Aplikasi Web** (Web app).
3. Isi deskripsi bebas (misal: "Versi 1").
4. Di bagian **Akses** (Who has access), pastikan pilih **Siapa saja** (Anyone).
5. Klik **Terapkan** (Deploy).
6. Akan muncul permintaan izin (Authorize access), ikuti langkahnya (klik akun email kamu, klik Advanced/Lanjutan, Go to project (unsafe)).
7. Setelah selesai, kamu akan mendapatkan **URL Aplikasi Web** (Web app URL). Copy URL tersebut.

## 4. Hubungkan ke Website
1. Buka file `script.js` di editor kode kamu.
2. Temukan baris paling atas: `const APPSCRIPT_URL = '';`
3. Masukkan URL yang kamu copy di dalam tanda kutip tunggal, contohnya:
   `const APPSCRIPT_URL = 'https://script.google.com/macros/s/AKfycbxyz.../exec';`
4. Selesai! Buka file `index.html` di browser dan website kamu sekarang sudah mengambil data langsung dari Google Sheets.
