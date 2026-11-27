/* Konfigurasi sambungan ke Supabase.
   Isi kedua nilai di bawah dengan milik proyek Anda:
   Supabase Dashboard > Project Settings > Data API
     - Project URL      -> SUPABASE_URL
     - anon public key   -> SUPABASE_ANON_KEY

   Kunci anon memang ikut terkirim ke peramban dan bersifat publik.
   Pengamanan data bersandar pada kebijakan RLS di supabase/schema.sql,
   bukan pada kerahasiaan kunci ini. Jangan pernah menaruh service_role
   key di berkas ini. */
window.LMS_CONFIG = {
  SUPABASE_URL: 'GANTI_DENGAN_URL_PROYEK',       // contoh: https://abcdefghijkl.supabase.co
  SUPABASE_ANON_KEY: 'GANTI_DENGAN_ANON_KEY'
};
