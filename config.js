/* Konfigurasi sambungan ke Supabase.

   Proyek: lms-drone-mavic4 (wilayah Singapura, ap-southeast-1)

   Kunci anon memang ikut terkirim ke peramban dan bersifat publik.
   Pengamanan data bersandar pada kebijakan RLS di supabase/schema.sql,
   bukan pada kerahasiaan kunci ini. Jangan pernah menaruh service_role
   key di berkas ini. */
window.LMS_CONFIG = {
  SUPABASE_URL: 'https://qgelzehrcgtpdftbdzqk.supabase.co',
  SUPABASE_ANON_KEY: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InFnZWx6ZWhyY2d0cGRmdGJkenFrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU4MDIzMzEsImV4cCI6MjExMTM3ODMzMX0.fqZ2SWirpC73X37_D6gNWUeHX_JkEonCDKxXWj1KdJM'
};
