// How many people did today's darshan. Only numbers are kept: no name, no phone, no place, nothing about who came.
// It works with a Firebase Realtime Database that follows firebase-rules.json. Leave the address empty to switch counting off.
const ADDRESS = '';
const base = () => (window.DHAM_COUNT ?? ADDRESS).replace(/\/+$/, ''), place = typeof __TEST__ !== 'undefined' && __TEST__ ? 'test' : 'live';
const call = (path, o = {}) => fetch(`${base()}/${place}/${path}.json`, { ...o, signal: AbortSignal.timeout(8000) }).then(r => { if (!r.ok) throw new Error(r.status); return r.json(); });
export const counting = () => !!base();
// Read the number, write it back one higher. The rules accept only "one more than now", so when two phones write together the second is refused and tries again.
export async function add(day, what) {
  if (!counting()) throw new Error('off');
  for (let i = 0; ; i++) { const n = await call(`${day}/${what}`) | 0; try { return await call(`${day}/${what}`, { method: 'PUT', body: String(n + 1), keepalive: true }); } catch (e) { if (i > 5) throw e; await new Promise(f => setTimeout(f, 150 + Math.random() * 500 * (i + 1))); } }
}
export const darshans = day => counting() ? call(`${day}/darshan`).then(n => n | 0) : Promise.reject(new Error('off'));
