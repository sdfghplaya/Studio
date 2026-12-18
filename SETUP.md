# Setting up Steph's studio app

The app is ready in this folder. It needs two free accounts behind it:

- **Firebase** (Google) keeps Steph's records and handles "Continue with Google".
- **GitHub** holds the code and gives the app its web address.

Everything below works from an iPhone in Safari. It takes about 15 minutes. No card is needed, and you stay on Firebase's free plan the whole time.

---

## Part A: Firebase

### 1. Make the project
1. Go to **console.firebase.google.com** and sign in with your Google account.
2. Tap **Create a project** (or **Get started with a Firebase project**).
3. Name it something like `up-to-something-studio`.
4. When it asks about Gemini or Google Analytics, switch them off. They aren't needed.
5. Tap **Create project** and wait for it to finish.

Leave it on the free **Spark** plan. If Firebase ever offers to upgrade you to Blaze, say no.

### 2. Add the web app and copy its settings
1. On the project's home page, tap **Add app**, then the web icon **</>**.
2. Nickname: `Studio`. Leave **Firebase Hosting** unticked.
3. Tap **Register app**.
4. Firebase shows a block of code with `const firebaseConfig = { ... }`. Copy just that block (from `apiKey` to `appId`).
5. Paste it to Claude in the chat. Claude puts it into `firebase-config.js` for you.

These values aren't secret. They only tell the app which Firebase project to use. The security rules in step 5 are what keep Steph's records private.

### 3. Turn on Google sign-in
1. In the left menu (the ☰ button on a phone), open **Build → Authentication**.
2. Tap **Get started**.
3. Under **Sign-in method**, tap **Google**, switch on **Enable**.
4. Pick your email as the support email and tap **Save**.

### 4. Turn on the database
1. Open **Build → Firestore Database** and tap **Create database**.
2. If it asks for an edition, pick **Standard**.
3. Location: pick a Canadian one, such as `northamerica-northeast2 (Toronto)`. This can't be changed later.
4. Choose **Start in production mode** and tap **Create**.

### 5. Lock the database to Steph
1. Still in Firestore Database, open the **Rules** tab.
2. Delete everything in the box and paste this in:

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId}/{document=**} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

3. Tap **Publish**.

Each Google account can now see only its own studio, and nobody who isn't signed in can see anything.

---

## Part B: GitHub (the web address)

### 6. Make the account and the repository
1. Make a free account at **github.com/signup**. Your username becomes part of the web address, like `yourname.github.io/Studio`, so pick one you're happy for Steph to see.
2. Connect GitHub to Claude (claude.ai/connect-github).
3. On github.com, tap **+** → **New repository**. Name it `studio`, set it to **Public**, and tap **Create repository**.

It needs to be public because free GitHub web hosting only works for public repositories. Only the app's code goes there. Steph's clients, leads and photos live in Firebase, never on GitHub.

4. Give Claude access to it: open **github.com/apps/claude/installations/select_target**, pick your account, choose **Only select repositories**, pick `studio`, and tap **Install** (or **Save**).
5. Tell Claude the repository is ready. Claude puts the code in and switches on the web address.

### 7. Let the new address use Google sign-in
1. Back in Firebase, open **Build → Authentication → Settings → Authorized domains**.
2. Tap **Add domain** and enter `yourname.github.io` (your GitHub username, nothing else: no `https://` and no `/Studio`).
3. Tap **Add**.

---

## Part C: Hand it to Steph

1. Open the link on Steph's phone in Safari and tap **Continue with Google** with her Google account.
2. Tap the **Share** button → **Add to Home Screen**. The studio now opens like an app.
3. On a computer, she opens the same link and signs in once.

Optional: tell Claude her Gmail address, and the studio will only let that account in.

---

## The live link

**https://sdfghplaya.github.io/Studio/** (capital S: the address follows the repository's name exactly, and a lowercase `/studio/` doesn't open).

## Testing without signing in

Add `?preview` to the end of the link: **https://sdfghplaya.github.io/Studio/?preview**

- It skips Google sign-in and runs the whole studio on test data kept only in that browser.
- It never connects to Firebase, so Steph's real records can't be read or changed.
- Your test data stays there when you reload, so you can come back to it.
- A yellow **Preview** badge sits at the top. Tap **Reset** twice to wipe the test data and start the welcome steps over.
- Tapping a chapter step finishes it straight away with sample details, with no form to fill in.
- Every form has a **Use sample and save** button at the top, and its fields come filled in too. On the Easel's photo tab there's also **Add a sample piece**.
- The badge shows a build number (like **v3**). If it doesn't match the latest one, open the link with `&v=3` added (or the newer number) so the phone fetches a fresh copy.
- **Fill sample** on the badge adds a few services, leads, projects and photos at once. Tap **Step back** on each card to watch the three chapters open.
- Photos are kept in the browser's small storage, so only a handful fit. Reset if it says storage is full.

---

## Good to know

- **Updates:** when you ask Claude for a change, it goes to the same link. Steph sees it the next time she opens the app. Her records aren't touched by updates.
- **Photos:** portfolio photos are shrunk and stored in the same database, because Firebase's separate photo storage now needs a card on file. The free database holds 1 GB, which is roughly 1,500 or more photos.
- **Free limits:** 50,000 reads and 20,000 saves a day. One person using the app won't come near that.
- **Backup:** the Desk has **Download a copy** under "Your data".
- **Signing out:** the Desk has **Sign out** under "Your account".

## What's in this folder

| File | What it is |
| --- | --- |
| `index.html` | The app |
| `firebase-config.js` | The Firebase settings from step 2 |
| `firestore.rules` | The database rules from step 5 |
| `vendor/firebase.js` | Google's Firebase code (version 13.5.1), bundled so the app needs nothing else |
| `studio.jpg` | The studio illustration |
| `manifest.webmanifest`, `icons/` | The home-screen icon and name |
