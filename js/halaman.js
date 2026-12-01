/* Halaman informasi statis yang memakai tata letak bersama. */
(() => {
  const halaman = document.body.dataset.halaman;
  PT.layout(halaman);

  if (halaman === 'kontak') {
    const daftar = document.getElementById('kontak-daftar');
    daftar.innerHTML = [
      ['Email', PT.KONTAK.email],
      ['WhatsApp', PT.KONTAK.nomorWhatsApp],
      ['Media sosial', PT.KONTAK.sosial]
    ].map(([label, nilai]) => `<li><strong>${label}:</strong> ${PT.esc(nilai)}</li>`).join('');
  }

  if (halaman === 'tentang') {
    const galeri = document.querySelector('[data-galeri-wisata]');
    const foto = galeri.querySelector('.tentang-galeri-foto');
    const judul = galeri.querySelector('[data-foto-judul]');
    const destinasi = [...DESTINASI].sort((a, b) => {
      if (a.id === 'desa-wisata-penglipuran') return -1;
      if (b.id === 'desa-wisata-penglipuran') return 1;
      return a.urutan - b.urutan;
    });
    let index = 0;

    const muatFotoBerikutnya = () => {
      const gambar = new Image();
      gambar.src = PT.fotoSrc(destinasi[(index + 1) % destinasi.length]);
    };

    const tampilkanFotoBerikutnya = () => {
      const indexBerikutnya = (index + 1) % destinasi.length;
      const tempat = destinasi[indexBerikutnya];
      galeri.classList.add('is-transitioning');
      window.setTimeout(() => {
        index = indexBerikutnya;
        foto.src = PT.fotoSrc(tempat);
        foto.alt = tempat.nama;
        judul.textContent = tempat.nama;
        muatFotoBerikutnya();
        window.setTimeout(() => galeri.classList.remove('is-transitioning'), 120);
      }, 350);
    };

    muatFotoBerikutnya();
    if (destinasi.length > 1 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.setInterval(tampilkanFotoBerikutnya, 5000);
    }
  }
})();
