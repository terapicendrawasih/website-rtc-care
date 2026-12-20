/* ============================================================
   KONFIGURASI RTC CARE — ubah HANYA file ini untuk data klinik.
   Nilai yang masih berisi "[ISI" akan terlihat jelas di halaman.
   ============================================================ */
window.RTC_CONFIG = {
  // URL Web App Google Apps Script (Deploy > Web app, akhiran /exec)
  gasUrl: 'https://script.google.com/macros/s/AKfycbwlyrVPhtx-7H6TuMz1ACJjKmrsaBawVm2EGAZQOqXJFJYNXu_qJTtgmSkO1eng6dAl/exec',

  // Nomor WhatsApp klinik, hanya angka, format 62 (contoh: 6281234567890)
  waNumber: '6285880194949',
  waTampil: '[0858-8019-4949]',
  waSapaan: 'Halo RTC CARE, saya ingin berkonsultasi tentang terapi untuk anak saya.',

  alamat: '[Puri Pelican PLC 03/19, Sukamantri, Pasar kemis, Kabupaten Tangerang]',
  fasilitas: 'Ruang tunggu dan ruang tindakan yang nyaman dilengkapi dengan AC',                       // kosongkan jika tidak ada info fasilitas
  jamKerja: 'Senin – Minggu: [ISI jam operasional]',
  jamLibur: '',                        // kosongkan bila buka setiap hari (Senin–Minggu)
  mapUrl: 'https://maps.app.goo.gl/F1QXUJKTmTJumi426',                          // tautan Google Maps lokasi klinik

  // Statistik: kosongkan ("") untuk menyembunyikan. Isi dengan angka ASLI saja.
  statAnak: '',
  statTahun: '',

  // Portal staf (aplikasi RTC CARE yang sudah ada). Kosongkan untuk menyembunyikan tautan.
  portalUrl: ''
};
