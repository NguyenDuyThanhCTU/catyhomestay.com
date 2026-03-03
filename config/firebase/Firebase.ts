import { initializeApp } from "firebase/app";
import { initializeFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";
const firebaseConfig = {
  apiKey: "AIzaSyBQb95rECZMyGDdHn-bWvPiuENW1uDEM0o",

  authDomain: "isuzusuzukisoctrang.firebaseapp.com",

  databaseURL: "https://isuzusuzukisoctrang-default-rtdb.firebaseio.com",

  projectId: "isuzusuzukisoctrang",

  storageBucket: "isuzusuzukisoctrang.appspot.com",

  messagingSenderId: "353626704920",

  appId: "1:353626704920:web:5241793e155936cdd8076d",

  measurementId: "G-EWDJ5RKZ7K",
};

const app = initializeApp(firebaseConfig);
export const db = initializeFirestore(app, {
  experimentalForceLongPolling: true,
});

export const auth = getAuth(app);
