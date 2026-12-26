// What an app needs and a web page does not: saving pictures, the back button, working offline.
import { Capacitor, SystemBars } from '@capacitor/core';
import { App } from '@capacitor/app';
import { Share } from '@capacitor/share';
import { Filesystem, Directory } from '@capacitor/filesystem';
import { LocalNotifications as Notes } from '@capacitor/local-notifications';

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
if (native) {
  Notes.createChannel({ id: 'dham', name: 'Mela and darshan', importance: 4 }).catch(() => {});
  window.DHAM_NOTIFY = {   // the page says what to announce and when; here it is handed to Android
    allow: async () => (await Notes.checkPermissions()).display === 'granted' || (await Notes.requestPermissions()).display === 'granted',
    set: async list => { const { notifications: old } = await Notes.getPending(); if (old.length) await Notes.cancel({ notifications: old.map(n => ({ id: n.id })) }); if (list.length) await Notes.schedule({ notifications: list.map(n => ({ id: n.id, title: n.title, body: n.body, channelId: 'dham', schedule: { at: n.at, allowWhileIdle: true } })) }); }
  };
}
window.claude = { use: async () => ({ save }) };

// some phones bring their own bars back after a dialog or a switch between apps: hide them again
const full = () => SystemBars.hide().catch(() => {}); if (native) { full(); App.addListener('resume', full); addEventListener('focus', full); }
if (native) App.addListener('backButton', () => { if (!window.DHAM_BACK?.()) App.minimizeApp(); });
else if (!__TEST__ && 'serviceWorker' in navigator && window.isSecureContext) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
