const lucien = document.querySelector('footer button');
const meow = document.querySelector('footer audio');
const statusMessage = document.querySelector('footer [role="status"]');

lucien.hidden = false;
lucien.addEventListener('click', async () => {
  statusMessage.textContent = '';
  try {
    meow.currentTime = 0;
    await meow.play();
  } catch {
    statusMessage.textContent = 'Audio unavailable.';
  }
});

const photo = document.querySelector('.lucien a');
const viewer = document.querySelector('#photo-viewer');
if (viewer.showModal) {
  photo.setAttribute('aria-haspopup', 'dialog');
  photo.addEventListener('click', event => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    viewer.showModal();
  });
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
}

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
for (const row of document.querySelectorAll('#work details')) {
  const heading = row.querySelector('summary');
  let animation;
  let expanding;
  heading.addEventListener('click', event => {
    if (reducedMotion.matches || !row.animate) return;
    event.preventDefault();

    // On a second click, reverse from the current height without snapping.
    const start = row.getBoundingClientRect().height;
    expanding = animation ? !expanding : !row.open;
    animation?.cancel();
    row.classList.add('animating');
    row.open = expanding;
    const end = row.getBoundingClientRect().height;
    row.open = true;
    animation = row.animate(
      [{height: start + 'px'}, {height: end + 'px'}],
      {duration: 300, easing: 'cubic-bezier(.22,.61,.36,1)'}
    );
    animation.onfinish = () => {
      row.open = expanding;
      row.classList.remove('animating');
      animation = null;
    };
  });
}
