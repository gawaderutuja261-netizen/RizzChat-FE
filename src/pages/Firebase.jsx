// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDzS6qEPAmFWHSSQX7S3K37udLxwAt5jyE",
  authDomain: "auth-0305.firebaseapp.com",
  projectId: "auth-0305",
  storageBucket: "auth-0305.firebasestorage.app",
  messagingSenderId: "583564899373",
  appId: "1:583564899373:web:a5032c54592d9d4d2ab4a4",
  measurementId: "G-7Q7PVQN2MJ"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

export default app;