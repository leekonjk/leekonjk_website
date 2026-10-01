// Tell IndexNow search engines (Bing, Yandex, Seznam, Naver, and the engines
// that use Bing's index, such as DuckDuckGo) which pages changed.
// Run after a deploy:  npm run indexnow
// The key file public/<key>.txt proves we own the site.
const HOST = 'leekon.studio';
const KEY = 'fdddce095714a4cc82eb16741394c077';

const sitemap = await (await fetch(`https://${HOST}/sitemap-0.xml`)).text();
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
if (!urlList.length) throw new Error('No URLs found in the live sitemap');

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host: HOST, key: KEY, keyLocation: `https://${HOST}/${KEY}.txt`, urlList }),
});
console.log(`IndexNow: submitted ${urlList.length} URLs — HTTP ${res.status} ${res.statusText}`);
if (!res.ok) process.exit(1);
