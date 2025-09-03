const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => scope.querySelectorAll(selector);

// ----- CAROUSELS -----
$$('.carousel').forEach(carousel => {
  const track = $('.carousel-track', carousel);
  const slides = $$('.slide', track);
  const prevBtn = $('.carousel-btn.prev', carousel);
  const nextBtn = $('.carousel-btn.next', carousel);
  let index = 0;

  function slideWidth() {
    const first = slides[0];
    if (!first) return 0;
    const style = getComputedStyle(track);
    const gap = parseFloat(style.gap || '0');
    return first.getBoundingClientRect().width + gap;
  }

  function visibleCount() {
    const viewport = track.parentElement.getBoundingClientRect().width;
    const w = slides[0].getBoundingClientRect().width;
    const style = getComputedStyle(track);
    const gap = parseFloat(style.gap || '0');
    return Math.max(1, Math.floor((viewport + gap) / (w + gap)));
  }

  function updateCarousel() {
    const x = -index * slideWidth();
    track.style.transform = `translate3d(${x}px, 0, 0)`;
    prevBtn.disabled = index <= 0;
    nextBtn.disabled = index >= slides.length - visibleCount();
  }

  prevBtn.addEventListener('click', () => {
    index = Math.max(0, index - 1);
    updateCarousel();
  });

  nextBtn.addEventListener('click', () => {
    index = Math.min(slides.length - visibleCount(), index + 1);
    updateCarousel();
  });

  window.addEventListener('resize', updateCarousel);
  updateCarousel();
});

// ----- modal -----
const modal = $('#modal');
const modalOverlay = $('#modal-overlay');
const openModalBtn = $('#open-modal');
const closeModalBtn = $('#close-modal');

if (openModalBtn && modal && modalOverlay) {
  openModalBtn.addEventListener('click', () => {
    modal.classList.add('open');
    modalOverlay.classList.add('show');
  });

  closeModalBtn.addEventListener('click', () => {
    modal.classList.remove('open');
    modalOverlay.classList.remove('show');
  });

  modalOverlay.addEventListener('click', () => {
    modal.classList.remove('open');
    modalOverlay.classList.remove('show');
  });
}
