const photos = [
  { file: 'mountains', title: 'Alpine ridges', category: 'Nature', alt: 'Jagged mountain peaks under clouds' },
  { file: 'bridge', title: 'Across the bay', category: 'City', alt: 'Golden Gate Bridge spanning the bay' },
  { file: 'fox', title: 'Red fox', category: 'Wildlife', alt: 'A red fox in the wild' },
  { file: 'forest', title: 'Forest light', category: 'Nature', alt: 'Sunlight falling through a green forest' },
  { file: 'building', title: 'Looking up', category: 'City', alt: 'Glass office towers seen from below' },
  { file: 'deer', title: 'The stag', category: 'Wildlife', alt: 'A deer with antlers outdoors' },
  { file: 'coast', title: 'Breaking waves', category: 'Nature', alt: 'Waves breaking over a rocky shore' },
  { file: 'city', title: 'City streets', category: 'City', alt: 'Buildings along an urban street' },
  { file: 'elephant', title: 'Elephants at sunset', category: 'Wildlife', alt: 'Two elephants on grassland at sunset' }
];

const gallery = document.querySelector('#gallery');
const count = document.querySelector('#photo-count');
const filters = document.querySelectorAll('[data-category]');
const lightbox = document.querySelector('#lightbox');
const fullPhoto = document.querySelector('#full-photo');
const photoTitle = document.querySelector('#photo-title');
const photoPosition = document.querySelector('#photo-position');
let visiblePhotos = photos;
let activeIndex = 0;

function imagePath(photo) {
  return `images/${photo.file}.jpg`;
}

function showPhoto(index) {
  activeIndex = (index + visiblePhotos.length) % visiblePhotos.length;
  const photo = visiblePhotos[activeIndex];
  fullPhoto.src = imagePath(photo);
  fullPhoto.alt = photo.alt;
  photoTitle.textContent = photo.title;
  photoPosition.textContent = `${activeIndex + 1} / ${visiblePhotos.length}`;
}

function createCard(photo, index) {
  const card = document.createElement('button');
  card.type = 'button';
  card.className = 'photo-card';
  card.innerHTML = `
    <img src="${imagePath(photo)}" alt="${photo.alt}" ${index > 2 ? 'loading="lazy"' : ''}>
    <span class="caption">
      <span class="caption-text">
        <span class="category">${photo.category}</span>
        <span class="photo-name">${photo.title}</span>
      </span>
      <span class="expand" aria-hidden="true">↗</span>
    </span>`;
  card.addEventListener('click', () => {
    showPhoto(index);
    lightbox.showModal();
  });
  return card;
}

function renderGallery(category) {
  visiblePhotos = category === 'All' ? photos : photos.filter(photo => photo.category === category);
  gallery.replaceChildren(...visiblePhotos.map(createCard));
  count.textContent = `${visiblePhotos.length} photos`;
}

filters.forEach(filter => {
  filter.addEventListener('click', () => {
    filters.forEach(button => button.setAttribute('aria-pressed', String(button === filter)));
    renderGallery(filter.dataset.category);
  });
});

document.querySelector('#close').addEventListener('click', () => lightbox.close());
document.querySelector('#previous').addEventListener('click', () => showPhoto(activeIndex - 1));
document.querySelector('#next').addEventListener('click', () => showPhoto(activeIndex + 1));
lightbox.addEventListener('click', event => {
  if (event.target === lightbox) lightbox.close();
});
lightbox.addEventListener('keydown', event => {
  if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
    event.preventDefault();
    showPhoto(activeIndex + (event.key === 'ArrowLeft' ? -1 : 1));
  }
});

renderGallery('All');
