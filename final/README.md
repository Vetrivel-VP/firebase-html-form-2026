# Contact form → Firebase (final code)

Finished code for the video "Connect an HTML Form to Firebase (2026)" by Vetrivel Ravi.

## 1. Add your Firebase config

Firebase console → Project settings → Your apps → Web app → copy `firebaseConfig`
and paste it into `public/app.js` (replace the YOUR_... values).

## 2. Create Firestore and add the rules

Firestore Database → Create database → production mode.
Rules tab → paste `firestore.rules` → Publish.
Anyone can send a message; nobody can read messages from the browser.
You read them in the Firebase console → Firestore → Data → messages.

## 3. Run locally

VS Code → Live Server (right-click `public/index.html` → Open with Live Server).

## 4. Deploy (free)

```bash
npm install -g firebase-tools
firebase login
firebase init hosting      # existing project · public dir: public · SPA: No · GitHub: No
                           # "public/index.html already exists. Overwrite?" → No
firebase deploy --only hosting
```

Uses the Firebase JS SDK 13.4.0 from the official CDN (no npm needed for the page).

Full projects and more free code: https://codewithvetri.in/?utm_source=github&utm_campaign=yt-firebase-form-2026
