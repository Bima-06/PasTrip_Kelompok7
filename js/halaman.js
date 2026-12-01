/* Halaman informasi statis yang memakai tata letak bersama. */
(() => {
  const halaman = document.body.dataset.halaman;
  PT.layout(halaman);

  if (halaman === 'kontak') {
    const daftar = document.getElementById('kontak-daftar');
    daftar.innerHTML = [
      ['Email', PT.KONTAK.email],
      ['WhatsApp', PT.KONTAK.wa],
      ['Telepon', PT.KONTAK.tel]
    ].map(([label, nilai]) => `<li><strong>${label}:</strong> ${PT.esc(nilai)}</li>`).join('');
  }
})();
