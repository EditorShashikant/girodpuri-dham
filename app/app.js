// What an app needs and a web page does not: saving pictures, the back button, working offline.
import { Capacitor } from '@capacitor/core';
import { App } from '@capacitor/app';
import { Share } from '@capacitor/share';
import { Filesystem, Directory } from '@capacitor/filesystem';

const native = Capacitor.isNativePlatform(), home = __SITE__, here = location.origin + location.pathname.replace(/index\.html$/, '');
window.DHAM_NATIVE = native;
window.DHAM_SITE = home || (native || location.hostname === 'localhost' ? '' : here);

const declined = () => Object.assign(new Error('declined'), { code: 'declined' });
const base64 = b => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(r.result.split(',')[1]); r.onerror = no; r.readAsDataURL(b); });
async function save({ filename, data }) {
  if (native) {
    const { uri } = await Filesystem.writeFile({ path: filename.replaceAll(' ', '-'), data: await base64(data), directory: Directory.Cache });
    try { await Share.share({ files: [uri] }); } catch (e) { throw /cancel/i.test(e?.message) ? declined() : e; }
    return 'shared';
  }
  const f = new File([data], filename, { type: data.type });
  if (matchMedia('(pointer:coarse)').matches && navigator.canShare?.({ files: [f] })) { try { await navigator.share({ files: [f] }); return 'shared'; } catch (e) { if (e.name === 'AbortError') throw declined(); } }
  const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = filename; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 6e4); return 'saved';
}
window.claude = { use: async () => ({ save }) };

if (native) App.addListener('backButton', () => { const p = document.getElementById('panel'); if (p && !p.hidden) document.getElementById('pclose').click(); else App.minimizeApp(); });
else if ('serviceWorker' in navigator && window.isSecureContext) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
