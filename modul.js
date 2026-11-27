/* Materi dan soal 19 modul LMS Drone Mavic 4 Pro.
   Seluruh isi diambil dari buku "Modul Mandiri Pengoperasian Drone Mavic 4 Pro".
   Tidak ada spesifikasi, prosedur, atau ketentuan yang ditambahkan di luar buku. */
window.MODUL = [
{
  bab:1, bagian:'A', judul:'Keselamatan, Aturan Terbang, dan Keamanan Data',
  inti:'Jangan terbang sebelum ada izin satuan dan lokasi dinyatakan boleh.',
  tujuan:[
    'Menyebut batas tinggi dan syarat ruang udara yang berlaku bagi drone sipil.',
    'Menjelaskan larangan penggunaan militer yang tercantum dalam manual pabrikan.',
    'Menerapkan ketentuan keamanan data dan privasi satuan.'],
  poin:[
    'Mavic 4 Pro adalah drone sipil. Manual pabrikan bagian 2.3 melarang penggunaan untuk operasi militer, mata-mata, atau penyelidikan tanpa izin.',
    'Suhu kerja −10 sampai 40 °C dinyatakan manual tidak memenuhi standar kelas militer.',
    'PM 37 Tahun 2020: di ruang udara tidak dikendalikan, terbang sampai 120 m (400 kaki) tidak memerlukan persetujuan Direktur Jenderal Perhubungan Udara. Di atas itu perlu persetujuan.',
    'Pengoperasian di KKOP, kawasan keselamatan operasi penerbangan di sekitar bandara, memerlukan persetujuan.',
    'Utamakan VLOS: drone selalu terlihat langsung tanpa alat bantu.',
    'Tanpa sambungan atau tanpa masuk akun di aplikasi, tinggi dibatasi 30 m dan jarak 50 m.',
    'Sistem GEO milik DJI membatasi terbang di zona sensitif, termasuk fasilitas militer, dan tidak menggantikan hukum setempat.',
    'Data terbang tersimpan otomatis di perekam internal pesawat; foto dan video di microSD atau memori internal.'],
  tabel:{judul:'Zona GEO dan perilakunya', kolom:['Jenis zona','Warna','Perilaku'], baris:[
    ['Restricted (terlarang)','Merah','Tidak dapat lepas landas atau masuk'],
    ['Authorization (perlu otorisasi)','Biru','Dibatasi sampai dibuka resmi'],
    ['Altitude (batas tinggi)','Abu-abu','Boleh dengan tinggi terbatas'],
    ['Enhanced Warning','Lihat peta','Perlu konfirmasi pengguna'],
    ['Warning','Lihat peta','Muncul pesan peringatan']]},
  visual:{tipe:'ruang', label:['120 m tanpa persetujuan','KKOP perlu persetujuan','VLOS: selalu terlihat']},
  kuis:{
    pg:[
      {t:'Berapa batas tinggi tanpa persetujuan di ruang udara tidak dikendalikan menurut PM 37 Tahun 2020?',
       opsi:['60 meter','120 meter','150 meter','400 meter'],benar:1,
       alasan:'PM 37/2020 menetapkan 120 m (400 kaki). Di atas itu perlu persetujuan Direktur Jenderal Perhubungan Udara.'},
      {t:'Apa yang dinyatakan manual pabrikan tentang penggunaan Mavic 4 Pro untuk operasi militer?',
       opsi:['Diizinkan bila ada perintah satuan','Diizinkan pada mode tertentu','Dilarang','Tidak diatur sama sekali'],benar:2,
       alasan:'Manual bagian 2.3 melarang penggunaan untuk operasi militer, mata-mata, atau penyelidikan tanpa izin. Dasar penggunaan dinas harus dipastikan komandan.'},
      {t:'Berapa batas tinggi dan jarak bila operator belum tersambung atau belum masuk akun di aplikasi?',
       opsi:['30 m dan 50 m','50 m dan 100 m','120 m dan 500 m','Tidak dibatasi'],benar:0,
       alasan:'Tanpa sambungan atau tanpa masuk akun, tinggi dibatasi 30 m dan jarak 50 m.'}],
    isian:[
      {t:'Warna apa yang dipakai aplikasi untuk zona GEO terlarang (restricted)?',
       jawab:['merah'],alasan:'Zona restricted ditandai merah dan drone tidak dapat lepas landas atau masuk ke dalamnya.'}],
    skenario:[
      {t:'Komandan meminta drone satuan dipakai mendata sebuah lokasi minggu depan. Lokasi berada sekitar 3 km dari bandar udara dan ketinggian yang diminta 150 meter. Apa yang Anda sampaikan sebelum rencana itu dijalankan?',
       kunci:['kkop','persetujuan','120','izin'],
       model:'Lokasi berada di KKOP sehingga memerlukan persetujuan, dan ketinggian 150 m melampaui batas 120 m yang bebas persetujuan menurut PM 37/2020 sehingga juga memerlukan persetujuan Direktur Jenderal Perhubungan Udara. Sampaikan bahwa penerbangan belum boleh dijalankan sebelum kedua izin itu ada, dan dasar penggunaan drone oleh satuan dipastikan lebih dahulu oleh komandan bersama pejabat hukum.'}]}
},
{
  bab:2, bagian:'A', judul:'Mengenal Pesawat dan Spesifikasi',
  inti:'Kenali setiap bagian sebelum menyalakan daya.',
  tujuan:[
    'Menunjuk bagian utama pesawat beserta fungsinya.',
    'Menyebut spesifikasi pokok yang memengaruhi keputusan terbang.',
    'Membedakan angka kondisi uji dari angka yang dapat diharapkan di lapangan.'],
  poin:[
    'Bagian utama menurut manual: Forward-Facing LiDAR, Omnidirectional Vision System, Gimbal and Camera, Auxiliary Light, 3D Infrared Sensing System, Battery Buckles, Front LEDs, Landing Gears, Aircraft Status Indicators, Motors, Propellers, Intelligent Flight Battery, Power Button, Battery Level LEDs, USB-C Port, dan microSD Card Slot.',
    'Berat lepas landas sekitar 1.063 g; waktu terbang maksimum 51 menit pada kondisi uji tanpa angin; waktu melayang maksimum 45 menit.',
    'Tahan angin maksimum 12 m/detik. Kecepatan datar maksimum 25 m/detik pada mode Sport tanpa angin.',
    'Suhu kerja −10 sampai 40 °C. Drone tidak tahan air.',
    'Navigasi satelit memakai GPS, Galileo, dan BeiDou. Memori internal 64 GB atau 512 GB pada paket Creator Combo.',
    'Sensor depan, belakang, dan samping efektif sampai kecepatan 18 m/detik; sensor atas sampai 6 m/detik.',
    'Tiga kamera: Hasselblad utama 100 MP setara 28 mm, Medium Tele 48 MP setara 70 mm, dan Tele 50 MP setara 168 mm.',
    'Baterai Intelligent Flight Battery sekitar 95 Wh, 6.654 mAh, berat sekitar 331 g.'],
  tabel:{judul:'Spesifikasi pokok', kolom:['Parameter','Nilai'], baris:[
    ['Berat lepas landas','sekitar 1.063 g'],
    ['Waktu terbang maksimum','51 menit (kondisi uji, tanpa angin)'],
    ['Tahan angin maksimum','12 m/detik'],
    ['Naik/turun maksimum','Sport 10 m/detik; Normal dan Cine 6 m/detik'],
    ['Suhu kerja','−10 sampai 40 °C'],
    ['Tahan air','Tidak']]},
  catatan:'Angka kinerja pabrikan diperoleh pada kondisi uji. Waktu terbang di lapangan lebih pendek, jadi rencanakan dengan cadangan.',
  visual:{tipe:'pesawat', label:['LiDAR depan','Sensor segala arah','Gimbal tiga kamera','Baterai pintar','Kartu memori']},
  kuis:{
    pg:[
      {t:'Berapa kecepatan angin maksimum yang dinyatakan dapat ditahan pesawat?',
       opsi:['8 m/detik','10 m/detik','12 m/detik','18 m/detik'],benar:2,
       alasan:'Tahan angin maksimum yang dinyatakan adalah 12 m/detik, dan itu batas kemampuan pesawat, bukan target latihan.'},
      {t:'Apakah Mavic 4 Pro kedap air?',
       opsi:['Ya, sampai kedalaman tertentu','Ya, tahan hujan ringan','Tidak','Hanya bagian baterainya'],benar:2,
       alasan:'Spesifikasi menyatakan drone tidak tahan air. Bila terkena hujan, segera mendarat dan keringkan seluruhnya sebelum dipakai lagi.'},
      {t:'Berapa suhu kerja drone menurut spesifikasi?',
       opsi:['0 sampai 35 °C','−10 sampai 40 °C','−20 sampai 50 °C','5 sampai 40 °C'],benar:1,
       alasan:'Suhu kerja −10 sampai 40 °C. Manual menyatakan rentang ini tidak memenuhi standar kelas militer.'}],
    isian:[
      {t:'Berapa berat lepas landas Mavic 4 Pro dalam gram?',
       jawab:['1063','1.063','1063 g','1.063 g','sekitar 1063','sekitar 1.063'],
       alasan:'Berat lepas landas sekitar 1.063 g, sehingga masuk rentang yang diatur PKPS Bagian 107 untuk pesawat kecil tanpa awak sampai 25 kg.'}],
    skenario:[
      {t:'Pelatih meminta Anda merencanakan satu sesi latihan 40 menit terbang penuh dengan satu baterai, dengan alasan spesifikasi menyebut 51 menit. Bagaimana tanggapan Anda?',
       kunci:['kondisi uji','cadangan','lebih pendek','pengamatan'],
       model:'Angka 51 menit diperoleh pada kondisi uji tanpa angin, sehingga waktu terbang di lapangan lebih pendek. Rencana sebaiknya memakai data waktu terbang nyata yang diamati satuan, bukan angka pabrikan, dan menyisakan cadangan baterai. Satu baterai tidak cukup untuk 40 menit terbang penuh; siapkan baterai tambahan sesuai aturan latihan.'}]}
},
{
  bab:3, bagian:'A', judul:'Remote Control dan Fungsi Tombol',
  inti:'Remote yang dipakai adalah DJI RC 2 atau DJI RC Pro 2.',
  tujuan:[
    'Menyebut fungsi kendali utama pada remote.',
    'Membaca lampu status remote dan menindaklanjutinya.',
    'Menautkan remote ke pesawat sesuai prosedur manual.'],
  poin:[
    'Pause/RTH: tekan sekali agar drone mengerem dan melayang; tekan-tahan sampai berbunyi untuk RTH; tekan lagi untuk membatalkan.',
    'Pengaturan stik bawaan adalah Mode 2. Tersedia juga Mode 1 dan Mode 3; periksa mode yang aktif sebelum terbang.',
    'Saklar Flight Mode Switch memilih C (Cine), N (Normal), dan S (Sport).',
    'Tombol C1 dan C2 dapat diatur fungsinya lewat Control lalu Button Customization, dan fungsinya dicatat pada buku log.',
    'Menautkan remote: nyalakan keduanya, buka DJI Fly, pilih Control lalu Connect to Aircraft, tahan tombol daya drone lebih dari 4 detik, dan jaga jarak maksimal 0,5 m sampai lampu remote hijau tetap.',
    'Remote berbunyi saat ada kesalahan atau peringatan. Bunyi selama RTH dan peringatan baterai remote kritis tidak dapat dibatalkan.',
    'Layar sentuh remote tidak kedap air.',
    'Berlatihlah di DJI Simulator sebelum terbang pertama; aksesnya dari halaman utama DJI Fly pada remote yang mendukung.'],
  tabel:{judul:'Lampu status remote', kolom:['Lampu','Arti','Tindakan'], baris:[
    ['Hijau tetap','Terhubung ke drone','Lanjutkan'],
    ['Merah tetap','Terputus','Sambungkan ulang'],
    ['Merah kedip','Baterai drone lemah','Segera pulang'],
    ['Kuning kedip','Baterai remote lemah','Akhiri penerbangan'],
    ['Biru kedip','Sedang menautkan','Tunggu'],
    ['Sian kedip','Stik tidak di tengah','Periksa stik']]},
  visual:{tipe:'remote', label:['Stik kiri','Stik kanan','Pause / RTH','Saklar C · N · S','Roda gimbal','Tombol C1 dan C2']},
  kuis:{
    pg:[
      {t:'Apa akibat menekan tombol Pause/RTH satu kali?',
       opsi:['Drone langsung pulang','Drone mengerem dan melayang','Motor berhenti','Drone mendarat otomatis'],benar:1,
       alasan:'Tekan sekali: drone mengerem dan melayang. Tekan-tahan sampai berbunyi: RTH. Tekan lagi untuk membatalkan.'},
      {t:'Berapa jarak maksimum remote ke drone saat proses menautkan?',
       opsi:['0,5 meter','2 meter','5 meter','10 meter'],benar:0,
       alasan:'Jaga jarak remote dan drone maksimal 0,5 m sampai lampu remote menyala hijau tetap.'},
      {t:'Lampu remote menyala sian (biru kehijauan) berkedip. Apa artinya?',
       opsi:['Sedang menautkan','Baterai remote lemah','Stik tidak di tengah','Pembaruan firmware gagal'],benar:2,
       alasan:'Sian kedip berarti stik tidak berada di posisi tengah. Periksa stik sebelum melanjutkan.'}],
    isian:[
      {t:'Pada Mode 2, stik mana yang mengatur naik dan turun?',
       jawab:['kiri','stik kiri'],alasan:'Pada Mode 2 stik kiri mengatur naik-turun dan putaran, sedangkan stik kanan mengatur maju-mundur dan geser.'}],
    skenario:[
      {t:'Operator sebelumnya mengubah fungsi tombol C1 dan C2 tanpa memberi tahu siapa pun, dan Anda akan memakai remote itu untuk latihan hari ini. Apa yang Anda lakukan sebelum terbang?',
       kunci:['button customization','control','periksa','catat','buku log'],
       model:'Buka tampilan kamera DJI Fly, masuk ke pengaturan Control lalu Button Customization, periksa fungsi yang sedang terpasang pada C1 dan C2, sesuaikan dengan kebutuhan latihan, lalu catat fungsinya pada buku log agar operator berikutnya tahu. Periksa juga mode stik yang aktif sebelum terbang.'}]}
},
{
  bab:4, bagian:'A', judul:'Fitur Penerbangan, Sensor, dan Kamera',
  inti:'Setiap fitur punya syarat. Jika syarat tidak terpenuhi, terbangkan secara manual atau batalkan.',
  tujuan:[
    'Membedakan mode terbang dan risiko masing-masing.',
    'Menyebut kondisi yang membuat sensor tidak dapat diandalkan.',
    'Menjalankan mode terbang pintar dengan batas yang benar.'],
  poin:[
    'Mode Normal untuk sebagian besar penerbangan; Cine membatasi kecepatan dan disarankan modul ini untuk latihan.',
    'Mode Sport mematikan penghindar rintangan dan menuntut jarak rem minimal 30 m tanpa angin.',
    'Mode ATTI muncul bila posisi tidak dapat dikunci. Drone hanyut dan tidak bisa mengerem sendiri; segera mendarat.',
    'Obstacle Avoidance Action memiliki tiga pilihan: Bypass menghindar, Brake berhenti, dan Off mati.',
    'APAS merencanakan jalur menghindar pada mode Normal dan Cine. Opsi Nifty lebih gesit tetapi risiko tabrakan naik.',
    'Sistem pandang tidak tersedia saat terbang malam.',
    'ActiveTrack tidak dapat menghindari objek yang bergerak. Jarak mendatar dan tinggi maksimum 20 m untuk orang, serta 100 m untuk kendaraan atau perahu.',
    'Untuk keluar dari mode otomatis, siapkan jari pada tombol Pause.'],
  tabel:{judul:'Kondisi yang membuat sensor lemah', kolom:['Kondisi','Sebabnya'], baris:[
    ['Permukaan satu warna','Tidak ada pola untuk dikenali'],
    ['Air, kaca, cermin','Memantulkan atau tembus'],
    ['Pola berulang seperti ubin','Posisi sulit dibedakan'],
    ['Kabel dan ranting','Terlalu kecil'],
    ['Lebih gelap dari 0,1 lux atau lebih terang dari 40.000 lux','Di luar rentang kerja sensor pandang'],
    ['Cahaya di atas 20.000 lux','LiDAR tidak bekerja normal']]},
  visual:{tipe:'pesawat', label:['Bypass: menghindar','Brake: berhenti','Off: mati','Sport: sensor mati']},
  kuis:{
    pg:[
      {t:'Mode terbang apa yang mematikan penghindar rintangan?',
       opsi:['Normal','Cine','Sport','ATTI'],benar:2,
       alasan:'Pada mode Sport penghindar rintangan mati dan jarak rem minimal 30 m tanpa angin.'},
      {t:'Mode apa yang tidak dapat mengerem sendiri dan membuat drone hanyut?',
       opsi:['ATTI','Cine','Normal','Sport'],benar:0,
       alasan:'ATTI muncul bila posisi tidak dapat dikunci. Drone hanyut, tidak bisa mengerem sendiri, dan harus segera didaratkan.'},
      {t:'Berapa jarak mendatar maksimum ActiveTrack saat melacak orang?',
       opsi:['10 m','20 m','50 m','100 m'],benar:1,
       alasan:'Untuk orang, jarak mendatar dan tinggi maksimum adalah 20 m. Untuk kendaraan atau perahu 100 m.'}],
    isian:[
      {t:'Sebutkan satu benda yang sulit dideteksi sensor penghindar rintangan.',
       jawab:['kabel','ranting','kaca','air','cermin','tali layang-layang','layang-layang'],
       alasan:'Kabel, ranting, kaca, dan air termasuk yang sulit dideteksi. Sensor adalah alat bantu, bukan pengganti mata operator.'}],
    skenario:[
      {t:'Drone sedang melacak kendaraan dengan ActiveTrack di jalan desa. Kendaraan menjauh dan masuk ke barisan pohon. Apa tindakan Anda dan mengapa?',
       kunci:['pause','manual','ranting','tidak dapat menghindari'],
       model:'Tekan Pause. Saat melacak, drone tidak dapat menghindari objek yang bergerak, dan ranting adalah objek yang sulit terbaca sensor. Setelah drone mengerem dan melayang, lanjutkan penerbangan secara manual pada ketinggian aman.'}]}
},
{
  bab:5, bagian:'B', judul:'Prosedur Pra-Terbang',
  inti:'Lakukan seluruh daftar periksa sebelum setiap penerbangan.',
  tujuan:[
    'Menjalankan daftar periksa pra-terbang tanpa terlewat.',
    'Melakukan survei lokasi dan menetapkan tinggi RTH.',
    'Membaca lampu status pesawat sebelum motor berputar.'],
  poin:[
    'Lepas penutup penyimpanan dari gimbal dan baling-baling sebelum menyalakan.',
    'Buka lengan depan dahulu sebelum memasang atau melepas baterai agar LiDAR tidak rusak.',
    'Pastikan baterai terpasang sampai berbunyi klik, dan warna tanda baling-baling cocok dengan motor.',
    'Atur Obstacle Avoidance Action, Max Altitude, Max Distance, dan Auto RTH Altitude sebelum terbang.',
    'Tinggi RTH harus lebih tinggi daripada semua rintangan dan tetap sesuai batas hukum.',
    'Kalibrasi kompas dan IMU hanya dilakukan bila aplikasi atau lampu status meminta, atau saat gimbal melayang tidak wajar, dan dilakukan jauh dari benda logam.',
    'Lampu pesawat merah dan kuning bergantian berarti kompas perlu kalibrasi.',
    'Pengarahan sebelum terbang mencakup tujuan latihan, batas tinggi dan jarak, tinggi RTH, tempat pendaratan cadangan, tindakan bila baterai lemah atau sinyal hilang, serta kata perintah "BERHENTI".'],
  tabel:{judul:'Survei lokasi', kolom:['Yang diperiksa','Tindakan bila bermasalah'], baris:[
    ['Titik lepas landas datar dan bertekstur','Pindah titik'],
    ['Rintangan tinggi di sekitar','Naikkan tinggi RTH di atasnya'],
    ['Kabel melintang','Hindari area; gunakan RTH Preset'],
    ['Gangguan magnet dari gardu atau logam besar','Pindah lokasi'],
    ['Orang dan kendaraan','Tunda sampai area aman'],
    ['Tempat pendaratan cadangan','Tentukan sebelum terbang']]},
  catatan:'Contoh hitungan tinggi RTH dalam buku: pohon tertinggi 30 m ditambah cadangan 20 m menghasilkan 50 m. Angka cadangan itu usulan modul, bukan ketentuan pabrikan.',
  visual:{tipe:'daftar', label:['Pelindung dilepas','Baterai sampai klik','Baling-baling utuh','Daya penuh','Lensa dan sensor bersih','Batas dan tinggi RTH diatur']},
  kuis:{
    pg:[
      {t:'Lampu pesawat berkedip merah dan kuning bergantian. Apa artinya?',
       opsi:['Baterai sangat kritis','Kompas perlu kalibrasi','Sinyal remote hilang','Sistem pandang aktif'],benar:1,
       alasan:'Merah dan kuning bergantian berarti kompas perlu kalibrasi. Lakukan jauh dari benda logam dan sumber magnet.'},
      {t:'Mengapa lengan depan dibuka lebih dahulu sebelum memasang atau melepas baterai?',
       opsi:['Agar baterai tidak panas','Agar LiDAR tidak rusak','Agar motor tidak berputar','Agar antena tidak patah'],benar:1,
       alasan:'Manual meminta lengan depan dibuka dahulu agar LiDAR tidak rusak saat baterai dipasang atau dilepas.'},
      {t:'Kapan kalibrasi kompas dan IMU dilakukan?',
       opsi:['Setiap kali sebelum terbang','Setiap pergantian baterai','Hanya bila aplikasi atau lampu status meminta','Setiap bulan tanpa kecuali'],benar:2,
       alasan:'Kalibrasi dilakukan hanya bila aplikasi atau lampu status meminta, atau saat gimbal melayang tidak wajar.'}],
    isian:[
      {t:'Tinggi RTH harus lebih tinggi daripada apa?',
       jawab:['rintangan','rintangan tertinggi','semua rintangan','pohon','gedung'],
       alasan:'Tinggi RTH ditetapkan di atas rintangan tertinggi di area, dan tetap berada di bawah batas hukum yang berlaku.'}],
    skenario:[
      {t:'Lokasi latihan dikelilingi pohon setinggi kira-kira 25 meter dan ada satu tiang listrik 35 meter di sisi utara. Izin yang Anda pegang membatasi ketinggian 120 meter. Bagaimana Anda menetapkan tinggi RTH, dan apa lagi yang Anda periksa di lokasi itu?',
       kunci:['di atas','35','cadangan','kabel','preset','batas'],
       model:'Tinggi RTH ditetapkan di atas rintangan tertinggi, yaitu tiang 35 meter, ditambah cadangan yang ditetapkan pelatih, dan tetap di bawah batas izin 120 meter. Periksa juga apakah ada kabel melintang dari tiang itu; bila ada, hindari area tersebut dan gunakan RTH Preset agar drone memakai tinggi RTH yang diatur. Tentukan pula titik pendaratan cadangan sebelum terbang.'}]}
},
{
  bab:6, bagian:'B', judul:'Prosedur Terbang dan Pendaratan',
  inti:'Letakkan drone di area datar terbuka dengan bagian belakang menghadap pilot.',
  tujuan:[
    'Melakukan lepas landas dan pendaratan secara otomatis maupun manual.',
    'Menjalankan latihan dasar bertahap sesuai kartu latihan.',
    'Memantau penerbangan dan menerapkan ambang pulang.'],
  poin:[
    'Jangan lepas landas atau mendarat di telapak tangan.',
    'Lepas landas otomatis: ketuk ikon lepas landas lalu tekan-tahan tombol konfirmasi di layar.',
    'Lepas landas manual: tunggu pemeriksaan diri selesai, nyalakan motor dengan CSC, lalu dorong stik kiri ke atas perlahan.',
    'Home Point adalah titik pulang. Pastikan suara pemberitahuannya sudah terdengar sebelum menjauh.',
    'Landing Protection memeriksa permukaan; bila dinilai tidak layak, drone melayang menunggu keputusan pilot.',
    'Setelah mendarat, matikan drone dahulu, lalu remote. Jangan sentuh motor yang masih panas.',
    'Saat hidung drone menghadap pilot, gerak kiri-kanan terlihat terbalik. Gerakkan stik sedikit, amati arah, lalu lanjutkan. Bila bingung, tekan Pause.',
    'Pemantauan dilakukan berurutan: drone, lingkungan, lalu layar.'],
  tabel:{judul:'Ambang pulang (usulan modul)', kolom:['Sisa baterai','Tindakan'], baris:[
    ['40%','Akhiri manuver jauh, mulai mendekat'],
    ['30%','Pulang'],
    ['20%','Sudah harus dalam proses mendarat']]},
  catatan:'Ambang ini usulan modul, bukan angka pabrikan. Naikkan ambang saat angin kencang atau cuaca dingin, dan selalu ikuti peringatan baterai di aplikasi.',
  visual:{tipe:'alur', label:['Daftar periksa','Lepas landas','Melayang 3 m','Lintasan kotak','Pendaratan presisi','Matikan drone lalu remote']},
  kuis:{
    pg:[
      {t:'Setelah mendarat, mana yang dimatikan lebih dahulu?',
       opsi:['Remote','Drone','Keduanya bersamaan','Tidak ada ketentuan'],benar:1,
       alasan:'Matikan drone dahulu, lalu remote. Mematikan drone dengan benar juga membuat pengaturan kamera tersimpan.'},
      {t:'Berapa jarak rem minimum pada mode Sport tanpa angin untuk gerakan mendatar?',
       opsi:['10 m','20 m','30 m','50 m'],benar:2,
       alasan:'Gerakan mendatar pada mode Sport memerlukan jarak rem minimum 30 m tanpa angin. Naik atau turun memerlukan 10 m.'},
      {t:'Pada kartu latihan L10, standar lulus pendaratan presisi adalah mendarat di dalam lingkaran berdiameter berapa?',
       opsi:['0,5 m','1 m','2 m','5 m'],benar:1,
       alasan:'Kartu L10 menetapkan standar lulus usulan berupa pendaratan di dalam lingkaran 1 m.'}],
    isian:[
      {t:'Apa yang dilakukan pilot bila bingung menentukan arah saat hidung drone menghadap ke arahnya?',
       jawab:['pause','tekan pause','menekan pause','tombol pause'],
       alasan:'Tekan Pause; drone mengerem dan melayang. Lampu depan dan peta kecil membantu mengenali arah hadap.'}],
    skenario:[
      {t:'Pada latihan lintasan kotak, sisa baterai menunjukkan 32% sementara drone berada di sisi terjauh lintasan. Peserta ingin menyelesaikan satu sisi terakhir dahulu. Apa keputusan Anda sebagai pilot?',
       kunci:['pulang','30','tidak menunda','mendekat'],
       model:'Hentikan manuver dan mulai pulang. Ambang usulan modul adalah mulai mendekat pada 40% dan pulang pada 30%, dan sisa 32% berarti ambang pulang sudah di depan mata sementara drone berada di titik terjauh. Menyelesaikan satu sisi lagi termasuk pantangan "tanggung, sebentar lagi selesai". Naikkan ambang bila angin kencang.'}]}
},
{
  bab:7, bagian:'B', judul:'Prosedur Darurat',
  inti:'Tetap tenang, rem drone, lalu nilai situasi.',
  tujuan:[
    'Menyebut tiga pemicu RTH dan cara membatalkannya.',
    'Mengambil tindakan cepat yang benar pada kejadian darurat.',
    'Membedakan RTH Optimal, Preset, dan Dynamic Home Point.'],
  poin:[
    'RTH terpicu oleh tiga hal: perintah pilot, baterai lemah, atau sinyal hilang (Failsafe RTH).',
    'RTH Optimal memilih jalur dan tinggi terbaik bila lingkungan mendukung; Preset memakai tinggi RTH yang diatur dan dipilih bila ada kabel atau menara di jalur pulang.',
    'Dynamic Home Point membuat titik pulang mengikuti lokasi remote; drone kembali ke dekatnya lalu melayang dan pilot yang mendaratkan.',
    'Saat sinyal hilang: arahkan antena, jangan matikan remote, awasi drone, dan biarkan tindakan Signal Lost Action berjalan.',
    'Pendaratan paksa karena baterai tidak dapat dibatalkan; pilot hanya dapat menggeser drone mendatar dan mengatur kecepatan turun.',
    'Tinggi RTH tidak dapat diubah selama RTH berjalan, dan RTH tidak dapat dipicu saat pendaratan otomatis.',
    'Mematikan motor di udara menjatuhkan drone. Pengaturan bawaan Emergency Only hanya berlaku saat drone mendeteksi keadaan darurat.',
    'Pendaratan presisi mensyaratkan titik pulang direkam saat lepas landas dan drone naik tegak minimal 7 m sebelum bergerak mendatar.'],
  tabel:{judul:'Tindakan cepat', kolom:['Kejadian','Tindakan operator'], baris:[
    ['Peringatan baterai lemah','Konfirmasi RTH; jangan menunda'],
    ['Sinyal hilang','Arahkan antena, jangan matikan remote, awasi drone'],
    ['Mode ATTI','Lawan hanyutan dengan stik dan segera mendarat'],
    ['Rintangan di jalur pulang','Batalkan RTH, terbang manual'],
    ['Hujan','Segera mendarat, keringkan seluruhnya sebelum dipakai lagi'],
    ['Jatuh atau terbentur','Matikan, periksa semua bagian, jangan terbangkan bila rusak']]},
  visual:{tipe:'alur', label:['Tekan Pause','Nilai keadaan','Baterai lemah: pulang','Sinyal hilang: tetap di tempat','ATTI: segera mendarat']},
  kuis:{
    pg:[
      {t:'Manakah yang bukan pemicu RTH?',
       opsi:['Perintah pilot','Baterai lemah','Sinyal hilang','Gimbal melayang'],benar:3,
       alasan:'Tiga pemicu RTH adalah perintah pilot, baterai lemah, dan sinyal hilang. Gimbal melayang ditangani dengan kalibrasi IMU dan kompas.'},
      {t:'Berapa tinggi naik tegak minimum agar pendaratan presisi dapat bekerja?',
       opsi:['3 m','5 m','7 m','10 m'],benar:2,
       alasan:'Syaratnya drone naik tegak minimal 7 m sebelum bergerak mendatar, dan titik pulang direkam saat lepas landas serta tidak diubah.'},
      {t:'Mode RTH mana yang dipilih bila ada kabel atau menara di jalur pulang?',
       opsi:['Optimal','Preset','Dynamic Home Point','Tidak perlu RTH'],benar:1,
       alasan:'Preset memakai tinggi RTH yang sudah diatur, sehingga tepat dipilih bila ada kabel atau menara di jalur pulang.'}],
    isian:[
      {t:'Apa akibat mematikan motor saat drone berada di udara?',
       jawab:['jatuh','drone jatuh','terjatuh','drone terjatuh'],
       alasan:'Tindakan ini menjatuhkan drone. Pengaturan bawaan Emergency Only hanya berlaku saat drone mendeteksi keadaan darurat seperti tabrakan atau motor macet.'}],
    skenario:[
      {t:'Gambar di layar membeku lalu padam saat drone melewati punggung bukit. Rekan menyarankan Anda berjalan mendekat ke arah bukit untuk mencari sinyal. Apa yang Anda lakukan?',
       kunci:['tetap di tempat','antena','jangan matikan','signal lost','titik pulang'],
       model:'Tetap di tempat dan hadapkan antena ke posisi terakhir drone. Jangan mematikan remote dan beri waktu drone menjalankan Signal Lost Action yang sudah diatur; bila disetel RTH, drone kembali sesuai pengaturan RTH. Jangan berpindah tempat mencari sinyal, karena titik pulang berada di dekat posisi lepas landas kecuali Dynamic Home Point sedang aktif.'}]}
},
{
  bab:8, bagian:'B', judul:'Pasca-Terbang dan Perawatan',
  inti:'Penerbangan selesai setelah perangkat diperiksa, data diamankan, dan baterai ditangani.',
  tujuan:[
    'Menjalankan pemeriksaan dan pencatatan setelah terbang.',
    'Menangani baterai sesuai ketentuan suhu dan penyimpanan.',
    'Memindahkan data dengan cara yang diizinkan satuan.'],
  poin:[
    'Periksa drone, remote, gimbal, baterai, dan baling-baling setelah setiap penerbangan.',
    'Bersihkan lensa dan sensor dengan kain lembut tanpa alkohol.',
    'Jangan mencabut microSD saat sedang merekam.',
    'Tunggu baterai dingin sebelum mengisi. Isi pada suhu baterai 5–40 °C, ideal 22–28 °C.',
    'Empat lampu berkedip bersamaan saat mengisi berarti baterai rusak.',
    'Isi penuh minimal tiap 3 bulan. Sebelum diangkut, kosongkan sampai 30% atau kurang.',
    'Usia pakai yang dinyatakan 200 siklus; tidak disarankan dipakai lebih.',
    'Perbarui firmware lewat DJI Fly atau DJI Assistant 2, sekitar 10 menit, dan jangan mencabut kabel selama proses.'],
  tabel:{judul:'Lampu status hub pengisian', kolom:['Lampu','Arti'], baris:[
    ['Kuning tetap','Siaga'],
    ['Hijau berdenyut','Mengisi atau mengumpulkan daya'],
    ['Hijau tetap','Penuh, atau sedang memasok perangkat luar'],
    ['Kuning kedip','Suhu terlalu rendah atau tinggi'],
    ['Merah tetap','Kesalahan daya atau baterai']]},
  visual:{tipe:'daftar', label:['Periksa fisik','Bersihkan lensa','Pindahkan data','Pasang penutup','Catat penerbangan','Turunkan daya ke 30%']},
  kuis:{
    pg:[
      {t:'Berapa suhu ideal pengisian baterai?',
       opsi:['5–15 °C','15–22 °C','22–28 °C','30–40 °C'],benar:2,
       alasan:'Isi pada suhu baterai 5–40 °C dengan suhu ideal 22–28 °C. Tunggu baterai dingin sebelum mengisi.'},
      {t:'Berapa siklus usia pakai baterai yang dinyatakan?',
       opsi:['100 siklus','150 siklus','200 siklus','300 siklus'],benar:2,
       alasan:'Usia pakai yang dinyatakan 200 siklus. Baterai yang mencapai angka itu termasuk tanda perangkat harus ditarik dari pemakaian.'},
      {t:'Sampai berapa persen daya baterai diturunkan sebelum diangkut?',
       opsi:['10% atau kurang','30% atau kurang','50% atau kurang','Harus penuh'],benar:1,
       alasan:'Sebelum diangkut, kosongkan baterai sampai 30% atau kurang, dan ikuti aturan angkutan untuk baterai litium.'}],
    isian:[
      {t:'Bolehkah baterai diisi saat masih panas sesudah terbang? Jawab ya atau tidak.',
       jawab:['tidak','tidak boleh','no'],
       alasan:'Tunggu baterai dingin sebelum mengisi. Mengisi baterai panas tidak dianjurkan.'}],
    skenario:[
      {t:'Saat mengisi tiga baterai di hub, satu baterai menunjukkan empat lampu berkedip bersamaan. Apa arti tanda itu dan apa yang Anda lakukan terhadap baterai tersebut?',
       kunci:['rusak','tarik','tidak dipakai','laporkan'],
       model:'Empat lampu berkedip bersamaan saat mengisi berarti baterai rusak. Baterai itu ditarik dari pemakaian, tidak diterbangkan lagi, dan dilaporkan. Baterai bengkak, bocor, atau rusak termasuk tanda perangkat harus ditarik dari pemakaian, dan pembuangannya ke tempat daur ulang khusus setelah kosong.'}]}
},
{
  bab:9, bagian:'C', judul:'Operasi Siang Hari',
  inti:'Siang hari adalah waktu dasar untuk belajar, tetapi cahaya kuat, panas, dan angin tetap berbahaya.',
  tujuan:[
    'Mengenali tantangan khas operasi siang dan tindakannya.',
    'Menempatkan pilot dan pengamat pada posisi yang benar.',
    'Mengenali tanda cuaca memburuk dan menghentikan kegiatan tepat waktu.'],
  poin:[
    'Cahaya di atas 10.000 lux membuat FocusTrack, MasterShots, QuickShots, dan APAS kurang andal.',
    'Cahaya di atas 20.000 lux membuat LiDAR depan tidak bekerja normal.',
    'Angka 10.000 dan 20.000 lux mudah terlampaui di bawah sinar matahari langsung, jadi jangan menganggap fitur otomatis selalu bekerja.',
    'Suhu kerja maksimum 40 °C; lindungi perangkat dari terik.',
    'Angin siang membuat baterai cepat habis; pantau angin dan pulang lebih awal.',
    'Berdiri dengan matahari di belakang atau samping, dan jangan berjalan sambil menatap layar.',
    'Tetapkan seorang pengamat yang terus melihat drone dan langit.',
    'Manual melarang terbang bila jarak pandang di bawah 100 m; aturan sipil dapat mensyaratkan lebih jauh.'],
  tabel:{judul:'Prosedur siang hari', kolom:['Urutan','Kegiatan'], baris:[
    ['1','Periksa izin, cuaca, angin, dan zona'],
    ['2','Dirikan area lepas landas yang bersih'],
    ['3','Jalankan daftar periksa pra-terbang'],
    ['4','Mulai dalam mode Cine atau Normal'],
    ['5','Lepas landas dan melayang rendah untuk memeriksa kestabilan'],
    ['6','Jalankan rencana latihan; pantau baterai dan sinyal'],
    ['7','Pulang sebelum ambang baterai'],
    ['8','Mendarat, matikan, periksa suhu baterai, dan catat']]},
  visual:{tipe:'bingkai', label:['Silau: pakai pengamat','Panas: lindungi perangkat','Angin: pulang lebih awal']},
  kuis:{
    pg:[
      {t:'Pada tingkat cahaya berapa LiDAR depan dinyatakan tidak bekerja normal?',
       opsi:['Di atas 5.000 lux','Di atas 10.000 lux','Di atas 20.000 lux','Di atas 40.000 lux'],benar:2,
       alasan:'Cahaya di atas 20.000 lux membuat LiDAR depan tidak bekerja normal. Di atas 10.000 lux, fitur otomatis seperti APAS dan FocusTrack kurang andal.'},
      {t:'Berapa jarak pandang minimum menurut larangan dalam manual?',
       opsi:['50 m','100 m','500 m','4,8 km'],benar:1,
       alasan:'Manual melarang terbang bila jarak pandang di bawah 100 m. Aturan sipil dapat mensyaratkan lebih jauh, misalnya 4,8 km menurut bahan sosialisasi PKPS 107.'},
      {t:'Di mana sebaiknya pilot berdiri terhadap matahari?',
       opsi:['Menghadap matahari','Matahari di belakang atau samping','Tepat di bawah matahari','Tidak berpengaruh'],benar:1,
       alasan:'Berdiri dengan matahari di belakang atau samping agar drone tetap terlihat dan layar tetap terbaca.'}],
    isian:[
      {t:'Siapa yang ditugaskan terus melihat drone dan langit selama penerbangan?',
       jawab:['pengamat','visual observer','observer'],
       alasan:'Pengamat atau visual observer ditetapkan untuk terus melihat drone dan langit, terpisah dari pilot yang mengendalikan.'}],
    skenario:[
      {t:'Latihan siang berjalan satu jam. Bendera di tepi lapangan mulai bergerak keras, awan gelap menggumpal di arah barat, dan aplikasi menampilkan peringatan angin kuat. Rencana latihan masih tersisa dua lintasan. Apa keputusan Anda?',
       kunci:['hentikan','pulang','mendarat','tunda','cuaca'],
       model:'Hentikan latihan dan pulangkan drone sekarang, lalu mendarat. Bendera bergerak keras, awan gelap menggumpal, dan peringatan angin kuat di aplikasi adalah tanda cuaca memburuk. Angin juga membuat baterai lebih cepat habis sehingga kemampuan pulang menurun. Dua lintasan sisa dijadwalkan ulang, bukan dipaksakan.'}]}
},
{
  bab:10, bagian:'C', judul:'Operasi Malam Hari',
  inti:'Jangan terbang malam tanpa penilaian keselamatan dan persetujuan tertulis.',
  tujuan:[
    'Menyebut syarat aturan untuk operasi malam.',
    'Menyadari keterbatasan sensor dan mata saat gelap.',
    'Menjalankan persiapan siang untuk penerbangan malam.'],
  poin:[
    'PM 63 Tahun 2021 butir 107.29 mengatur pengoperasian drone sipil kecil pada siang hari. Ringkasan PM 37 Tahun 2020 menyebut operasi malam dimungkinkan setelah penilaian keselamatan dan persetujuan Direktur Jenderal Perhubungan Udara.',
    'Manual menyatakan sistem pandang tidak tersedia saat terbang malam; anggap tidak ada penghindaran otomatis.',
    'LiDAR depan memiliki rentang malam 0,5–25 m untuk benda berdaya pantul di atas 10%, hanya ke depan, dan tidak melihat kaca.',
    'Lampu bantu bawah menyala otomatis bila gelap pada tinggi di bawah 5 m; fungsinya membantu pendaratan, bukan menerangi area.',
    'FocusTrack dan otomatisasi lain kurang andal di bawah 5 lux.',
    'Adaptasi gelap penuh dapat memerlukan sampai 30 menit, dan cahaya terang selama satu detik atau lebih mengganggu adaptasi.',
    'Di tengah pandangan ada titik buta malam; pandanglah sedikit di samping objek.',
    'Survei lokasi dilakukan saat terang: catat tinggi pohon, tiang, gedung, dan kabel, lalu hitung tinggi RTH di atas semuanya.'],
  tabel:{judul:'Ilusi malam', kolom:['Ilusi','Penjelasan','Pencegahan'], baris:[
    ['Autokinesis','Lampu diam tampak bergerak bila ditatap lama','Pindahkan pandangan berkala'],
    ['Cakrawala palsu','Lampu darat dan bintang membingungkan arah','Periksa data tinggi dan sikap di layar'],
    ['Salah taksir jarak','Gelap menghilangkan pembanding','Percayai angka jarak dan tinggi'],
    ['Medan tanpa ciri','Air atau tanah gelap sulit dinilai','Hindari area tersebut']]},
  catatan:'Bagian penglihatan malam merujuk buku pegangan penerbangan FAA sebagai pengetahuan tentang mata, bukan sebagai aturan di Indonesia.',
  visual:{tipe:'ruang', label:['Izin tertulis','Penilaian keselamatan','Survei saat terang','Sistem pandang tidak tersedia']},
  kuis:{
    pg:[
      {t:'Menurut manual, apakah sistem pandang tersedia saat terbang malam?',
       opsi:['Tersedia penuh','Tersedia terbatas','Tidak tersedia','Tersedia bila lampu bantu menyala'],benar:2,
       alasan:'Manual menyatakan sistem pandang tidak tersedia saat terbang malam, sehingga operator menganggap tidak ada penghindaran otomatis.'},
      {t:'Berapa lama adaptasi gelap penuh dapat berlangsung?',
       opsi:['Sampai 5 menit','Sampai 15 menit','Sampai 30 menit','Sampai 2 jam'],benar:2,
       alasan:'Adaptasi gelap penuh dapat memerlukan sampai 30 menit, dan cahaya terang satu detik atau lebih mengganggu adaptasi untuk sementara.'},
      {t:'Apa itu autokinesis?',
       opsi:['Lampu diam tampak bergerak bila ditatap lama','Mata kehilangan warna saat gelap','Drone bergerak sendiri tanpa perintah','Kompas berputar akibat logam'],benar:0,
       alasan:'Autokinesis adalah ilusi lampu diam yang tampak bergerak bila ditatap lama. Pencegahannya memindahkan pandangan secara berkala.'}],
    isian:[
      {t:'Bagaimana cara melihat objek redup pada malam hari?',
       jawab:['menyamping','pandang menyamping','sedikit di samping','lihat menyamping','pandang sedikit menyamping'],
       alasan:'Di tengah pandangan ada titik buta malam, jadi pandanglah sedikit di samping objek.'}],
    skenario:[
      {t:'Satuan meminta penerbangan malam pekan depan di lapangan yang belum pernah dipakai. Apa saja yang Anda siapkan sebelum hari pelaksanaan, dan apa yang membuat penerbangan itu boleh atau tidak boleh dilakukan?',
       kunci:['persetujuan','penilaian keselamatan','survei','rth','pengamat','lampu'],
       model:'Penerbangan hanya boleh dilakukan bila ada penilaian keselamatan dan persetujuan tertulis sesuai aturan yang berlaku. Persiapannya: survei lokasi saat terang, catat tinggi pohon, tiang, gedung, dan kabel, tentukan titik lepas landas dan pendaratan cadangan, hitung tinggi RTH di atas semua rintangan, siapkan senter redup, rompi reflektif, dan pembatas area, serta periksa fungsi semua lampu drone. Siapkan pengamat dan sarana komunikasi.'}]}
},
{
  bab:11, bagian:'C', judul:'Fotografi dan Videografi Udara',
  inti:'Gambar yang baik dimulai dari penerbangan yang stabil dan pengaturan yang diperiksa sebelum merekam.',
  tujuan:[
    'Memilih kamera dan format yang sesuai kebutuhan latihan.',
    'Menjalankan gerakan kamera dasar dengan halus.',
    'Memeriksa pengaturan sebelum merekam.'],
  poin:[
    'Mode AUTO membuat kamera memilih pengaturan sendiri; mode PRO memberi kendali manual atas shutter speed dan ISO.',
    'EV menaikkan atau menurunkan terang pada mode AUTO. White balance mencegah warna terlalu biru atau kuning. Histogram membantu menilai bagian yang terlalu gelap atau terang.',
    'Kamera utama 28 mm untuk pemandangan luas, tele menengah 70 mm untuk detail bangunan, dan tele 168 mm untuk detail kecil dari jarak aman dengan fokus minimal 3 m.',
    'JPEG siap pakai dengan ruang sunting terbatas; DNG atau RAW memberi ruang sunting luas tetapi perlu diolah.',
    'SmartPhoto tidak bekerja saat drone atau gimbal bergerak.',
    'Gunakan mode Cine agar gerakan lembut. Rekaman mode Sport dapat berguncang.',
    'Komposisi: gunakan garis bantu sepertiga bidang, jaga cakrawala datar, dan beri ruang di arah gerak objek.',
    'Rekam hanya objek yang tercantum dalam rencana latihan dan sesuai izin.'],
  tabel:{judul:'Daftar periksa sebelum merekam', kolom:['Butir'], baris:[
    ['Lensa bersih'],['Kartu memori cukup'],['Resolusi dan fps sesuai kebutuhan'],
    ['White balance dan pencahayaan diperiksa'],['Foto uji sudah dilihat'],['Objek rekaman sesuai izin']]},
  visual:{tipe:'bingkai', label:['Mode Cine','Gerakan halus','Pengaturan diperiksa','Objek sesuai izin']},
  kuis:{
    pg:[
      {t:'Format foto mentah apa yang tersedia pada Mavic 4 Pro?',
       opsi:['TIFF','DNG','PNG','HEIC'],benar:1,
       alasan:'Format foto adalah JPEG dan DNG. DNG adalah format RAW atau data mentah yang memberi ruang sunting luas.'},
      {t:'Berapa jarak fokus minimum kamera tele 168 mm?',
       opsi:['1 m','2 m','3 m','5 m'],benar:2,
       alasan:'Kamera tele memiliki jarak fokus 3 m sampai tak terhingga, sama seperti tele menengah. Kamera utama mulai dari 2 m.'},
      {t:'Mode terbang apa yang disarankan agar gerakan kamera lembut?',
       opsi:['Sport','Cine','ATTI','Tidak berpengaruh'],benar:1,
       alasan:'Gunakan mode Cine agar gerakan lembut. Rekaman pada mode Sport dapat berguncang.'}],
    isian:[
      {t:'Sebutkan satu dari tiga unsur segitiga pencahayaan.',
       jawab:['aperture','shutter','iso','bukaan','rana','shutter speed'],
       alasan:'Tiga unsurnya adalah aperture atau bukaan lensa, shutter atau lama bukaan rana, dan ISO atau kepekaan sensor.'}],
    skenario:[
      {t:'Selagi drone sudah di udara dalam rangka dokumentasi latihan, seorang warga meminta Anda merekam rumahnya dari atas. Apa jawaban Anda?',
       kunci:['tolak','penugasan','privasi','catat'],
       model:'Tolak dengan sopan. Perekaman hanya dilakukan sesuai penugasan, menghormati privasi, dan tidak memasuki ranah pribadi orang lain. Catat permintaan itu dalam laporan bila berkaitan dengan tugas.'}]}
},
{
  bab:12, bagian:'D', judul:'Perencanaan, Manajemen Risiko, dan Faktor Manusia',
  inti:'Keputusan paling aman sering diambil sebelum baling-baling berputar.',
  tujuan:[
    'Menjalankan siklus kegiatan dari rencana sampai evaluasi.',
    'Membagi peran dalam tim dan memakai kata perintah yang disepakati.',
    'Memeriksa kesiapan diri dengan IMSAFE.'],
  poin:[
    'Siklus satu kegiatan: rencanakan, nilai risiko, siapkan perangkat dan tim, beri pengarahan, laksanakan dan pantau, akhiri dan catat, lalu evaluasi.',
    'Peran: pelatih atau pengawas, pilot, pengamat, petugas area, dan pencatat data.',
    'IMSAFE: Illness sakit, Medication obat, Stress tekanan, Alcohol alkohol, Fatigue lelah, Emotion atau Eating emosi dan makan.',
    'Kata "Berhenti" dapat diucapkan siapa pun yang melihat bahaya, dan pilot menekan Pause.',
    'Ketahanan angin 12 m/detik adalah batas kemampuan pesawat, bukan target latihan. Angin di ketinggian bisa lebih kuat daripada di tanah.',
    'Pantangan saat mengambil keputusan: "tanggung, sebentar lagi selesai", "biasanya aman" tanpa memeriksa, terbang karena sungkan menunda, dan mengandalkan sensor sebagai pengganti pengamatan.',
    'Setiap anggota tim berhak meminta penghentian demi keselamatan.',
    'Evaluasi setelah kegiatan menjawab empat hal: apa yang direncanakan, apa yang terjadi, mengapa berbeda, dan apa yang diperbaiki berikutnya.'],
  tabel:{judul:'Bahaya dan pengendaliannya', kolom:['Bahaya','Pengendalian'], baris:[
    ['Tabrakan dengan rintangan','Survei, tinggi RTH, jarak aman'],
    ['Menimpa orang','Area steril, tidak terbang di atas orang'],
    ['Putus sinyal','Antena benar, VLOS, atur tindakan saat sinyal hilang'],
    ['Baterai habis','Ambang pulang, cadangan'],
    ['Cuaca buruk','Batas cuaca, tunda'],
    ['Pelanggaran ruang udara','Periksa KKOP dan zona, izin'],
    ['Kebocoran data','Prosedur memori dan akun']]},
  catatan:'Bab ini berisi usulan praktik pelatihan yang perlu disahkan satuan.',
  visual:{tipe:'alur', label:['Rencanakan','Nilai risiko','Siapkan dan arahkan','Laksanakan dan pantau','Catat dan evaluasi']},
  kuis:{
    pg:[
      {t:'Apa arti huruf F dalam IMSAFE?',
       opsi:['Fokus','Fatigue atau lelah','Fisik','Frekuensi'],benar:1,
       alasan:'F berarti Fatigue atau lelah, dengan pertanyaan apakah saya cukup istirahat.'},
      {t:'Siapa yang berhak mengucapkan kata "Berhenti" saat melihat bahaya?',
       opsi:['Hanya pilot','Hanya pelatih','Hanya pengamat','Siapa pun di tim'],benar:3,
       alasan:'Kata "Berhenti" dapat diucapkan siapa pun yang melihat bahaya, dan pilot menekan Pause. Setiap anggota tim berhak meminta penghentian.'},
      {t:'Manakah yang termasuk pantangan saat mengambil keputusan terbang?',
       opsi:['Memeriksa cuaca dua kali','"Tanggung, sebentar lagi selesai"','Menunda karena angin','Meminta pendapat pengamat'],benar:1,
       alasan:'"Tanggung, sebentar lagi selesai" ketika baterai menipis adalah pantangan, bersama "biasanya aman" tanpa memeriksa dan terbang karena sungkan menunda.'}],
    isian:[
      {t:'Apa yang dilakukan pilot begitu mendengar teriakan "Berhenti"?',
       jawab:['pause','menekan pause','tekan pause','tombol pause'],
       alasan:'Pilot menekan Pause sehingga drone mengerem dan melayang, lalu keadaan dinilai bersama.'}],
    skenario:[
      {t:'Seorang peserta datang ke sesi lapangan dengan mengaku kurang tidur semalam karena tugas jaga, tetapi merasa mampu terbang. Sebagai pilot pendamping, bagaimana Anda menangani ini?',
       kunci:['imsafe','lelah','fatigue','tunda','tidak terbang'],
       model:'Gunakan IMSAFE sebagai alat periksa diri. Huruf F, Fatigue atau lelah, menanyakan apakah yang bersangkutan cukup istirahat, dan jawabannya tidak. Peserta tidak diterbangkan pada sesi itu; sesi dijadwalkan ulang atau diganti kegiatan kelas. Keputusan ini bukan penilaian pribadi melainkan penerapan prosedur, dan setiap anggota tim berhak meminta penghentian demi keselamatan.'}]}
},
{
  bab:13, bagian:'D', judul:'Perawatan dan Pemecahan Masalah',
  inti:'Operator merawat dan melapor; pembongkaran dan perbaikan diserahkan kepada teknisi resmi.',
  tujuan:[
    'Menjalankan jadwal perawatan berkala.',
    'Mengambil langkah awal yang benar pada gejala umum.',
    'Mengenali tanda perangkat harus ditarik dari pemakaian.'],
  poin:[
    'Lepas baterai terlebih dahulu sebelum membersihkan. Gunakan kain lembut kering untuk badan dan baling-baling, serta pembersih lensa untuk lensa.',
    'Jangan memakai alkohol, bensin, tiner, atau kain basah, dan jangan menutup lubang ventilasi.',
    'Mavic 4 Pro tidak kedap air. Jangan menyalakan drone yang jatuh ke air dan jangan mengisi baterainya; laporkan dan serahkan kepada teknisi.',
    'Gimbal melayang saat terbang ditangani dengan kalibrasi IMU dan kompas; bila tetap, hubungi DJI Support.',
    'Data telemetri tersimpan otomatis di perekam internal dan dapat diakses lewat DJI Assistant 2. Setelah kejadian, jangan menghapus data.',
    'Reset ke setelan pabrik hanya atas perintah penanggung jawab, setelah data dan pengaturan dicatat.',
    'Simpan di tempat kering dan teduh, jauh dari anak serta hewan. Lipat lengan dan antena saat diangkut.',
    'Tanda ditarik dari pemakaian: baling-baling retak, sumbing, bengkok, atau tua; baterai bengkak, bocor, rusak, atau empat lampu berkedip saat mengisi; baterai mencapai 200 siklus; lensa sensor rusak; drone pernah jatuh dan belum diperiksa.'],
  tabel:{judul:'Pemecahan masalah', kolom:['Gejala','Langkah awal','Bila tetap'], baris:[
    ['Gimbal melayang saat terbang','Kalibrasi IMU dan kompas','Hubungi DJI Support'],
    ['Tidak mau menyala','Periksa daya baterai','Hubungi DJI Support'],
    ['Pembaruan firmware gagal','Nyalakan ulang semua perangkat dan coba lagi','Hubungi DJI Support'],
    ['Remote tidak tersambung','Tautkan ulang sesuai prosedur','Laporkan'],
    ['Motor atau gimbal tersendat','Matikan, cari benda penghalang','Jangan terbangkan']]},
  visual:{tipe:'daftar', label:['Sebelum terbang','Setelah terbang','Mingguan','Bulanan','Tiap 3 bulan','Setelah benturan']},
  kuis:{
    pg:[
      {t:'Bahan apa yang dilarang untuk membersihkan drone?',
       opsi:['Kain lembut kering','Pembersih lensa','Alkohol','Kuas halus'],benar:2,
       alasan:'Jangan memakai alkohol, bensin, tiner, atau kain basah. Gunakan kain lembut kering dan pembersih lensa khusus untuk lensa.'},
      {t:'Drone jatuh ke air lalu diangkat. Apa yang dilakukan?',
       opsi:['Segera nyalakan untuk memeriksa','Jangan dinyalakan, laporkan dan serahkan kepada teknisi','Isi baterainya sampai penuh','Jemur lalu terbangkan kembali'],benar:1,
       alasan:'Jangan menyalakan drone yang jatuh ke air karena dapat merusak komponen secara permanen, dan jangan mengisi baterainya. Laporkan dan serahkan kepada teknisi.'},
      {t:'Setelah sebuah kejadian, apa yang dilakukan terhadap data perekam penerbangan?',
       opsi:['Dihapus agar memori lega','Diamankan untuk pemeriksaan','Dibiarkan tertimpa','Dipindahkan ke HP pribadi'],benar:1,
       alasan:'Setelah kejadian, jangan menghapus data. Amankan untuk pemeriksaan; data dapat diakses lewat DJI Assistant 2.'}],
    isian:[
      {t:'Gimbal melayang tidak wajar saat terbang. Apa langkah awalnya?',
       jawab:['kalibrasi','kalibrasi imu','kalibrasi imu dan kompas','kalibrasi kompas'],
       alasan:'Langkah awalnya kalibrasi IMU dan kompas. Bila tetap bermasalah, hubungi DJI Support.'}],
    skenario:[
      {t:'Sehabis latihan, pencatat data melaporkan tiga hal: satu bilah baling-baling tampak sumbing kecil, satu baterai sudah mencapai 200 siklus, dan drone sempat terbentur tiang saat mendarat. Apa yang Anda putuskan untuk ketiga barang itu?',
       kunci:['tarik','tidak diterbangkan','periksa','laporkan','teknisi'],
       model:'Ketiganya ditarik dari pemakaian. Baling-baling sumbing termasuk tanda harus ditarik; baterai yang mencapai 200 siklus tidak disarankan dipakai lebih; drone yang pernah terbentur diperiksa seluruh bagiannya dan tidak diterbangkan sebelum dinyatakan aman, dan bila ragu dihubungkan ke layanan resmi. Catat semuanya dan laporkan.'}]}
},
{
  bab:14, bagian:'E', judul:'Mengenal Aplikasi DJI Fly',
  inti:'Separuh keselamatan penerbangan ditentukan oleh pengaturan di dalam aplikasi, bukan oleh keterampilan stik.',
  tujuan:[
    'Menemukan dan mengatur butir keselamatan di menu Safety.',
    'Membaca tampilan layar saat terbang dengan benar.',
    'Menyadari batas yang berlaku bila tidak masuk akun.'],
  poin:[
    'Obstacle Avoidance Action diatur di menu Safety: Bypass untuk latihan, Brake di ruang sempit, dan Off hanya atas perintah.',
    'RTH Altitude diatur lebih tinggi daripada rintangan tertinggi dan tetap di bawah batas hukum.',
    'Advanced RTH: pilih Preset bila ada kabel atau menara, dan Optimal bila area bersih.',
    'Signal Lost Action disetel RTH kecuali ada perintah lain.',
    'Max Altitude disesuaikan izin dan tidak melebihi 120 m tanpa persetujuan. Max Distance sebatas jarak pandang mata.',
    'Emergency Propeller Stop dibiarkan pada Emergency Only.',
    'Ketinggian H pada bilah atas dihitung dari titik lepas landas, bukan dari permukaan laut atau permukaan tanah di bawah drone.',
    'Bila tidak tersambung atau tidak masuk akun, tinggi dibatasi 30 m dan jarak 50 m.'],
  tabel:{judul:'Pengaturan yang wajib diperiksa', kolom:['Pengaturan','Letak','Pegangan modul'], baris:[
    ['Obstacle Avoidance Action','Safety','Bypass untuk latihan'],
    ['RTH Altitude','Safety','Lebih tinggi daripada rintangan tertinggi'],
    ['Signal Lost Action','Safety','RTH, kecuali ada perintah lain'],
    ['Max Altitude','Safety','Sesuai izin, tidak melebihi 120 m tanpa persetujuan'],
    ['Max Distance','Safety','Sebatas jarak pandang mata'],
    ['Update Home Point','Safety','Perbarui bila pilot berpindah tempat'],
    ['Button Customization','Control','Pasang fungsi yang sering dipakai pada C1 dan C2'],
    ['Allow QuickTransfer in Sleep','Camera','Matikan bila kebijakan satuan melarang transfer nirkabel']]},
  visual:{tipe:'bingkai', label:['Safety','Control','Camera','About']},
  kuis:{
    pg:[
      {t:'Ketinggian H yang tampil pada bilah atas dihitung dari mana?',
       opsi:['Permukaan laut','Titik lepas landas','Permukaan tanah di bawah drone','Titik pulang terakhir'],benar:1,
       alasan:'H dihitung dari titik lepas landas, bukan dari permukaan laut atau permukaan tanah yang sedang berada di bawah drone.'},
      {t:'Di menu apa Obstacle Avoidance Action, RTH Altitude, dan Signal Lost Action diatur?',
       opsi:['Control','Camera','Safety','About'],benar:2,
       alasan:'Ketiganya berada di menu Safety, bersama Max Altitude, Max Distance, Update Home Point, dan Emergency Propeller Stop.'},
      {t:'Pengaturan Emergency Propeller Stop sebaiknya dibiarkan pada pilihan apa?',
       opsi:['Anytime','Emergency Only','Off','Auto'],benar:1,
       alasan:'Biarkan pada Emergency Only. Pilihan Anytime tidak diubah tanpa perintah karena mematikan motor di udara menjatuhkan drone.'}],
    isian:[
      {t:'Pengaturan apa yang menentukan perilaku drone ketika sinyal hilang?',
       jawab:['signal lost action','signal lost','tindakan saat sinyal hilang'],
       alasan:'Signal Lost Action disetel sebelum terbang, karena pengaturan itulah yang bekerja saat pilot tidak dapat berbuat apa-apa.'}],
    skenario:[
      {t:'Anda menerima remote dari operator lain lima menit sebelum terbang. Sebutkan urutan pengaturan aplikasi yang Anda periksa dan nilai yang Anda pilih untuk latihan di lapangan terbuka dengan izin tinggi 120 meter.',
       kunci:['obstacle','rth','signal lost','max altitude','max distance','home point'],
       model:'Di menu Safety: Obstacle Avoidance Action pada Bypass untuk latihan, RTH Altitude di atas rintangan tertinggi dan tetap di bawah 120 m, Advanced RTH pada Optimal karena area bersih, Signal Lost Action pada RTH, Max Altitude sesuai izin 120 m, Max Distance sebatas jarak pandang mata, Update Home Point bila pilot berpindah, dan Emergency Propeller Stop dibiarkan Emergency Only. Di menu Control: periksa mode stik dan fungsi C1 serta C2.'}]}
},
{
  bab:15, bagian:'E', judul:'Sistem Transmisi dan Manajemen Sinyal',
  inti:'Sinyal adalah tali tak terlihat antara pilot dan pesawat.',
  tujuan:[
    'Menjelaskan arti angka jangkauan transmisi dan batas kerjanya.',
    'Mengenali penyebab sinyal memburuk di lapangan.',
    'Menjalankan lima disiplin sinyal.'],
  poin:[
    'Mavic 4 Pro memakai sistem transmisi video DJI O4+. DJI menyebut jangkauan transmisi video HDR 10-bit hingga 30 km.',
    'Angka 30 km adalah hasil uji di lingkungan terbuka tanpa gangguan, bukan jarak kerja. Di Indonesia jarak kerja dibatasi aturan jarak pandang mata.',
    'Naikkan ketinggian sebelum menambah jarak, karena sinyal menyukai garis pandang yang bersih.',
    'Perhatikan bilah sinyal, bukan hanya gambar. Gambar yang masih mulus bisa berada satu langkah dari putus.',
    'Begitu peringatan sinyal lemah muncul, kembalikan drone mendekat lalu perbaiki posisi, jangan melanjutkan tugas.',
    'Jangan pernah mematikan remote untuk menyegarkan sambungan saat drone di udara.',
    'Badan pilot dapat menghalangi; hadapkan dada ke arah drone dan putar badan, bukan hanya pergelangan.',
    'Bila sambungan putus: tetap di tempat, arahkan antena ke posisi terakhir drone, dan jangan berpindah lokasi.'],
  tabel:{judul:'Penyebab sinyal memburuk', kolom:['Penyebab','Tanda di lapangan','Tindakan'], baris:[
    ['Antena tidak menghadap drone','Sinyal turun saat drone berpindah sisi','Putar badan, jangan putar hanya pergelangan'],
    ['Badan pilot menghalangi','Sinyal turun saat drone di belakang punggung','Hadapkan dada ke arah drone'],
    ['Drone rendah di balik gedung atau bukit','Sinyal putus mendadak','Naikkan ketinggian sebelum menjauh'],
    ['Menara pemancar, gardu, saluran listrik','Peringatan muncul di titik yang sama','Jauhi area, catat di peta lokasi'],
    ['Perangkat nirkabel lain di dekat remote','Gambar tersendat sejak lepas landas','Matikan Wi-Fi perangkat sekitar']]},
  visual:{tipe:'remote', label:['Zona kuat','Zona lemah','Naikkan tinggi dahulu','Hadapkan antena']},
  kuis:{
    pg:[
      {t:'Apa arti angka jangkauan transmisi 30 km yang disebut DJI?',
       opsi:['Jarak kerja yang diizinkan','Hasil uji di lingkungan terbuka tanpa gangguan','Jarak maksimum menurut aturan Indonesia','Jarak aman untuk latihan'],benar:1,
       alasan:'Angka itu hasil uji di lingkungan terbuka tanpa gangguan, bukan jarak kerja. Batas hukum berupa jarak pandang mata selalu lebih dekat.'},
      {t:'Apa yang dilakukan lebih dahulu sebelum menambah jarak terbang?',
       opsi:['Menurunkan ketinggian','Menaikkan ketinggian','Mematikan Wi-Fi','Mengganti baterai'],benar:1,
       alasan:'Naikkan ketinggian sebelum menambah jarak, karena sinyal menyukai garis pandang yang bersih.'},
      {t:'Saat drone di udara dan sinyal melemah, bolehkah remote dimatikan agar sambungan menyegar?',
       opsi:['Boleh, asal cepat','Boleh bila drone melayang','Tidak boleh','Boleh bila baterai masih banyak'],benar:2,
       alasan:'Jangan pernah mematikan remote untuk menyegarkan sambungan saat drone berada di udara.'}],
    isian:[
      {t:'Apa yang dilakukan pilot terhadap antena ketika sambungan putus?',
       jawab:['arahkan','arahkan antena','hadapkan','arahkan ke drone','arahkan ke posisi terakhir'],
       alasan:'Arahkan antena ke posisi terakhir drone, tetap di tempat, dan jangan berpindah lokasi karena titik pulang berada di dekat posisi lepas landas.'}],
    skenario:[
      {t:'Setiap kali drone diterbangkan ke sisi timur lapangan, peringatan sinyal lemah muncul di titik yang kira-kira sama, padahal jaraknya belum jauh. Apa dugaan Anda dan apa tindakan untuk latihan berikutnya?',
       kunci:['menara','gardu','saluran listrik','jauhi','catat','peta'],
       model:'Peringatan yang muncul berulang di satu titik yang sama menunjukkan adanya sumber gangguan tetap seperti menara pemancar, gardu, atau saluran listrik di arah itu. Tindakannya menjauhi area tersebut dan mencatatnya pada peta lokasi agar latihan berikutnya tidak melewati titik itu. Periksa juga arah antena dan posisi badan pilot, serta naikkan ketinggian sebelum menjauh.'}]}
},
{
  bab:16, bagian:'F', judul:'Administrasi dan Legalitas Operasi di Indonesia',
  inti:'Terbang tanpa dokumen adalah pelanggaran, sekalipun penerbangannya aman.',
  tujuan:[
    'Menyebut dua peraturan induk dan lingkupnya.',
    'Mengenali tiga dokumen pokok sebelum terbang.',
    'Menyiapkan dokumen yang dibawa ke lapangan.'],
  poin:[
    'PM 37 Tahun 2020 mengatur pengoperasian pesawat udara tanpa awak di ruang udara yang dilayani Indonesia: batas ruang udara, KKOP, kaidah VLOS, dan pengawasan.',
    'PM 63 Tahun 2021 atau PKPS Bagian 107 mengatur pesawat udara kecil tanpa awak sampai 25 kg, termasuk sertifikasi remote pilot dan pendaftaran wahana.',
    'Mavic 4 Pro berbobot sekitar 1.063 g sehingga masuk rentang yang diatur PKPS Bagian 107.',
    'Bahan sosialisasi PKPS 107 Amandemen 1 menyebut larangan terbang melebihi kecepatan 87 knot, ketinggian lebih dari 120 meter, serta pada jarak pandang di bawah 4,8 kilometer.',
    'Tiga dokumen pokok: Remote Pilot Certificate, sertifikat pendaftaran wahana, dan persetujuan pengoperasian.',
    'Pendaftaran wahana dan sertifikasi pilot diajukan lewat portal SIDOPI GO milik Ditjen Perhubungan Udara.',
    'Hentikan penerbangan bila ada helikopter atau pesawat lain terlihat atau terdengar mendekat, lalu turunkan drone.',
    'Kedudukan drone yang dipakai satuan negara diatur tersendiri, sehingga komandan tetap perlu menegaskan dasar hukum yang berlaku.'],
  tabel:{judul:'Dokumen yang dibawa ke lapangan', kolom:['Dokumen'], baris:[
    ['Salinan sertifikat pendaftaran wahana'],
    ['Salinan RPC pilot yang bertugas'],
    ['Surat perintah atau surat tugas dari satuan'],
    ['Surat persetujuan operasi, bila lokasi memerlukannya'],
    ['Buku catatan penerbangan'],
    ['Nomor kontak petugas yang dapat dihubungi saat insiden']]},
  catatan:'Keterangan mengenai asuransi dan sanksi berasal dari sumber sekunder dan perlu dipastikan pada naskah peraturan sebelum dijadikan pegangan satuan.',
  visual:{tipe:'ruang', label:['PM 37 Tahun 2020','PKPS Bagian 107','SIDOPI GO','KKOP perlu persetujuan']},
  kuis:{
    pg:[
      {t:'Peraturan mana yang mengatur pesawat udara kecil tanpa awak sampai 25 kg, termasuk sertifikasi remote pilot?',
       opsi:['PM 37 Tahun 2020','PM 63 Tahun 2021 atau PKPS Bagian 107','UU Nomor 1 Tahun 2009','Peraturan DJI FlySafe'],benar:1,
       alasan:'PM 63 Tahun 2021 memuat PKPS Bagian 107 yang mengatur pesawat kecil tanpa awak sampai 25 kg, ketentuan pengoperasian, sertifikasi remote pilot, dan pendaftaran wahana.'},
      {t:'Lewat portal apa pendaftaran wahana dan sertifikasi pilot diajukan?',
       opsi:['DJI FlySafe','SIDOPI GO','BMKG','e-Filing'],benar:1,
       alasan:'Pendaftaran wahana dan sertifikasi pilot diajukan lewat portal SIDOPI GO milik Ditjen Perhubungan Udara.'},
      {t:'Apa yang dilakukan bila terdengar atau terlihat helikopter mendekat saat drone di udara?',
       opsi:['Naik lebih tinggi agar terlihat','Hentikan penerbangan dan turunkan drone','Lanjutkan dengan mode Sport','Matikan lampu drone'],benar:1,
       alasan:'Hentikan penerbangan bila ada helikopter atau pesawat lain terlihat atau terdengar mendekat, lalu turunkan drone. Pesawat berawak didahulukan.'}],
    isian:[
      {t:'Apa kepanjangan RPC dalam konteks perizinan drone?',
       jawab:['remote pilot certificate','sertifikat remote pilot'],
       alasan:'RPC adalah Remote Pilot Certificate, sertifikat kompetensi pilot dengan rating sistem pesawat udara kecil tanpa awak.'}],
    skenario:[
      {t:'Satuan baru menerima satu unit Mavic 4 Pro dan berencana memakainya untuk dokumentasi latihan. Empat pertanyaan apa yang harus dijawab satuan sebelum drone itu diterbangkan untuk dinas?',
       kunci:['didaftarkan','pesawat udara negara','perintah terbang','sertifikat','pelaporan'],
       model:'Pertama, apakah drone satuan didaftarkan sebagai pesawat udara sipil kecil tanpa awak atau tunduk pada ketentuan pesawat udara negara. Kedua, siapa yang berwenang menerbitkan perintah terbang dan menyetujui lokasi. Ketiga, sertifikat apa yang diwajibkan bagi operator di satuan ini. Keempat, bagaimana prosedur pelaporan bila terjadi kecelakaan atau kehilangan wahana. Jawabannya menentukan sah tidaknya operasi dan tidak dapat disimpulkan dari modul.'}]}
},
{
  bab:17, bagian:'F', judul:'Program Latihan Bertahap',
  inti:'Kemampuan terbang dibangun berurutan, bukan dikejar dalam satu hari.',
  tujuan:[
    'Mengikuti silabus dua belas sesi secara berurutan.',
    'Mencatat jam terbang dan hasil tiap sesi.',
    'Menjalankan latihan penyegaran sesuai jeda terbang.'],
  poin:[
    'Satu sesi diusulkan 90 menit, dengan paling banyak dua sesi per hari.',
    'Tempat latihan dibagi menjadi kelas, simulator, dan lapangan.',
    'Satu pendamping berpengalaman mendampingi paling banyak dua peserta.',
    'Siapkan paling sedikit dua baterai terisi penuh per peserta per sesi lapangan.',
    'Peserta mengerjakan sendiri daftar periksa pra-terbang sejak sesi 4, dan pendamping hanya memeriksa ulang.',
    'Setiap sesi lapangan ditutup dengan evaluasi singkat: apa yang berjalan, apa yang hampir salah, apa yang diperbaiki sesi berikutnya.',
    'Operator yang tidak terbang lebih dari 30 hari mengulang sesi 4 dengan pendamping; lebih dari 90 hari mengulang sesi 4 sampai 6.',
    'Setelah insiden apa pun, operator mengulang sesi 9 sebelum kembali bertugas.'],
  tabel:{judul:'Silabus dua belas sesi', kolom:['Sesi','Tempat','Pokok bahasan'], baris:[
    ['1','Kelas','Keselamatan, aturan ruang udara, etika, keamanan data'],
    ['2','Kelas','Bagian pesawat, remote, baterai, spesifikasi'],
    ['3','Simulator','Mode terbang, stik Mode 2, pengaturan DJI Fly'],
    ['4','Lapangan','Pra-terbang, lepas landas, melayang, mendarat'],
    ['5','Lapangan','Naik, turun, putar, geser; menjaga hidung tetap'],
    ['6','Lapangan','Lintasan kotak hidung mengikuti arah; pendaratan titik'],
    ['7','Kelas dan lapangan','Sensor, APAS, Vision Assist, keterbatasan sensor'],
    ['8','Lapangan','RTH: memicu, membatalkan, Preset dan Optimal'],
    ['9','Lapangan','Latihan darurat: sinyal lemah, baterai lemah, ATTI'],
    ['10','Lapangan','Mode terbang pintar dan dasar pengambilan gambar'],
    ['11','Lapangan','Operasi malam dan persiapan khususnya'],
    ['12','Kelas dan lapangan','Uji teori dan uji praktik penuh']]},
  catatan:'Seluruh jadwal, durasi, dan kriteria pada bab ini adalah usulan modul yang perlu disahkan dan disesuaikan dengan kebijakan satuan.',
  visual:{tipe:'tangga', label:['Teori dan aturan','Simulator','Lapangan didampingi','Mandiri terbatas']},
  kuis:{
    pg:[
      {t:'Berapa peserta maksimum yang didampingi satu pendamping berpengalaman?',
       opsi:['Satu peserta','Dua peserta','Tiga peserta','Lima peserta'],benar:1,
       alasan:'Satu pendamping berpengalaman mendampingi paling banyak dua peserta.'},
      {t:'Operator yang tidak terbang lebih dari 30 hari mengulang sesi berapa?',
       opsi:['Sesi 1','Sesi 4','Sesi 9','Sesi 12'],benar:1,
       alasan:'Lebih dari 30 hari tidak terbang: ulangi sesi 4 dengan pendamping. Lebih dari 90 hari: ulangi sesi 4 sampai 6.'},
      {t:'Sesi mana yang diulang setelah terjadi insiden apa pun?',
       opsi:['Sesi 4','Sesi 7','Sesi 9','Sesi 11'],benar:2,
       alasan:'Setelah insiden apa pun, operator mengulang sesi 9 yang berisi latihan darurat sebelum kembali bertugas.'}],
    isian:[
      {t:'Sejak sesi keberapa peserta mengerjakan sendiri daftar periksa pra-terbang?',
       jawab:['4','sesi 4','empat','sesi empat'],
       alasan:'Sejak sesi 4 peserta mengerjakan sendiri daftar periksa pra-terbang, dan pendamping hanya memeriksa ulang.'}],
    skenario:[
      {t:'Seorang operator baru kembali dari penugasan selama empat bulan tanpa menerbangkan drone sama sekali, dan satuan ingin ia langsung memimpin sesi pengambilan gambar. Apa saran Anda?',
       kunci:['90','sesi 4','sesi 6','ulang','pendamping'],
       model:'Empat bulan berarti lebih dari 90 hari tidak terbang, sehingga operator mengulang sesi 4 sampai 6 dengan pendamping sebelum menjalankan tugas lain. Sesi pengambilan gambar berada pada sesi 10 dalam silabus, yang datang setelah kemampuan dasar dipulihkan. Jadwalkan latihan penyegaran lebih dahulu.'}]}
},
{
  bab:18, bagian:'F', judul:'Studi Kasus dan Latihan Skenario',
  inti:'Keputusan yang pernah dilatih di meja akan jauh lebih cepat diambil di udara.',
  tujuan:[
    'Menjawab kasus lapangan dalam waktu singkat dengan dasar yang benar.',
    'Menghubungkan setiap kasus dengan bab rujukannya.',
    'Menjalankan latihan meja bulanan di satuan.'],
  poin:[
    'Cara memakai: pelatih membacakan situasi, peserta menjawab dalam 30 detik, lalu pembahasan dibuka.',
    'Kasus baterai lemah di jarak jauh: konfirmasi RTH, jangan membatalkan, karena pendaratan otomatis akibat baterai tidak dapat dibatalkan.',
    'Kasus sinyal hilang di balik bukit: tetap di tempat, hadapkan antena, jangan mematikan remote.',
    'Kasus mode Sport di lorong antarbangunan: tolak, karena penghindar rintangan mati dan jarak rem minimal 30 m.',
    'Kasus kompas minta kalibrasi di dekat pagar besi: jangan kalibrasi di tempat itu, pindah ke area terbuka jauh dari logam.',
    'Kasus hujan di tengah tugas: hentikan dan mendarat, karena drone tidak tahan air.',
    'Kasus titik pulang terekam salah: perbarui titik pulang dari menu Safety sebelum melanjutkan.',
    'Latihan meja bulanan usulan modul: satu jam per bulan, lima kasus dipilih acak, setiap peserta menjawab minimal satu kasus.'],
  tabel:{judul:'Sepuluh kasus dan bab rujukan', kolom:['Kasus','Rujukan'], baris:[
    ['Peringatan baterai lemah di jarak jauh','Bab 7'],
    ['Sinyal hilang di balik bukit','Bab 7 dan 15'],
    ['Mode Sport di lorong antarbangunan','Bab 4'],
    ['ActiveTrack pada kendaraan yang menjauh','Bab 4'],
    ['Kompas minta kalibrasi di dekat pagar besi','Bab 1 dan 5'],
    ['Hujan turun di tengah tugas','Bab 2 dan 13'],
    ['Titik pulang terekam di tempat yang salah','Bab 7'],
    ['Baterai dingin di dataran tinggi','Bab 8'],
    ['Permintaan merekam di luar penugasan','Bab 1 dan 16'],
    ['Drone tidak kembali','Bab 7 dan 13']]},
  visual:{tipe:'tangga', label:['Baca situasi','Jawab 30 detik','Pembahasan','Catat kesalahan berulang']},
  kuis:{
    pg:[
      {t:'Pada kasus baterai lemah di jarak jauh, apa yang terjadi bila peringatan diabaikan dan penerbangan diteruskan?',
       opsi:['Drone melayang di tempat','Drone mendarat otomatis dan tidak dapat dibatalkan','Drone naik ke tinggi RTH','Motor berhenti di udara'],benar:1,
       alasan:'Drone akan mendarat otomatis ketika daya hanya cukup untuk turun. Pendaratan itu tidak dapat dibatalkan; pilot hanya dapat menggeser drone mendatar dan mengatur kecepatan turun.'},
      {t:'Pada kasus kompas minta kalibrasi di dekat pagar besi, apa tindakan yang benar?',
       opsi:['Kalibrasi di tempat itu juga','Abaikan dan tetap terbang','Pindah ke area terbuka jauh dari logam lalu kalibrasi','Reset ke setelan pabrik'],benar:2,
       alasan:'Struktur logam besar mengganggu ketepatan kompas dan GNSS. Pindah ke area terbuka yang jauh dari logam, baru kalibrasi, lalu periksa ulang.'},
      {t:'Pada kasus baterai dingin di dataran tinggi sekitar 3 °C, apa yang dilakukan setelah lepas landas?',
       opsi:['Langsung terbang jauh agar hemat waktu','Biarkan drone melayang sebentar untuk menghangatkan baterai','Matikan sensor agar hemat daya','Naik ke ketinggian maksimum'],benar:1,
       alasan:'Kapasitas baterai turun banyak pada suhu −10 sampai 5 °C. Isi penuh sebelum terbang, hangatkan baterai, dan setelah lepas landas biarkan drone melayang sebentar untuk menghangatkan baterai.'}],
    isian:[
      {t:'Pada kasus titik pulang terekam di tempat yang salah, menu apa yang dipakai untuk memperbaruinya?',
       jawab:['safety','menu safety','update home point'],
       alasan:'Perbarui titik pulang lewat Update Home Point di menu Safety sebelum melanjutkan penerbangan.'}],
    skenario:[
      {t:'Sambungan putus dan drone tidak muncul kembali setelah waktu perkiraan. Sebutkan langkah-langkah yang Anda lakukan secara berurutan.',
       kunci:['catat','posisi terakhir','jangan matikan','laporkan','perekam','data'],
       model:'Catat waktu, posisi terakhir di peta, ketinggian, arah, dan sisa baterai saat putus. Jangan mematikan remote dan jangan menghapus data aplikasi. Laporkan kepada komandan, lakukan pencarian ke arah terakhir, dan serahkan data perekam penerbangan untuk penelusuran. Jangan mencari di area berbahaya sendirian.'}]}
},
{
  bab:19, bagian:'F', judul:'Uji Kompetensi Mandiri',
  inti:'Jawab tanpa membuka bab lain, lalu cocokkan.',
  tujuan:[
    'Menguji penguasaan materi teori secara mandiri.',
    'Mengetahui standar kelulusan teori dan praktik yang diusulkan.',
    'Mengenali unsur yang dinilai pada uji praktik.'],
  poin:[
    'Usulan lulus teori untuk ujian lengkap: minimal 32 dari 40 benar atau 80 persen, dengan soal tentang batas tinggi, mode Sport, tindakan ATTI, dan syarat operasi malam wajib benar.',
    'Uji praktik diisi pelatih dan mencakup pemeriksaan pra-terbang lengkap, lepas landas dan melayang stabil, lintasan kotak dua cara, penggunaan tombol Pause, memulai dan membatalkan RTH, pendaratan pada titik, serta pemeriksaan pasca-terbang dan catatan.',
    'Rubrik praktik memakai nilai 4 sampai 1: mandiri dan halus; aman dengan sedikit pengingat; perlu banyak bimbingan; tidak aman sehingga latihan dihentikan.',
    'Usulan kompeten: semua unsur bernilai minimal 3.',
    'Standar kelulusan di bab ini adalah usulan dan perlu disahkan satuan.',
    'Delapan unsur yang dinilai: pra-terbang, lepas landas dan melayang, manuver dasar, orientasi terbalik, penggunaan fitur, penanganan darurat, pendaratan, serta pasca-terbang dan data.'],
  tabel:{judul:'Rubrik penilaian praktik', kolom:['Nilai','Arti'], baris:[
    ['4','Mandiri, halus, tanpa pengingat'],
    ['3','Aman dengan sedikit pengingat'],
    ['2','Perlu banyak bimbingan'],
    ['1','Tidak aman; latihan dihentikan']]},
  visual:{tipe:'tangga', label:['Uji teori','Uji praktik','Rubrik 4 sampai 1','Kompeten bila semua minimal 3']},
  kuis:{
    pg:[
      {t:'Berapa nilai minimum tiap unsur agar peserta diusulkan kompeten pada uji praktik?',
       opsi:['1','2','3','4'],benar:2,
       alasan:'Usulan kompeten adalah semua unsur bernilai minimal 3, yaitu aman dengan sedikit pengingat.'},
      {t:'Berapa batas kelulusan teori yang diusulkan untuk ujian lengkap 40 soal?',
       opsi:['24 dari 40','28 dari 40','32 dari 40','36 dari 40'],benar:2,
       alasan:'Usulan lulus teori adalah minimal 32 dari 40 benar atau 80 persen, dengan beberapa soal wajib benar.'},
      {t:'Nilai 1 pada rubrik praktik berarti apa?',
       opsi:['Mandiri dan halus','Aman dengan sedikit pengingat','Perlu banyak bimbingan','Tidak aman; latihan dihentikan'],benar:3,
       alasan:'Nilai 1 berarti tidak aman, dan latihan dihentikan.'}],
    isian:[
      {t:'Sebutkan tiga pemicu RTH.',
       jawab:['perintah pilot baterai lemah sinyal hilang','pilot baterai sinyal','perintah pilot, baterai lemah, sinyal hilang'],
       alasan:'Tiga pemicu RTH adalah perintah pilot, baterai lemah, dan sinyal hilang atau Failsafe RTH.'}],
    skenario:[
      {t:'Seorang peserta memperoleh nilai 3 pada tujuh unsur praktik dan nilai 2 pada unsur penanganan darurat. Apa kesimpulan Anda dan apa tindak lanjutnya?',
       kunci:['belum kompeten','minimal 3','ulang','sesi 9','latihan darurat'],
       model:'Peserta belum dapat dinyatakan kompeten, karena usulan kompeten mensyaratkan semua unsur bernilai minimal 3 sedangkan penanganan darurat bernilai 2 yang berarti perlu banyak bimbingan. Tindak lanjutnya mengulang latihan darurat, yaitu sesi 9 dalam silabus, sebelum uji praktik diulang pada unsur itu.'}]}
}
];
