# Store packaging

Everything for the store versions lives in `apps/`. The game itself stays as it is (`index.html` and `assets/`); each build copies it into `apps/build/www` first, so the browser version and the store versions are always the same game.

| Store | Platform | Tool | Output |
|---|---|---|---|
| Google Play | Android | [Capacitor](https://capacitorjs.com) 9 | `app-release.aab` (an Android App Bundle) |
| Steam | Windows, Mac, Linux | [Electron](https://www.electronjs.org) 45, [electron-builder](https://www.electron.build), [steamworks.js](https://github.com/ceifa/steamworks.js) | a folder per platform, ready for SteamPipe |

**Why these:** Capacitor wraps a web game in a real Android app with Android Studio's normal build, and Google Play takes its app bundle as is. Electron ships its own Chromium, so the game looks and sounds the same on every PC, Mac and Steam Deck, and steamworks.js is the most used way to reach Steam from Electron, overlay included.

The copy that goes into the apps swaps the Google Fonts links for local copies of Cinzel and Dela Gothic One (`apps/web-extra/fonts`, both under the SIL Open Font License), so the apps look right with no internet connection.

## One-time setup

1. Install [Node.js 24](https://nodejs.org) or later.
2. In a terminal, from the repository folder:
   ```
   cd apps
   npm install
   ```
3. For Android, install [Android Studio](https://developer.android.com/studio). It brings the Android SDK and Java 21. Open it once and let it finish downloading its SDK.
4. For the Mac build, use a Mac (Apple's tools only run there).

## Version number

`"version"` in `apps/package.json` (for example `1.0.0`) is the version for every store. Raise it before each store upload. Google Play also gets a build number worked out from it (`1.2.3` becomes `10203`), which has to go up with every upload, so always raise the version.

## Desktop (Steam)

**Play it from source:** `npm run desktop` (from `apps/`).

**Build:**

| Command | Run it on | Output in `apps/dist/` |
|---|---|---|
| `npm run desktop:win` | Windows, Mac or Linux | `win-unpacked/Monster Girls Mayhem.exe` |
| `npm run desktop:linux` | Linux or Mac | `linux-unpacked/monster-girls-mayhem` |
| `npm run desktop:mac` | a Mac | `mac-universal/Monster Girls Mayhem.app` (Intel and Apple chips) |

Steam installs a plain folder, so these are folders rather than installers.

### Steam hooks

`apps/desktop/preload.js` defines the two hooks from [STEAM.md](STEAM.md) before the game loads:

- `window.mgmSteam.unlock(apiName)` unlocks that achievement on Steam. The game calls it for each achievement as it's earned and for every earned one at start, so Steam catches up.
- `window.mgmDesktop` runs fullscreen and the window size. Options > DISPLAY, Alt+Enter and F11 all work. A window size picked in fullscreen is used on leaving fullscreen, and a size bigger than the screen is scaled down to fit.
- `window.mgmDesktop.savePicture` puts the pictures from SAVE WALLPAPER (in Collection > BONDS) in the player's Pictures folder, under *Monster Girls Mayhem*. A file that's already there is kept and the new one gets a number.

Without Steam running, the game plays normally and keeps achievements on the device, as in a browser. The Steam overlay (Shift+Tab) is switched on.

### Steam settings for the game

1. **App ID:** put it in `apps/package.json` under `"mgm": { "steamAppId": 0 }`. Until the game has one, you can test with Valve's test app: `MGM_STEAM_APP_ID=480 npm run desktop` with Steam open (in a Windows Command Prompt, run `set MGM_STEAM_APP_ID=480` first) (achievements won't match, but sign-in and the overlay will).
2. **Achievements:** add the 37 from the table in STEAM.md on the Steamworks site, with the same API names, then publish them there.
3. **Launch options** (Steamworks > Installation > General):

   | OS | Executable | Arguments |
   |---|---|---|
   | Windows | `Monster Girls Mayhem.exe` | |
   | macOS | `Monster Girls Mayhem.app` | |
   | Linux and Steam Deck | `monster-girls-mayhem` | `--no-sandbox` |

   Linux needs `--no-sandbox` because Steam runs Linux games in a container where Chromium's sandbox helper can't start; without it the game closes at once. The app only ever loads its own files and blocks any other page, so this is safe.
4. **Upload:** `apps/steam/` has SteamPipe scripts for one depot per OS. Put your App ID and depot IDs in them, build all three platforms into `apps/dist/`, then run them with `steamcmd` as the comment at the top of `app_build.vdf` says. They upload a build without making it live; you choose when it goes live on the Steamworks site.

### Signing (optional for Steam)

- **Windows:** Steam doesn't need a signed .exe, but Windows SmartScreen warns less about signed ones. electron-builder signs it if you give it a code signing certificate ([guide](https://www.electron.build/code-signing-win)).
- **Mac:** a Mac build that isn't signed and notarized with an Apple Developer account can be stopped by Gatekeeper. With the account, set `CSC_LINK`, `CSC_KEY_PASSWORD`, `APPLE_ID`, `APPLE_APP_SPECIFIC_PASSWORD` and `APPLE_TEAM_ID`, and `npm run desktop:mac` signs and notarizes it ([guide](https://www.electron.build/code-signing-mac)). The hardened-runtime settings it needs are in `apps/build-resources/entitlements.mac.plist`.

## Android (Google Play)

**Try it on a phone:** connect an Android phone with USB debugging on, then `npm run android:sync` and `npm run android:open`, and press Run in Android Studio. `npm run android:apk` makes a test APK at `apps/android/app/build/outputs/apk/debug/app-debug.apk` instead.

**Build for Google Play:** `npm run android:bundle`. The bundle is at `apps/android/app/build/outputs/bundle/release/app-release.aab`.

What the app does:

- Fullscreen, with Android's bars hidden (a swipe from the edge shows them for a moment). It turns with the phone, as the web game supports both ways up.
- Android's Back acts like Esc: it pauses a fight or goes back a menu. On the title screen it puts the game in the background.
- SAVE WALLPAPER (in Collection > BONDS) puts the phone wallpaper and the full picture in the phone's Pictures folder, under *Monster Girls Mayhem*, where the gallery app shows them as an album. This is the small `MgmGallery` plugin in `apps/android/app/src/main/java/.../GalleryPlugin.java`. Android 10 and later need no permission for it; Android 8 and 9 ask once for permission to save files.
- It runs offline; nothing is downloaded at play time.

### The upload key

Google Play only takes a bundle signed with your **upload key**. Google then signs the app for players with its own key (Play App Signing), so if the upload key is ever lost, Google can reset it, but it takes days.

Make the key once, on your own computer, with the `keytool` that comes with Android Studio:

```
keytool -genkeypair -v -keystore ~/keys/mgm-upload.jks -alias upload -keyalg RSA -keysize 4096 -validity 10000
```

- Keep `mgm-upload.jks` **outside** this repository (the example puts it in a `keys` folder in your home folder) and keep a backup copy somewhere safe, such as a password manager or an encrypted drive.
- Save the two passwords it asks for in your password manager.
- Git ignores `.jks` and `.keystore` files and `keystore.properties`, so they can't be committed by accident.

Then create `apps/android/keystore.properties` with the full path to the key:

```
storeFile=/Users/you/keys/mgm-upload.jks
storePassword=the keystore password
keyAlias=upload
keyPassword=the key password
```

(Or set `MGM_UPLOAD_STORE_FILE`, `MGM_UPLOAD_STORE_PASSWORD`, `MGM_UPLOAD_KEY_ALIAS` and `MGM_UPLOAD_KEY_PASSWORD` instead.) Without either, `npm run android:bundle` still builds, but the bundle is unsigned and Google Play won't take it.

### Before the first Google Play upload

- **App ID:** `com.athrun20.monstergirlsmayhem` (in `apps/capacitor.config.json` and `apps/android/app/build.gradle`). Google Play never lets an app change it after the first upload, so change it in both files first if you want a different one.
- **Icon and launch screen:** `apps/build-resources/icon.png` (1024×1024, a crop of Ember) is a stand-in. Replace it with your own and run `python3 apps/scripts/make_android_art.py` to remake the Android icons and launch screens (it also uses `assets/title.png`). The desktop builds read the same `icon.png`.

## What's checked and what isn't

- **Checked in the cloud:** the Linux and Windows desktop builds, and the Linux build run on its own: the game loads from its files offline with the local fonts, saves work, audio and video can seek, both hooks are there, and window size and fullscreen change the window. Android's Back behaviour was checked on the same page. The Android Gradle settings for the version number and signing were run on their own.
- **Not checked:** the Android app bundle itself (the cloud computer couldn't download Google's Android build tools), a real phone, Steam itself (sign-in, overlay, achievements need the Steam client and the game's App ID), the Mac build (Apple's tools only run on a Mac), and any signing.
