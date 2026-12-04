// 1. Import only what we need from the Firebase CDN (no npm, no build step).
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";
import {
  getFirestore,
  collection,
  addDoc,
  serverTimestamp,
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

// 2. Paste your own config from: Project settings → Your apps → Web app.
//    This is safe to put in the browser. Security comes from the rules.
const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT.firebaseapp.com",
  projectId: "YOUR_PROJECT",
  storageBucket: "YOUR_PROJECT.firebasestorage.app",
  messagingSenderId: "000000000000",
  appId: "YOUR_APP_ID",
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

// 3. Grab the form, the button and the status line.
const form = document.getElementById("contactForm");
const button = form.querySelector("button");
const statusText = document.getElementById("status");

function showStatus(text, type) {
  statusText.textContent = text;
  statusText.className = `status ${type}`;
}

// 4. On submit: read the fields, check them, save them.
form.addEventListener("submit", async (event) => {
  event.preventDefault(); // stop the page from reloading

  // FormData reads every field by its `name`, so adding a field is one line of HTML.
  const data = Object.fromEntries(new FormData(form));
  const name = data.name.trim();
  const email = data.email.trim();
  const message = data.message.trim();

  if (!name || !email || !message) {
    showStatus("Please fill in every field.", "error");
    return;
  }
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    showStatus("Please enter a valid email.", "error");
    return;
  }

  button.disabled = true;
  button.textContent = "Sending…";

  try {
    await addDoc(collection(db, "messages"), {
      name,
      email,
      message,
      createdAt: serverTimestamp(),
    });
    showStatus("Thanks! Your message was sent.", "success");
    form.reset();
  } catch (error) {
    console.error(error);
    showStatus("Something went wrong. Please try again.", "error");
  } finally {
    button.disabled = false;
    button.textContent = "Send message";
  }
});
