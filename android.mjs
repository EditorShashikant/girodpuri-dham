// Makes the Android project from Capacitor's own template and gives it the dham's name, icon, opening screen and version.
import { execFileSync } from 'node:child_process';
import { cp, readFile, readdir, rm, writeFile } from 'node:fs/promises';

const cap = (...a) => execFileSync(process.execPath, ['node_modules/@capacitor/cli/bin/capacitor', ...a], { stdio: 'inherit' });
await rm('android', { recursive: true, force: true }); cap('add', 'android'); cap('sync', 'android');
const app = 'android/app/', res = app + 'src/main/res/';
const edit = async (f, ...L) => { let s = await readFile(f, 'utf8'); for (const [a, b] of L) { if (!s.includes(a)) throw new Error(`${f}: cannot find ${a}`); s = s.replace(a, () => b); } await writeFile(f, s); };

// icon and opening screen
for (const d of await readdir(res)) if (/^drawable-/.test(d) || /^mipmap-(m|h|xh|xxh)dpi$/.test(d)) await rm(res + d, { recursive: true });
await rm(res + 'drawable/splash.png'); await rm(res + 'drawable/ic_launcher_background.xml', { force: true });
for (const n of ['ic_launcher', 'ic_launcher_round']) await cp('app/icons/icon-192.png', res + `mipmap-xxxhdpi/${n}.png`);
await cp('app/icons/foreground-432.png', res + 'mipmap-xxxhdpi/ic_launcher_foreground.png');
await writeFile(res + 'values/ic_launcher_background.xml', '<?xml version="1.0" encoding="utf-8"?>\n<resources>\n    <color name="ic_launcher_background">#14706A</color>\n</resources>\n');
await writeFile(res + 'drawable/splash.xml', '<?xml version="1.0" encoding="utf-8"?>\n<layer-list xmlns:android="http://schemas.android.com/apk/res/android">\n    <item android:drawable="@color/ic_launcher_background" />\n    <item><bitmap android:gravity="center" android:src="@mipmap/ic_launcher_foreground" /></item>\n</layer-list>\n');
await writeFile(res + 'drawable/ic_note.xml', '<vector xmlns:android="http://schemas.android.com/apk/res/android" android:width="24dp" android:height="24dp" android:viewportWidth="24" android:viewportHeight="24">\n    <path android:fillColor="#FFFFFF" android:pathData="M11,2h2v1h7v7h-7v7h-2zM7,17h10v2H7zM5,19h14v3H5z" />\n</vector>\n');
await edit(res + 'values/styles.xml', ['<item name="android:background">@drawable/splash</item>', '<item name="android:background">@drawable/splash</item>\n        <item name="windowSplashScreenBackground">@color/ic_launcher_background</item>\n        <item name="windowSplashScreenAnimatedIcon">@mipmap/ic_launcher_foreground</item>']);

// version, and a fixed test signature so that a new test version installs over the old one
const { version } = JSON.parse(await readFile('package.json', 'utf8')), build = +process.env.GITHUB_RUN_NUMBER || 1;
await cp('app/test.keystore', app + 'test.keystore');
await edit(app + 'build.gradle', ['versionCode 1', `versionCode ${build}`], ['versionName "1.0"', `versionName "${version}"`],
  ['    buildTypes {', `    signingConfigs {\n        debug {\n            storeFile file('test.keystore')\n            storePassword 'dhamtest'\n            keyAlias 'dhamtest'\n            keyPassword 'dhamtest'\n        }\n    }\n    buildTypes {\n        debug {\n            applicationIdSuffix ".test"\n            versionNameSuffix "-test${build}"\n        }`]);
// there is 3D on every screen: phones without it should not be offered the app
await edit(app + 'src/main/AndroidManifest.xml', ['<manifest xmlns:android="http://schemas.android.com/apk/res/android">', '<manifest xmlns:android="http://schemas.android.com/apk/res/android" xmlns:tools="http://schemas.android.com/tools">'],
  ['<!-- Permissions -->', '<!-- reminders need not be to the second -->\n    <uses-permission android:name="android.permission.SCHEDULE_EXACT_ALARM" tools:node="remove" />\n    <uses-feature android:glEsVersion="0x00030000" android:required="true" />\n\n    <!-- Permissions -->']);
console.log(`android ready: version ${version}, build ${build}`);
