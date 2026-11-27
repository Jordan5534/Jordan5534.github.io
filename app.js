const videos = [
  {
    title: 'The 2nd Addition',
    series: 'Season 4 · Episode 01',
    type: 'featured',
    tone: 'blue',
  },
  {
    title: 'To Shoot a Bird',
    series: 'Season 4 · Episode 02',
    type: 'featured',
    tone: 'gold',
  },
  {
    title: 'The Messiest Challenge',
    series: 'Season 4 · Episode 03',
    type: 'featured',
    tone: 'orange',
  },
  {
    title: 'Two Kids Sword Fighting',
    series: 'Season 4 · Episode 04',
    type: 'featured',
    tone: 'purple',
  },
  {
    title: 'The Great Backyard Experiment',
    series: 'Season 4 · Episode 05',
    type: 'featured',
    tone: 'green',
  },
  {
    title: 'Welcome to the Crazy Crew',
    series: 'New this week',
    type: 'latest',
    tone: 'pink',
  },
  {
    title: 'Can We Actually Build This?',
    series: 'New this week',
    type: 'latest',
    tone: 'cyan',
  },
  {
    title: 'Jay Cube Takes Over',
    series: 'New this week',
    type: 'latest',
    tone: 'red',
  },
  {
    title: 'A Day With Dr. Brenner',
    series: 'New this week',
    type: 'latest',
    tone: 'yellow',
  },
  {
    title: 'The Impossible Taste Test',
    series: 'New this week',
    type: 'latest',
    tone: 'violet',
  },
  {
    title: 'Adventures Begin',
    series: 'Dr. Brenner & Jay Cube',
    type: 'classic',
    tone: 'blue',
  },
  {
    title: 'The Mystery Machine',
    series: 'Dr. Brenner & Jay Cube',
    type: 'classic',
    tone: 'orange',
  },
  {
    title: 'Road Trip Rules',
    series: 'Dr. Brenner & Jay Cube',
    type: 'classic',
    tone: 'green',
  },
  {
    title: 'Mission: Possible',
    series: 'Dr. Brenner & Jay Cube',
    type: 'classic',
    tone: 'purple',
  },
];
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
const keepAtTop = () => window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
keepAtTop();
window.addEventListener('load', keepAtTop, { once: true });
window.addEventListener('pageshow', keepAtTop, { once: true });
setTimeout(keepAtTop, 0);
setTimeout(keepAtTop, 1600);
const artwork = './assets/channel-art.png';
function card(video, index) {
  return `<article class="card" data-title="${video.title.toLowerCase()}"><div class="thumb tone-${video.tone}"><img src="${artwork}" alt="${video.title}" loading="lazy" /></div></article>`;
}
function draw() {
  ['featured', 'latest', 'classic'].forEach((type) => {
    const rail = document.querySelector(`#${type}-rail`);
    rail.innerHTML = videos
      .filter((v) => v.type === type)
      .map(card)
      .join('');
  });
}
draw();
const search = document.querySelector('#search');
search.addEventListener('input', (e) => {
  const query = e.target.value.toLowerCase().trim();
  document
    .querySelectorAll('.card')
    .forEach((c) => (c.hidden = query && !c.dataset.title.includes(query)));
});
document.querySelectorAll('.circle').forEach((button) =>
  button.addEventListener('click', () => {
    const rail = button.closest('.section-heading').nextElementSibling;
    rail.scrollBy({
      left: button.dataset.direction === 'next' ? 500 : -500,
      behavior: 'smooth',
    });
  }),
);
const started = performance.now();
const reveal = () => {
  const remaining = Math.max(0, 1450 - (performance.now() - started));
  setTimeout(() => {
    const loader = document.querySelector('#loader');
    loader.classList.add('is-hidden');
    document.querySelector('#site-shell').classList.add('ready');
    document.querySelector('#site-shell').setAttribute('aria-hidden', 'false');
    setTimeout(() => {
      loader.style.visibility = 'hidden';
    }, 1250);
  }, remaining);
};

// Preload every image currently used by the page, including lazy catalog artwork.
const imageSources = [
  ...new Set([
    './assets/channel-art.png',
    ...[...document.images].map((image) => image.currentSrc || image.src),
  ]),
];
const imageLoads = imageSources.map(
  (source) =>
    new Promise((resolve) => {
      const image = new Image();
      image.onload = resolve;
      image.onerror = resolve;
      image.src = source;
    }),
);
// Start the loader exit first; the episode rows fade in immediately after it clears.
setTimeout(reveal, 0);
