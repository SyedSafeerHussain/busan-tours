// Show only gallery images matching the selected destination filter.
const filterButtons = document.querySelectorAll('.filter-btn');
const galleryImages = document.querySelectorAll('#galleryGrid img');

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    filterButtons.forEach((b) => b.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;

    galleryImages.forEach((img) => {
      if (filter === 'all' || img.dataset.category === filter) {
        img.classList.remove('hidden');
      } else {
        img.classList.add('hidden');
      }
    });
  });
});

// Open selected gallery images in a lightbox and close it on user dismissal.
const galleryGrid = document.getElementById('galleryGrid');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

galleryGrid.addEventListener('click', (event) => {
  if (event.target.tagName === 'IMG') {
    lightboxImg.src = event.target.src;
    lightbox.classList.add('active');
  }
});

lightboxClose.addEventListener('click', () => lightbox.classList.remove('active'));
lightbox.addEventListener('click', (event) => {
  if (event.target === lightbox) lightbox.classList.remove('active');
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') lightbox.classList.remove('active');
});

// Render the tour route map and add a marker with details for each destination.
const map = L.map('map').setView([35.173, 129.118], 14);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

const spots = [
  { name: 'Suyeong Historical Park', coords: [35.1704, 129.1142], desc: 'Stop 1: Joseon-era naval history & peaceful park.' },
  { name: 'F1963', coords: [35.1771, 129.1150], desc: 'Stop 2: Restored wire factory, bamboo garden & bookstore.' },
  { name: 'APEC Naru Park', coords: [35.1715, 129.1246], desc: 'Stop 3: Quiet riverside walk & modern sculptures.' }
];

spots.forEach((spot) => {
  L.marker(spot.coords)
    .addTo(map)
    .bindPopup(`<strong>${spot.name}</strong><br>${spot.desc}`);
});