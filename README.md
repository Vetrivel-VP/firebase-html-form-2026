# Connect an HTML Form to Firebase (2026)

A contact form that saves messages to **Cloud Firestore**, with secure rules and free hosting.
Plain HTML, CSS and JavaScript. No framework, no build step.

▶️ **Watch the video and get more free projects:** https://codewithvetri.in/?utm_source=github&utm_campaign=yt-firebase-form-2026

## What's inside

| Folder | Use it for |
| --- | --- |
| [`starter/`](starter) | Start here and code along with the video |
| [`final/`](final) | The finished, tested code. Compare with yours if you get stuck |

## What you'll learn

- Create a Firebase project and a Firestore database (production mode)
- Save form data with the modular Firebase SDK (`addDoc`, `serverTimestamp`)
- Validate input in the browser **and** in Firestore security rules
- Allow anyone to send a message, but nobody to read them from the browser
- Deploy for free with Firebase Hosting

## Quick start

1. Download this repo: green **Code** button → **Download ZIP** (or `git clone`).
2. Open `starter/` in VS Code and follow the video.
3. Run it with the **Live Server** extension (right-click `public/index.html` → Open with Live Server).

To run the finished version instead, follow [`final/README.md`](final/README.md): paste your own
`firebaseConfig` into `final/public/app.js` and publish `final/firestore.rules`.

> Is the Firebase config secret? No. The web config only identifies your project.
> The security rules are what protect your data, and that's why we write them in the video.

## More from Vetri

Full-stack projects, courses and UI components: **https://codewithvetri.in/?utm_source=github&utm_campaign=yt-firebase-form-2026**

## License

MIT. Use it in your own projects.
