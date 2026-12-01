// Import the functions you need from the SDKs you need
import { initializeApp } from 'firebase/app';
import { getAnalytics } from 'firebase/analytics';
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: 'AIzaSyDSWCTyXPziWUvgmzGg-cBiuEiSR0gw4iw',
  authDomain: 'neo-shop-2cc8d.firebaseapp.com',
  databaseURL: 'https://neo-shop-2cc8d-default-rtdb.firebaseio.com',
  projectId: 'neo-shop-2cc8d',
  storageBucket: 'neo-shop-2cc8d.firebasestorage.app',
  messagingSenderId: '337478279435',
  appId: '1:337478279435:web:f60bab4566a756e5c4420e',
  measurementId: 'G-FLDBYY341D',
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
