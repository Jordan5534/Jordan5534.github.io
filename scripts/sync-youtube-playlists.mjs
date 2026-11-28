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

  return episodes;
}

const current = JSON.parse(await readFile('videos.json', 'utf8'));
for (const [season, playlistId] of Object.entries(playlists)) {
  current[season] = await getPlaylistEpisodes(playlistId);
}
await writeFile('videos.json', `${JSON.stringify(current, null, 2)}\n`);

const channelVideos = await getPlaylistEpisodes(channelUploadsPlaylistId);
await writeFile('channel-videos.json', `${JSON.stringify(channelVideos, null, 2)}\n`);
