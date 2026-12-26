// Puts the whole dham (3D library, fonts, voices, music) into www/, so nothing is fetched from another site.
import { build } from 'esbuild';
import { cp, mkdir, readFile, readdir, rm, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';

const site = (process.env.DHAM_SITE || '').trim();   // the web address that people share; filled in by the GitHub build
const test = !!process.env.DHAM_TEST_COPY;   // the separate test copy: says so on screen and leaves the real site's offline files alone
await rm('www', { recursive: true, force: true }); await mkdir('www/icons', { recursive: true }); await mkdir('www/fonts');
await build({ entryPoints: { app: 'app/app.js', main: 'site/main.js' }, outdir: 'www', bundle: true, minify: true, format: 'esm', target: 'es2022', define: { __SITE__: JSON.stringify(site), __TEST__: JSON.stringify(test) }, legalComments: 'eof' });
for (const d of ['voices', 'music', 'voices.json']) await cp('site/' + d, 'www/' + d, { recursive: true });
for (const f of ['icon-192', 'icon-512', 'maskable-512', 'apple-180']) await cp(`app/icons/${f}.png`, `www/icons/${f}.png`);
const fonts = await readFile('app/fonts.css', 'utf8');
for (const [, f, pk] of fonts.matchAll(/fonts\/((mukta|tiro-devanagari-hindi)-[^)]+)/g)) await cp(`node_modules/@fontsource/${pk}/files/${f}`, 'www/fonts/' + f);
await writeFile('www/app.css', fonts + await readFile('app/app.css', 'utf8')); await cp('app/manifest.webmanifest', 'www/manifest.webmanifest');

let html = await readFile('site/index.html', 'utf8');
const swap = (a, b) => { const n = html.replace(a, () => b); if (n === html) throw new Error('index.html changed, cannot find ' + a); html = n; };
swap(/<meta name="claude:search" content="([^"]*)">/, '<meta name="description" content="Walk through Girodpuri Dham in 3D: the great Jaitkham, the Guru Gaddi, the Panthi dance and a two-minute daily darshan.">');
swap('width=device-width,initial-scale=1', 'width=device-width,initial-scale=1,viewport-fit=cover');
swap(/<link rel="stylesheet" href="https:\/\/fonts\.googleapis[^>]*>/, '<link rel="manifest" href="manifest.webmanifest"><link rel="icon" href="icons/icon-192.png"><link rel="apple-touch-icon" href="icons/apple-180.png"><meta name="theme-color" content="#12302d"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Satnam Dham">');
swap(/<script type="importmap">[\s\S]*?<\/script>/, '');
swap('</head>', '<link rel="stylesheet" href="app.css"></head>');
swap(/<script type="module" src="[^"]*main\.js"><\/script>/, '<script type="module" src="app.js"></script><script type="module" src="main.js"></script>');
if (test) { swap('</head>', '<meta name="robots" content="noindex"><style>#testcopy{position:fixed;left:50%;top:calc(var(--top,0px) + 4px);transform:translateX(-50%);z-index:99;pointer-events:none;background:#b3261e;color:#fff;font:600 11px/1 system-ui,sans-serif;padding:4px 9px;border-radius:99px}</style></head>'); swap('</body>', '<div id="testcopy">Test copy</div></body>'); }
await writeFile('www/index.html', html);

const files = (await readdir('www', { recursive: true, withFileTypes: true })).filter(f => f.isFile()).map(f => (f.parentPath + '/' + f.name).replaceAll('\\', '/').replace(/^.*?www\//, '')).sort(), sum = createHash('sha256');
for (const f of files) sum.update(f).update(await readFile('www/' + f)); const version = sum.digest('hex').slice(0, 12);
await writeFile('www/sw.js', (await readFile('app/sw.js', 'utf8')).replace('__VERSION__', version).replace('__FILES__', JSON.stringify(['./', ...files.filter(f => !f.startsWith('voices/day/'))])));
console.log(`www ready: ${files.length} files, version ${version}, shares ${site || '(no address yet)'}`);
