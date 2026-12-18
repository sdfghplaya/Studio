// Studio connection settings.
// Paste the values from Firebase (Project settings > Your apps > Web app > SDK setup and configuration > Config).
// These values are not secret: they only say which Firebase project to talk to.
// The security rules (firestore.rules) are what keep Steph's records private.
export const firebaseConfig = {
  apiKey: "AIzaSyCojtRFLh3U4J0wR1LEUOIatDFv68SN9Ac",
  authDomain: "up-to-something-studio.firebaseapp.com",
  projectId: "up-to-something-studio",
  storageBucket: "up-to-something-studio.firebasestorage.app",
  messagingSenderId: "633057306839",
  appId: "1:633057306839:web:a036e5a65c31ad81012892"
};

// Optional: list the Google accounts allowed into the studio, for example ["steph@gmail.com"].
// Leave it empty to let any Google account in; each account only ever sees its own studio.
export const allowedEmails = [];
