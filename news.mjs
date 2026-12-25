// Once a day: collects headlines about the Satnami community from news sites' own public feeds into www/news.json.
// Only the headline, the source, the date and the link are kept; the story is read on the news site itself.
import { readFile, writeFile } from 'node:fs/promises';

const Q = ['सतनामी', 'घासीदास', 'गिरौदपुरी'], wp = (name, host) => Q.map(q => [name, `https://${host}/?s=${encodeURIComponent(q)}&feed=rss2`, host]);
const FEEDS = [...wp('Lalluram', 'lalluram.com'), ...wp('Forward Press', 'www.forwardpress.in'), ...wp('Dakshin Kosal Today', 'dakshinkosaltoday.com'), ...wp('Bastar News', 'bastarnews.org'), ...wp('CG Wall', 'www.cgwall.com'), ...wp('Clipper 28', 'clipper28.com'), ...wp('Janta Se Rishta', 'jantaserishta.com'),
  ['IBC24', 'https://www.ibc24.in/feed', 'ibc24.in'], ['News18 Chhattisgarh', 'https://hindi.news18.com/rss/khabar/chhattisgarh/chhattisgarh.xml', 'news18.com'], ['Dainik Bhaskar', 'https://www.bhaskar.com/rss-v1--category-2314.xml', 'bhaskar.com'], ['Hari Bhoomi', 'https://www.haribhoomi.com/feed', 'haribhoomi.com'], ['Amar Ujala', 'https://www.amarujala.com/rss/chhattisgarh.xml', 'amarujala.com'], ['Hindustan', 'https://api.livehindustan.com/feeds/rss/chhattisgarh/rssfeed.xml', 'livehindustan.com']];
// the headline itself must be about the community
const ABOUT = /सतनामी|सतनाम\s*(पंथ|समाज|धर्म|भवन|संदेश)|घासीदास|गिरौदपुरी|गिरौधपुरी|जैतखा|पंथी\s*(नृत्य|गीत|नर्तक)|बालकदास|मिनीमाता|satnami|ghasidas|girodpuri|giraudpuri|jaitkham|panthi/i;
// places that only carry the Guru's name, and stories of crime, death and quarrel, do not belong in a place of prayer
const NOT = /विश्वविद्यालय|यूनिवर्सिटी|संग्रहालय|टाइगर|रिजर्व|राष्ट्रीय उद्यान|नेशनल पार्क|अभयारण्य|बाघ|कुलपति|university|museum|tiger|हत्या|मौत|शव|दुष्कर्म|रेप|बलात्कार|छेड़|मारपीट|पीटा|पिटाई|हमला|चाकू|गिरफ्तार|आरोपी|एफआईआर|FIR|थाना|पुलिस|गाली|गलौज|आत्महत्या|फांसी|हादसा|दुर्घटना|हिंसा|आगजनी|दंगा|भड़क|आक्रोश|बवाल|विवाद|अपमान|आपत्तिजनक|अभद्र|तोड़फोड़|जहर|चुनाव|भाजपा|कांग्रेस|murder|rape|arrest|killed|dead|violence|assault/i;
const DAYS = 120, MOST = 40, UA = { 'user-agent': 'SatnamDhamNews/1.0 (+https://github.com/EditorShashikant/girodpuri-dham)' };
const text = async u => { const r = await fetch(u, { headers: UA, signal: AbortSignal.timeout(25000) }); if (!r.ok) throw new Error(r.status); return r.text(); };
const plain = s => s.replace(/<!\[CDATA\[|\]\]>/g, '').replace(/<[^>]*>/g, ' ').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&#x([\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16))).replace(/&(amp|quot|apos|lt|gt|nbsp);/g, (_, k) => ({ amp: '&', quot: '"', apos: '’', lt: '‹', gt: '›', nbsp: ' ' })[k]).replace(/\s+/g, ' ').trim();
const part = (x, t) => plain((new RegExp(`<${t}[^>]*>([\\s\\S]*?)</${t}>`).exec(x) || [])[1] || '');
const hide = (await readFile('news-hide.txt', 'utf8').catch(() => '')).split('\n').map(s => s.trim()).filter(s => s && !s.startsWith('#'));
const good = n => ABOUT.test(n.t) && !NOT.test(n.t) && !hide.some(x => n.u.includes(x) || n.t.includes(x)) && Date.now() - Date.parse(n.d) < DAYS * 864e5 && Date.parse(n.d) < Date.now() + 864e5;

let old = []; try { old = JSON.parse(await text(process.env.DHAM_SITE + 'news.json')).items || []; } catch { /* the first run */ }
const found = [];
for (const [s, u, host] of FEEDS) try {
  const items = (await text(u)).match(/<item[\s>][\s\S]*?<\/item>/g) || []; let k = 0;
  for (const x of items) { const t = part(x, 'title').slice(0, 220), d = new Date(part(x, 'pubDate')), l = part(x, 'link'); let url; try { url = new URL(l); } catch { continue; } if (url.protocol !== 'https:' || !(url.hostname === host || url.hostname.endsWith('.' + host.replace(/^www\./, '')) || url.hostname === host.replace(/^www\./, '')) || isNaN(d)) continue; const n = { t, u: url.href, s, d: d.toISOString().slice(0, 10) }; if (process.env.SHOW && ABOUT.test(t) && !good(n)) console.log('   left out:', n.d, t.slice(0, 100)); if (good(n)) { found.push(n); k++; } }
  console.log(s, items.length, 'items,', k, 'kept');
} catch (e) { console.log(s, 'not reached:', e.message); }
const seen = new Set(), key = n => n.t.replace(/[^\p{L}\p{N}]/gu, '').slice(0, 60), items = [...found, ...old.filter(good)].sort((a, b) => a.d < b.d ? 1 : -1).filter(n => !seen.has(n.u) && !seen.has(key(n)) && seen.add(n.u) && seen.add(key(n))).slice(0, MOST);
await writeFile('www/news.json', JSON.stringify({ at: new Date().toISOString(), items })); console.log('news.json:', items.length); if (process.env.SHOW) for (const n of items) console.log('  +', n.d, n.s, '|', n.t);
