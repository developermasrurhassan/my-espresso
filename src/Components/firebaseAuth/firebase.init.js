// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyBfhwqtVa2apFffS6YLyxOpw6GwwhScUfU",
    authDomain: "my-espresso.firebaseapp.com",
    projectId: "my-espresso",
    storageBucket: "my-espresso.firebasestorage.app",
    messagingSenderId: "27901140843",
    appId: "1:27901140843:web:9c7016cb2f18240f19f62e"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
