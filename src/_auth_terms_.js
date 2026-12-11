//  don't shear it on your git it's for learning perpause 
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyAM6zEZl4AhVA6x_nVc7cp_Pg5x2JyjKC0",
  authDomain: "explore-email-password-a-11c93.firebaseapp.com",
  projectId: "explore-email-password-a-11c93",
  storageBucket: "explore-email-password-a-11c93.firebasestorage.app",
  messagingSenderId: "231438314847",
  appId: "1:231438314847:web:374cbd4d7ca629012fdaea"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig); 
export const auth = getAuth(app)