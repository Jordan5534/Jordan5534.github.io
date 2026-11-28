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
    title: 'Scroll Test 01',
    series: 'Testing card row',
    type: 'featured',
    tone: 'blue',
  },
  {
    title: 'Scroll Test 02',
    series: 'Testing card row',
    type: 'featured',
    tone: 'gold',
  },
  {
    title: 'Scroll Test 03',
    series: 'Testing card row',
    type: 'featured',
    tone: 'orange',
  },
  {
    title: 'Scroll Test 04',
    series: 'Testing card row',
    type: 'featured',
    tone: 'purple',
  },
  {
    title: 'Scroll Test 05',
    series: 'Testing card row',
    type: 'featured',
    tone: 'green',
  },
  {
    title: 'Scroll Test 06',
    series: 'Testing card row',
    type: 'featured',
    tone: 'pink',
  },
  {
    title: 'Scroll Test 07',
    series: 'Testing card row',
    type: 'featured',
    tone: 'cyan',
  },
  {
    title: 'Scroll Test 08',
    series: 'Testing card row',
    type: 'featured',
    tone: 'red',
  },
  {
    title: 'Scroll Test 09',
    series: 'Testing card row',
    type: 'featured',
    tone: 'yellow',
  },
  {
    title: 'Scroll Test 10',
    series: 'Testing card row',
    type: 'featured',
    tone: 'violet',
  },
  {
    title: 'Scroll Test 11',
    series: 'Testing card row',
    type: 'featured',
    tone: 'blue',
  },
  {
    title: 'Scroll Test 12',
    series: 'Testing card row',
    type: 'featured',
    tone: 'orange',
  },
  {
    title: 'Seeing the Hollywood sign .!!!!',
    series: 'New this week',
    type: 'latest',
    tone: 'pink',
    youtubeId: 'SgDc1hoW1fE',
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
  const externalAttribute = video.externalUrl
    ? ` data-external-url="${video.externalUrl}"`
    : '';
  const youtubeAttribute = video.youtubeId
    ? ` data-youtube-id="${video.youtubeId}"`
    : '';
  const clickHandler = video.youtubeId
    ? ' onclick="playCardVideo(this)"'
    : video.externalUrl
      ? ' onclick="openExternalCard(this)"'
      : '';
  return `<article class="card" data-title="${video.title.toLowerCase()}"${externalAttribute}${youtubeAttribute}${clickHandler}><div class="thumb tone-${video.tone}"><img src="${artwork}" alt="${video.title}" loading="lazy" /></div></article>`;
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
function playCardVideo(card) {
  const params = new URLSearchParams({
    title: 'The 2nd Addition',
    description: 'Jordan puts his little computer to work while the crew turns one simple idea into a completely unpredictable experiment.',
  });
  if (card.dataset.youtubeId) {
    params.set('title', 'Seeing the Hollywood sign.!!!!');
    params.set('description', 'We just had to make a video when we saw it.');
    params.set('youtube', card.dataset.youtubeId);
  }
  window.location.href = `video.html?${params.toString()}`;
}
window.playCardVideo = playCardVideo;
function openExternalCard(card) {
  window.open(card.dataset.externalUrl, '_blank', 'noopener,noreferrer');
}
window.openExternalCard = openExternalCard;
document.querySelectorAll('.arrow-vane.upper').forEach((vane) => {
  vane.setAttribute('d', 'M9 19L11 15L19 13L17 17L21 18L17 19H9Z');
});
document.querySelectorAll('.arrow-vane.lower').forEach((vane) => {
  vane.setAttribute('d', 'M9 21L11 25L19 27L17 23L21 22L17 21H9Z');
});
document.querySelectorAll('.arrow-shaft').forEach((shaft) => {
  shaft.setAttribute('d', 'M16 20H95');
});
const search = document.querySelector('#search');
const searchResults = document.querySelector('#search-results');
let channelVideos = [];
let channelVideosPromise;

const escapeHtml = (value) => String(value).replace(/[&<>'"]/g, (character) => ({
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  "'": '&#39;',
  '"': '&quot;',
}[character]));

function renderSearchResults(query) {
  if (!query) {
    searchResults.hidden = true;
    searchResults.innerHTML = '';
    return;
  }
  const matches = channelVideos
    .filter((video) => String(video.title || '').toLowerCase().includes(query));
  searchResults.hidden = false;
  searchResults.innerHTML = matches.length
    ? matches.map((video) => {
      const image = video.image || `https://i.ytimg.com/vi/${encodeURIComponent(video.youtubeId)}/hqdefault.jpg`;
      return `<a class="search-result" href="./video.html?title=${encodeURIComponent(video.title)}&youtube=${encodeURIComponent(video.youtubeId)}&autoplay=1&back=index.html"><img src="${escapeHtml(image)}" alt="" /><span>${escapeHtml(video.title)}</span></a>`;
    }).join('')
    : '<p class="search-empty">No videos found</p>';
}

search.addEventListener('input', (e) => {
  const query = e.target.value.toLowerCase().trim();
  loadChannelVideos().then(() => renderSearchResults(query));
});
function loadChannelVideos() {
  if (channelVideosPromise) return channelVideosPromise;
  channelVideosPromise = fetch('./channel-videos.json?catalog=latest', { cache: 'no-store' })
    .then((response) => response.ok ? response.json() : Promise.reject(new Error('Channel video data unavailable')))
    .catch(() => fetch('./videos.json', { cache: 'no-store' }))
    .then((response) => response.ok ? response.json() : Promise.reject(new Error('Video data unavailable')))
    .then((data) => {
      channelVideos = Array.isArray(data) ? data : Object.values(data).flat();
      return channelVideos;
    })
    .catch(() => {
      channelVideos = videos.filter((video) => video.youtubeId);
      return channelVideos;
    });
  return channelVideosPromise;
}
loadChannelVideos().then(() => renderSearchResults(search.value.toLowerCase().trim()));
function updateArrowState(rail) {
  const wrap = rail.closest('.rail-wrap');
  const previous = wrap.querySelector('.previous');
  const next = wrap.querySelector('.next');
  const maxScroll = rail.scrollWidth - rail.clientWidth;
  previous.hidden = rail.scrollLeft <= 1;
  next.hidden = maxScroll <= 1 || rail.scrollLeft >= maxScroll - 1;
}
function scrollRail(button) {
  const rail = document.querySelector(`#${button.dataset.rail}`);
  const distance = Math.max(rail.clientWidth * 0.82, 500);
  const direction = button.dataset.direction === 'next' ? 1 : -1;
  const maxScroll = rail.scrollWidth - rail.clientWidth;
  const start = rail.scrollLeft;
  const target = Math.max(0, Math.min(maxScroll, start + distance * direction));
  const duration = 720;
  const startedAt = performance.now();

  if (rail.__scrollAnimation) clearInterval(rail.__scrollAnimation);

  const animate = (now) => {
    const progress = Math.min(1, (now - startedAt) / duration);
    const eased =
      progress < 0.5
        ? 4 * progress * progress * progress
        : 1 - Math.pow(-2 * progress + 2, 3) / 2;
    rail.scrollLeft = start + (target - start) * eased;
    updateArrowState(rail);
    if (progress >= 1) {
      clearInterval(rail.__scrollAnimation);
      rail.__scrollAnimation = null;
    }
  };

  rail.__scrollAnimation = setInterval(() => animate(performance.now()), 16);
  animate(performance.now());
}
window.scrollRail = scrollRail;
document.querySelectorAll('.rail').forEach((rail) => {
  updateArrowState(rail);
  rail.addEventListener('scroll', () => updateArrowState(rail));
});
window.addEventListener('resize', () =>
  document.querySelectorAll('.rail').forEach(updateArrowState),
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
      const content = document.querySelector('.content');
      content.style.setProperty('transition', 'none', 'important');
      content.style.setProperty('opacity', '1', 'important');
      content.style.setProperty('transform', 'translateY(0)', 'important');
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
