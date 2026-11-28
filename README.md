# LMS-Dji-Mavic-4-Pro

Modul pelatihan untuk perwira muda tentang drone DJI Mavic 4 Pro.

Sistem pembelajaran mandiri 19 modul, disusun dari buku *Modul Mandiri Pengoperasian Drone Mavic 4 Pro*. Berjalan sebagai situs statis di Vercel dengan basis data Supabase.

Tiga peran: **peserta** (nama + kode satuan, tanpa akun), **instruktur**, dan **administrator** (email + kata sandi lewat Supabase Auth).

---

## Isi proyek

| Berkas | Isi |
| --- | --- |
| `index.html` | Kerangka halaman |
| `styles.css` | Seluruh gaya tampilan, termasuk mode gelap |
| `app.js` | Logika aplikasi, penilaian, dan lapisan data |
| `modul.js` | Materi dan soal 19 modul |
| `logo.png`, `favicon.png` | Logo Gugus Keamanan Laut untuk header dan halaman masuk |
| `video/` | Film ringkasan 4 menit 44 detik, situs terpisah. Deploy sebagai project Vercel kedua dengan **Root Directory** `video`. Alamat terbitnya https://film-drone-mavic4.vercel.app, terpasang pada konstanta `FILM` di `app.js` |
| `config.js` | URL dan kunci anon Supabase. **Wajib diisi** |
| `supabase/schema.sql` | Tabel, kebijakan RLS, tampilan rekap, data awal |
| `vercel.json` | Pengaturan header dan cache |

Tanpa kerangka kerja, tanpa `npm install`, tanpa langkah build. Supabase dipanggil langsung lewat REST dengan `fetch` bawaan peramban.

---

## Langkah pemasangan

### 1. Buat proyek Supabase

1. Masuk ke [supabase.com](https://supabase.com) dan buat proyek baru pada paket gratis.
2. Pilih wilayah terdekat, misalnya Singapore.
3. Catat kata sandi basis data yang Anda tentukan.

### 2. Jalankan skema

1. Buka **SQL Editor** → **New query**.
2. Tempel seluruh isi `supabase/schema.sql`, lalu tekan **Run**.
3. Skrip ini aman dijalankan ulang bila sewaktu-waktu perlu diperbarui.

Setelah selesai, tabel `kelas`, `peserta`, `progres`, `nilai`, `riwayat`, `profil`, dan `pengaturan` sudah terbentuk beserta kebijakan RLS-nya. Satu kode satuan awal, `GKL-I` (Guskamla Koarmada I), ikut dibuat.

### 3. Isi `config.js`

Buka **Project Settings → Data API**, salin dua nilai berikut ke `config.js`:

```js
window.LMS_CONFIG = {
  SUPABASE_URL: 'https://xxxxxxxxxxxx.supabase.co',
  SUPABASE_ANON_KEY: 'eyJhbGciOi...'
};
```

Kunci **anon** memang ikut terkirim ke peramban dan bersifat publik. Keamanan data bersandar pada kebijakan RLS, bukan pada kerahasiaan kunci. **Jangan pernah** menaruh `service_role` key di berkas ini.

### 4. Buat akun instruktur dan administrator

1. **Authentication → Users → Add user**, isi email dan kata sandi, centang *Auto Confirm User*.
2. Kembali ke **SQL Editor**, jalankan:

```sql
insert into public.profil (id, email, peran, nama)
select id, email, 'admin', 'Administrator LMS' from auth.users
where email = 'ganti@dengan-email-anda.id'
on conflict (id) do update set peran = excluded.peran;
```

Ganti `'admin'` menjadi `'instruktur'` untuk akun instruktur. Akun tanpa baris di tabel `profil` tidak dapat masuk ke dasbor.

### 5. Deploy ke Vercel

**Cara A, lewat GitHub (disarankan).**

1. Dorong proyek ini ke repositori GitHub.
2. Di [vercel.com](https://vercel.com) pilih **Add New → Project**, impor repositori itu.
3. Framework Preset: **Other**. Build Command dan Output Directory dikosongkan.
4. Tekan **Deploy**. Setiap `git push` berikutnya otomatis ter-deploy ulang.

**Cara B, lewat CLI.**

```bash
npx vercel          # pratinjau
npx vercel --prod   # produksi
```

---

## Setelah berjalan

1. Buka tautan Vercel, pilih tab **Instruktur / Admin**, masuk dengan akun yang tadi dibuat.
2. Di dasbor administrator, tambahkan kode satuan sesuai kelompok Anda.
3. Bagikan tautan dan kode satuan kepada peserta.
4. Pastikan satu peserta percobaan muncul di dasbor instruktur sebelum kelas dimulai.

Pojok kanan atas layar menunjukkan **Supabase** bila sambungan berhasil, atau **Data lokal** bila `config.js` belum diisi atau proyek tidak terjangkau. Pada keadaan *Data lokal* aplikasi tetap berjalan penuh, tetapi data hanya tersimpan di peramban perangkat itu dan tidak muncul di dasbor instruktur.

---

## Batas yang perlu diketahui

**Peserta tidak memakai akun.** Identitasnya terbentuk dari kode satuan dan nama. Kebijakan RLS memastikan penulisan hanya dapat dilakukan pada kode satuan yang terdaftar dan aktif, serta melarang penghapusan oleh peran anon. Namun siapa pun yang memiliki tautan dan kode satuan dapat mendaftarkan nama apa pun. Sistem ini tepat untuk latihan dan pemantauan kemajuan, bukan untuk ujian resmi tanpa pengawasan. Bila penilaian resmi diperlukan, ubah peserta menjadi pengguna Supabase Auth dan perketat kebijakan `peserta`, `progres`, `nilai`, serta `riwayat` menjadi `auth.uid()`.

**Penilaian skenario bersifat bantu.** Soal pilihan ganda dan isian singkat dinilai tepat. Analisis skenario dinilai dari cakupan kata kunci; jawaban benar dengan istilah lain bisa memperoleh poin lebih rendah. Karena itu jawabannya ditampilkan utuh di dasbor instruktur, lengkap dengan tombol **Tandai sudah ditinjau** dan kolom catatan.

**Kelulusan modul bukan uji kompetensi.** Bab 19 buku mensyaratkan uji teori dan uji praktik dengan rubrik yang diisi pelatih. LMS menyiapkan sisi teorinya saja.

---

## Mengubah materi

Seluruh materi dan soal berada di `modul.js`, satu objek per bab:

```js
{
  bab: 1, bagian: 'A', judul: '…', inti: '…',
  tujuan: [ … ], poin: [ … ],
  tabel: { judul, kolom, baris },
  visual: { tipe, label },
  kuis: {
    pg: [ { t, opsi, benar, alasan } ],
    isian: [ { t, jawab, alasan } ],
    skenario: [ { t, kunci, model } ]
  }
}
```

`visual.tipe` memilih salah satu dari tujuh bentuk gambar: `pesawat`, `remote`, `daftar`, `alur`, `ruang`, `bingkai`, `tangga`. Ambang kelulusan diatur pada konstanta `AMBANG` di `app.js`, bawaannya 80 persen mengikuti usulan Bab 19 buku.

Setiap perubahan materi sebaiknya tetap bersumber dari buku, agar tidak ada spesifikasi atau prosedur yang menyimpang dari manual pabrikan dan peraturan yang dirujuk.
