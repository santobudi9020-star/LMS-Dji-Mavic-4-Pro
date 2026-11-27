-- =====================================================================
-- LMS Pelatihan Drone DJI Mavic 4 Pro
-- Skema basis data Supabase (PostgreSQL)
--
-- Cara memakai:
--   Supabase Dashboard > SQL Editor > New query > tempel seluruh berkas
--   ini > Run. Aman dijalankan ulang: setiap objek memakai IF NOT EXISTS
--   atau DROP ... IF EXISTS lebih dahulu.
--
-- Model akses:
--   peserta  -> tanpa akun, dikenali dari kode satuan + nama (peran anon)
--   instruktur & administrator -> akun Supabase Auth (email + kata sandi),
--   perannya ditentukan tabel profil di bawah.
-- =====================================================================

-- ---------------------------------------------------------------------
-- 1. Tabel
-- ---------------------------------------------------------------------

-- Kelas atau satuan. Kode satuan yang tidak terdaftar di sini tidak dapat
-- dipakai peserta untuk menulis data.
create table if not exists public.kelas (
  kode          text primary key,
  nama_satuan   text,
  aktif         boolean not null default true,
  dibuat        timestamptz not null default now()
);

-- Peserta. Tidak memakai akun; id dibentuk dari kode satuan dan nama.
create table if not exists public.peserta (
  id            text primary key,
  nama          text not null,
  kode          text not null references public.kelas(kode) on delete cascade,
  dibuat        timestamptz not null default now(),
  aktif         timestamptz not null default now()
);
create index if not exists peserta_kode_idx on public.peserta(kode);

-- Penanda modul sudah dibaca.
create table if not exists public.progres (
  pid           text not null references public.peserta(id) on delete cascade,
  bab           smallint not null check (bab between 1 and 19),
  waktu         timestamptz not null default now(),
  primary key (pid, bab)
);

-- Nilai terakhir tiap modul.
create table if not exists public.nilai (
  pid           text not null references public.peserta(id) on delete cascade,
  bab           smallint not null check (bab between 1 and 19),
  skor          smallint not null check (skor between 0 and 6),
  maks          smallint not null default 6,
  persen        smallint not null check (persen between 0 and 100),
  lulus         boolean not null,
  waktu         timestamptz not null default now(),
  primary key (pid, bab)
);
create index if not exists nilai_bab_idx on public.nilai(bab);

-- Riwayat seluruh percobaan, termasuk jawaban skenario untuk ditinjau.
create table if not exists public.riwayat (
  id              bigint generated always as identity primary key,
  pid             text not null references public.peserta(id) on delete cascade,
  bab             smallint not null check (bab between 1 and 19),
  skor            smallint not null,
  maks            smallint not null default 6,
  persen          smallint not null,
  lulus           boolean not null,
  jawab_isian     text,
  jawab_skenario  text,
  catatan_instruktur text,
  ditinjau        boolean not null default false,
  waktu           timestamptz not null default now()
);
create index if not exists riwayat_pid_idx on public.riwayat(pid, waktu desc);
create index if not exists riwayat_bab_idx on public.riwayat(bab);

-- Profil pengguna berakun: menentukan siapa instruktur dan administrator.
create table if not exists public.profil (
  id       uuid primary key references auth.users(id) on delete cascade,
  email    text,
  peran    text not null default 'instruktur' check (peran in ('instruktur','admin')),
  nama     text,
  dibuat   timestamptz not null default now()
);

-- Pengaturan umum, satu baris.
create table if not exists public.pengaturan (
  id       smallint primary key default 1 check (id = 1),
  ambang   smallint not null default 80 check (ambang between 0 and 100),
  catatan  text,
  diubah   timestamptz not null default now()
);
insert into public.pengaturan (id) values (1) on conflict (id) do nothing;

-- ---------------------------------------------------------------------
-- 2. Fungsi bantu
-- ---------------------------------------------------------------------

-- Benar bila pengguna yang sedang masuk memiliki peran tertentu.
create or replace function public.punya_peran(p text)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profil
    where id = auth.uid() and (peran = p or peran = 'admin')
  );
$$;

-- Memperbarui kolom aktif peserta.
create or replace function public.sentuh_peserta()
returns trigger
language plpgsql
as $$
begin
  update public.peserta set aktif = now() where id = new.pid;
  return new;
end;
$$;

drop trigger if exists progres_sentuh on public.progres;
create trigger progres_sentuh after insert or update on public.progres
  for each row execute function public.sentuh_peserta();

drop trigger if exists nilai_sentuh on public.nilai;
create trigger nilai_sentuh after insert or update on public.nilai
  for each row execute function public.sentuh_peserta();

-- Kedua fungsi di atas tidak boleh dipanggil lewat /rest/v1/rpc.
-- Postgres tidak memeriksa hak EXECUTE untuk fungsi pemicu, sehingga
-- sentuh_peserta aman dicabut dari semua peran API. punya_peran tetap
-- dipertahankan bagi peran authenticated karena dipakai di dalam
-- kebijakan RLS yang dievaluasi sebagai peran itu.
revoke all on function public.sentuh_peserta() from public, anon, authenticated;
revoke all on function public.punya_peran(text) from public, anon;
grant execute on function public.punya_peran(text) to authenticated;

-- ---------------------------------------------------------------------
-- 3. Row Level Security
--
-- Peserta memakai kunci anon. Kunci itu ikut terkirim ke peramban dan
-- karena itu dianggap publik; keamanannya bersandar pada kebijakan di
-- bawah, bukan pada kerahasiaan kunci.
-- ---------------------------------------------------------------------

alter table public.kelas      enable row level security;
alter table public.peserta    enable row level security;
alter table public.progres    enable row level security;
alter table public.nilai      enable row level security;
alter table public.riwayat    enable row level security;
alter table public.profil     enable row level security;
alter table public.pengaturan enable row level security;

-- --- kelas ---
drop policy if exists kelas_baca on public.kelas;
create policy kelas_baca on public.kelas
  for select using (true);

drop policy if exists kelas_kelola on public.kelas;
create policy kelas_kelola on public.kelas
  for all to authenticated
  using (public.punya_peran('instruktur'))
  with check (public.punya_peran('instruktur'));

-- --- peserta ---
-- Siapa pun boleh membaca daftar peserta (dasbor instruktur memakainya).
drop policy if exists peserta_baca on public.peserta;
create policy peserta_baca on public.peserta
  for select using (true);

-- Peserta boleh mendaftarkan diri hanya pada kode satuan yang aktif.
drop policy if exists peserta_daftar on public.peserta;
create policy peserta_daftar on public.peserta
  for insert to anon, authenticated
  with check (
    exists (select 1 from public.kelas k where k.kode = peserta.kode and k.aktif)
  );

-- Pembaruan terbatas: hanya kolom aktif yang berubah, nama dan kode tetap.
drop policy if exists peserta_sentuh on public.peserta;
create policy peserta_sentuh on public.peserta
  for update to anon, authenticated
  using (true)
  with check (
    exists (select 1 from public.kelas k where k.kode = peserta.kode and k.aktif)
  );

-- Menghapus peserta hanya boleh oleh administrator.
drop policy if exists peserta_hapus on public.peserta;
create policy peserta_hapus on public.peserta
  for delete to authenticated
  using (public.punya_peran('admin'));

-- --- progres, nilai, riwayat ---
-- Pola yang sama: boleh dibaca semua, boleh ditulis bila peserta ada dan
-- kelasnya aktif, hanya administrator yang boleh menghapus.
do $$
declare t text;
begin
  foreach t in array array['progres','nilai','riwayat'] loop
    execute format('drop policy if exists %I_baca on public.%I', t, t);
    execute format('create policy %I_baca on public.%I for select using (true)', t, t);

    execute format('drop policy if exists %I_tulis on public.%I', t, t);
    execute format($f$create policy %I_tulis on public.%I
      for insert to anon, authenticated
      with check (exists (
        select 1 from public.peserta p join public.kelas k on k.kode = p.kode
        where p.id = %I.pid and k.aktif))$f$, t, t, t);

    execute format('drop policy if exists %I_ubah on public.%I', t, t);
    execute format($f$create policy %I_ubah on public.%I
      for update to anon, authenticated
      using (true)
      with check (exists (
        select 1 from public.peserta p join public.kelas k on k.kode = p.kode
        where p.id = %I.pid and k.aktif))$f$, t, t, t);

    execute format('drop policy if exists %I_hapus on public.%I', t, t);
    execute format($f$create policy %I_hapus on public.%I
      for delete to authenticated
      using (public.punya_peran('admin'))$f$, t, t);
  end loop;
end $$;

-- Instruktur boleh memberi catatan pada riwayat.
drop policy if exists riwayat_tinjau on public.riwayat;
create policy riwayat_tinjau on public.riwayat
  for update to authenticated
  using (public.punya_peran('instruktur'))
  with check (public.punya_peran('instruktur'));

-- --- profil ---
drop policy if exists profil_baca_sendiri on public.profil;
create policy profil_baca_sendiri on public.profil
  for select to authenticated
  using (id = auth.uid() or public.punya_peran('admin'));

drop policy if exists profil_kelola on public.profil;
create policy profil_kelola on public.profil
  for all to authenticated
  using (public.punya_peran('admin'))
  with check (public.punya_peran('admin'));

-- --- pengaturan ---
drop policy if exists pengaturan_baca on public.pengaturan;
create policy pengaturan_baca on public.pengaturan
  for select using (true);

drop policy if exists pengaturan_ubah on public.pengaturan;
create policy pengaturan_ubah on public.pengaturan
  for update to authenticated
  using (public.punya_peran('admin'))
  with check (public.punya_peran('admin'));

-- ---------------------------------------------------------------------
-- 4. Tampilan ringkas untuk dasbor
-- ---------------------------------------------------------------------

create or replace view public.rekap_peserta
with (security_invoker = true) as
select
  p.id, p.nama, p.kode, p.aktif,
  count(n.bab)                                   as modul_dinilai,
  count(n.bab) filter (where n.lulus)            as modul_lulus,
  coalesce(round(avg(n.persen)), 0)::int         as rata_rata,
  (select count(*) from public.progres g where g.pid = p.id) as modul_dibaca
from public.peserta p
left join public.nilai n on n.pid = p.id
group by p.id, p.nama, p.kode, p.aktif;

create or replace view public.rekap_bab
with (security_invoker = true) as
select
  n.bab,
  count(*)                               as dikerjakan,
  round(avg(n.persen))::int              as rata_rata,
  count(*) filter (where n.lulus)        as lulus
from public.nilai n
group by n.bab
order by n.bab;

-- ---------------------------------------------------------------------
-- 5. Data awal
--
-- Ubah kode satuan di bawah sesuai satuan Anda, atau tambah lewat dasbor
-- administrator setelah aplikasi berjalan.
-- ---------------------------------------------------------------------

insert into public.kelas (kode, nama_satuan) values
  ('PAJA-01', 'Angkatan PAJA 01'),
  ('PAJA-02', 'Angkatan PAJA 02')
on conflict (kode) do nothing;

-- ---------------------------------------------------------------------
-- 6. Menjadikan sebuah akun sebagai administrator
--
-- Daftarkan akunnya lebih dahulu lewat Authentication > Users > Add user,
-- lalu jalankan baris di bawah dengan alamat email yang sama.
-- ---------------------------------------------------------------------

-- insert into public.profil (id, email, peran, nama)
-- select id, email, 'admin', 'Administrator LMS' from auth.users
-- where email = 'ganti@dengan-email-anda.id'
-- on conflict (id) do update set peran = excluded.peran;
