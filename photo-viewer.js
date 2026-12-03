const viewer = document.querySelector('.photo-viewer');
const enlarged = viewer.querySelector('img');
const closeButton = viewer.querySelector('[autofocus]');
const previous = viewer.querySelector('.prev');
const next = viewer.querySelector('.next');
const photos = Array.from(document.querySelectorAll('.case-study .photo-link'));
let current = 0;

function showPhoto(index) {
  if (index < 0 || index >= photos.length) return;
  current = index;
  const link = photos[index];
  enlarged.alt = link.querySelector('img').alt;
  enlarged.src = link.href;
  previous.hidden = index === 0;
  next.hidden = index === photos.length - 1;
  if (document.activeElement === previous && previous.hidden) next.focus();
  if (document.activeElement === next && next.hidden) previous.focus();
}

document.querySelector('.case-study').addEventListener('click', event => {
  const link = event.target.closest('.photo-link');
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  link.focus({ preventScroll: true });
  showPhoto(photos.indexOf(link));
  viewer.showModal();
  closeButton.focus();
});

previous.addEventListener('click', () => showPhoto(current - 1));
next.addEventListener('click', () => showPhoto(current + 1));
viewer.addEventListener('keydown', event => {
  if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
  event.preventDefault();
  showPhoto(current + (event.key === 'ArrowLeft' ? -1 : 1));
});
closeButton.addEventListener('click', () => viewer.close());
viewer.addEventListener('close', () => enlarged.removeAttribute('src'));
