// Tunggu sampai halaman selesai dimuat
document.addEventListener('DOMContentLoaded', function() {
  
  // Ambil tombol
  const btnMasuk = document.getElementById('btnMasuk');
  const btnTentang = document.getElementById('btnTentang');

  // Event klik tombol Masuk
  btnMasuk.addEventListener('click', function(e) {
    e.preventDefault(); // Mencegah link langsung pindah
    // Efek transisi (opsional)
    document.body.style.opacity = 0;
    setTimeout(() => {
      window.location.href = 'menu.html';
    }, 500); // Pindah halaman setelah 0.5 detik
  });

  // Event klik tombol Tentang Kami
  btnTentang.addEventListener('click', function(e) {
    e.preventDefault();
    document.body.style.opacity = 0;
    setTimeout(() => {
      window.location.href = 'tentang.html';
    }, 500);
  });

  

});
