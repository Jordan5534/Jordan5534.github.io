import { readFile, writeFile } from 'node:fs/promises';

const apiKey = process.env.YOUTUBE_API_KEY;
if (!apiKey) throw new Error('Missing YOUTUBE_API_KEY GitHub secret.');

const playlists = {
  1: 'PLSU6WIm97HcvcWUBN82Aunj-NJJR_ua7q',
  2: 'PLSU6WIm97HcsBs_jk3Y1rEk7HWcaDQRxr',
  3: 'PLSU6WIm97HcsENXa5BAESzpiOLXnSPo2w',
  4: 'PLSU6WIm97Hcvmv87bZuJLCDbj1o4I2IHe',
  5: 'PLSU6WIm97HcsM_VKVlDpK2gbBgTRjfZ9m',
  6: 'PLDcFUOknyAns',
};
const channelUploadsPlaylistId = 'UUSYHW56nACsVK0LET3EdA1Q';
const ephemeralPlaylistId = 'PLWdBxlQMYUk8';
const montagePlaylistId = 'PLSU6WIm97Hcv0KfgEB_CQTdp_kUGVc3Xv';
const valortineClassicsPlaylistId = 'PLSU6WIm97HcvNRdBoAAwieki2dtevojQL';
const biagPlaylistId = 'PLSU6WIm97HctMDoEaWPaeUx-Fx4LGLLSV';
const tbtsPlaylistId = 'PLSU6WIm97HcuN51PwlLIEf3DU6DSte1Ry';

function formatDuration(isoDuration) {
  const match = isoDuration.match(/^PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?$/);
  if (!match) return '';
  const hours = Number(match[1] || 0);
  const minutes = Number(match[2] || 0);
  const seconds = Number(match[3] || 0);
  const totalSeconds = hours * 3600 + minutes * 60 + seconds;
  if (!totalSeconds) return '0:00';
  const displaySeconds = String(totalSeconds % 60).padStart(2, '0');
  const totalMinutes = Math.floor(totalSeconds / 60);
  if (hours || totalMinutes >= 60) {
    return `${Math.floor(totalMinutes / 60)}:${String(totalMinutes % 60).padStart(2, '0')}:${displaySeconds}`;
  }
  return `${totalMinutes}:${displaySeconds}`;
}

async function getVideoDurations(videoIds) {
  const durations = new Map();
  for (let index = 0; index < videoIds.length; index += 50) {
    const url = new URL('https://www.googleapis.com/youtube/v3/videos');
    url.search = new URLSearchParams({
      part: 'contentDetails',
      id: videoIds.slice(index, index + 50).join(','),
      key: apiKey,
    });
    const response = await fetch(url);
    if (!response.ok) throw new Error(`YouTube duration request failed: ${response.status} ${await response.text()}`);
    const data = await response.json();
    for (const item of data.items ?? []) {
      durations.set(item.id, formatDuration(item.contentDetails?.duration || ''));
    }
  }
  return durations;
}

async function getPlaylistEpisodes(playlistId) {
  const episodes = [];
  let pageToken = '';

  do {
    const url = new URL('https://www.googleapis.com/youtube/v3/playlistItems');
    url.search = new URLSearchParams({
      part: 'snippet',
      maxResults: '50',
      playlistId,
      key: apiKey,
      ...(pageToken ? { pageToken } : {}),
    });
    const response = await fetch(url);
    if (!response.ok) throw new Error(`YouTube API request failed: ${response.status} ${await response.text()}`);
    const data = await response.json();

    for (const item of data.items ?? []) {
      const youtubeId = item.snippet?.resourceId?.videoId;
      if (!youtubeId) continue;
      episodes.push({
        title: item.snippet.title,
        youtubeId,
        image: item.snippet.thumbnails?.high?.url || `https://i.ytimg.com/vi/${youtubeId}/hqdefault.jpg`,
      });
    }
    pageToken = data.nextPageToken || '';
  } while (pageToken);

  const durations = await getVideoDurations(episodes.map((episode) => episode.youtubeId));
  return episodes.map((episode) => ({
    ...episode,
    duration: durations.get(episode.youtubeId) || '',
  }));
}

const current = JSON.parse(await readFile('videos.json', 'utf8'));
for (const [season, playlistId] of Object.entries(playlists)) {
  current[season] = await getPlaylistEpisodes(playlistId);
}
await writeFile('videos.json', `${JSON.stringify(current, null, 2)}\n`);

const channelVideos = await getPlaylistEpisodes(channelUploadsPlaylistId);
await writeFile('channel-videos.json', `${JSON.stringify(channelVideos, null, 2)}\n`);

const ephemeralVideos = await getPlaylistEpisodes(ephemeralPlaylistId);
await writeFile('ephemeral-videos.json', `${JSON.stringify(ephemeralVideos, null, 2)}\n`);

const montageVideos = await getPlaylistEpisodes(montagePlaylistId);
await writeFile('montage-videos.json', `${JSON.stringify(montageVideos, null, 2)}\n`);

const valortineClassicsVideos = await getPlaylistEpisodes(valortineClassicsPlaylistId);
await writeFile('valortine-classics-videos.json', `${JSON.stringify(valortineClassicsVideos, null, 2)}\n`);

const biagVideos = await getPlaylistEpisodes(biagPlaylistId);
await writeFile('biag-videos.json', `${JSON.stringify(biagVideos, null, 2)}\n`);

const tbtsVideos = await getPlaylistEpisodes(tbtsPlaylistId);
await writeFile('tbts-videos.json', `${JSON.stringify(tbtsVideos, null, 2)}\n`);
