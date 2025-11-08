let currentIndex = 0;
let currentCategory = 'all';
let visibleImages = [];
const allImages = document.querySelectorAll('.gallery img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');

function openLightbox(element) {
  lightbox.style.display = "flex";
  lightboxImg.src = element.src;
  visibleImages = Array.from(allImages).filter(img => img.style.display !== 'none');
  currentIndex = visibleImages.indexOf(element);
}
function closeLightbox() {
  lightbox.style.display = "none";
}
function changeImage(direction) {
  if (visibleImages.length === 0) return;
  currentIndex += direction;
  if (currentIndex < 0) currentIndex = visibleImages.length - 1;
  if (currentIndex >= visibleImages.length) currentIndex = 0;
  lightboxImg.src = visibleImages[currentIndex].src;
}
function filterImages(category) {
  currentCategory = category;
  const buttons = document.querySelectorAll('.filter-buttons button');
  buttons.forEach(btn => btn.classList.remove('active'));
  event.target.classList.add('active');
  allImages.forEach(img => {
    img.style.display = (category === 'all' || img.classList.contains(category)) ? 'block' : 'none';
  });
  visibleImages = Array.from(allImages).filter(img => img.style.display !== 'none');
}
