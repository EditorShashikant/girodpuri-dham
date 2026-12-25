# Satnam Dham: app and website

One set of files makes both the Android app and a website that installs on any phone.
Both work without internet after the first opening.

A 3D virtual darshan of Girodpuri Dham. This is a devotee's virtual darshan, not an official app of the dham.

## First time

1. On github.com, create a **public** repository named `girodpuri-dham`.
2. Open **Settings > Pages** and set **Source** to **GitHub Actions**.
3. Upload everything in this folder, including the `.github` folder, to the `main` branch.
4. Open the **Actions** tab and wait for the green ticks.

You then have:

- Website: `https://YOUR-NAME.github.io/girodpuri-dham/`
- Android app: `https://github.com/YOUR-NAME/girodpuri-dham/releases/tag/test-app`

Every later change to `main` builds both again.

## Folders

| Folder | What it holds |
|---|---|
| `site/` | The dham: 3D world, people, stories, languages, voices, music |
| `app/` | What only the app needs: icon, saving pictures, back button, working offline |
| `build.mjs` | Puts everything into `www/` |
| `android.mjs` | Makes the Android project |

## News

`news.mjs` runs every morning on GitHub and collects headlines about the Satnami community. To hide one, write a few of its words in `news-hide.txt`. GitHub pauses this daily run if nothing in the repository changes for 60 days; press "Enable workflow" in the Actions tab to start it again.

## Good to know

- The test app is signed with `app/test.keystore`, which is public on purpose. Never use it for the Play Store. The Play Store version needs its own private key, kept outside this repository.
- The app's permanent id is `app.girodpuridham.darshan`, in `capacitor.config.json`. It cannot be changed after the first Play Store release. The test app adds `.test`, so the two can sit side by side.
- To build on your own computer: Node 22, Java 21, Android Studio, then `npm ci`, `npm run android`, and open the `android` folder in Android Studio.
