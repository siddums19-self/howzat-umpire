# HOWZAT! The Umpire's Call

A 3D browser-based cricket LBW umpiring game built with Three.js, TypeScript, Express, WebSockets (`ws`), and Google Cloud Firestore.

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```

2. Set environment variables (e.g. export or use `.env.example` as a guide):
   ```bash
   export SEED_USER_EMAIL=siddu.ms19@gmail.com
   export SEED_USER_PASSWORD=Password@1
   export JWT_SECRET=dev-secret-at-least-16-chars
   ```
   *(If `FIRESTORE_EMULATOR_HOST` or `GOOGLE_CLOUD_PROJECT` is not set, the server automatically uses an in-memory database adapter for local development.)*

3. Run the backend (port 8787; override with `PORT` + `API_PORT`) and the Vite frontend (port 5173) together:
   ```bash
   npm run dev
   ```
   (`npm run dev:server` / `npm run dev:client` start either one on its own.)

4. Optional standalone seed script:
   ```bash
   npm run seed
   ```

## Tests & Production Build

```bash
npm test
npm run build
npm start
```

## Google Cloud Run Deployment

1. Ensure the Cloud Run service account has the Firestore User role (`roles/datastore.user`).
2. Create the required secrets in Secret Manager (`howzat-jwt` and `howzat-seed-pw`, setting `howzat-seed-pw` to `Password@1` or your chosen seed password).
3. Deploy as a single container:
   ```bash
   gcloud run deploy howzat --source . --region <REGION> --allow-unauthenticated \
     --min-instances=1 --max-instances=1 --session-affinity --timeout=3600 \
     --set-env-vars SEED_USER_EMAIL=siddu.ms19@gmail.com \
     --set-secrets JWT_SECRET=howzat-jwt:latest,SEED_USER_PASSWORD=howzat-seed-pw:latest
   ```

> **Scaling Note:** `--max-instances=1` keeps all in-memory multiplayer rooms and matchmaking queues on a single instance. Scaling beyond one instance requires adding Redis (Cloud Memorystore) pub/sub for room state and WebSocket fan-out.

---

## Android APK & Google Play (Capacitor)

### 1. Prerequisites (JDK 17 & Android Studio)
- **JDK 17:** Install Eclipse Temurin 17 (e.g. `brew install --cask temurin@17` on macOS, or from [adoptium.net](https://adoptium.net)). Verify with `java -version`.
- **Android Studio:** Install [Android Studio](https://developer.android.com/studio) and install **Android SDK Platform 35**, **Android SDK Build-Tools 35**, and **Android SDK Platform-Tools** (`adb`) via SDK Manager.

### 2. Build & Install Debug APK on a Phone
Set your deployed Cloud Run URL at build time:
```bash
export VITE_API_BASE_URL=https://howzat-xxxxx-uc.a.run.app
npm run android:build:debug
```
Install on a connected Android phone (with USB Debugging enabled):
```bash
adb install android/app/build/outputs/apk/debug/app-debug.apk
```
*(Or copy `android/app/build/outputs/apk/debug/app-debug.apk` to your phone and open it to install.)*

### 3. Create a Release Signing Key
Generate a keystore (keep it private and **never** commit it):
```bash
keytool -genkey -v -keystore howzat-release.keystore -alias howzat \
  -keyalg RSA -keysize 2048 -validity 10000
```

### 4. Build Signed Release AAB & APK
Provide the keystore via environment variables (or `android/keystore.properties`, which is gitignored):
```bash
export VITE_API_BASE_URL=https://howzat-xxxxx-uc.a.run.app
export ANDROID_KEYSTORE_PATH=/absolute/path/to/howzat-release.keystore
export ANDROID_KEYSTORE_PASSWORD=your-keystore-password
export ANDROID_KEY_ALIAS=howzat
export ANDROID_KEY_PASSWORD=your-key-password

npm run android:build:release
```
Outputs:
- Play Store AAB: `android/app/build/outputs/bundle/release/app-release.aab`
- Direct-install APK: `android/app/build/outputs/apk/release/app-release.apk`

### 5. Publish to Google Play
1. Create an app in [Google Play Console](https://play.google.com/console) (`com.howzat.umpire`).
2. Enroll in **Play App Signing** (recommended).
3. Upload `android/app/build/outputs/bundle/release/app-release.aab` to an Internal/Closed/Production track, complete store listing & content rating, and submit for review.
