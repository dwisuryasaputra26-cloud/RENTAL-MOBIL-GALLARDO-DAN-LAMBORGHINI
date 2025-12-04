// Pesan sambutan interaktif
window.onload = function() {
  alert("Selamat datang di Website Sales Mobil Gallardo!");
};

// Efek klik pada gambar
const gambar = document.querySelectorAll('.grid-gambar img');
gambar.forEach(img => {
  img.addEventListener('click', () => {
    alert("Kamu melihat " + img.alt);
  });
});