
// // Import the functions you need from the SDKs you need
// import { initializeApp } from "firebase/app";
// import { getStorage } from "firebase/storage";

// // Ensure you use the correct environment variables
// const firebaseConfig = {
//   apiKey: process.env.REACT_APP_APIKEY,
//   authDomain: process.env.REACT_APP_AUTHDOMAIN,
//   projectId: process.env.REACT_APP_PROJECTID,
//   storageBucket: process.env.REACT_APP_STORAGEBUCKET,
//   messagingSenderId: process.env.REACT_APP_MESSAGINGSENDERID,
//   appId: process.env.REACT_APP_APPID
// };

// console.log(process.env);  // Log all environment variables
// console.log(process.env.REACT_APP_APIKEY);  // Specifically log the APIKEY

// // Initialize Firebase
// export const app = initializeApp(firebaseConfig);
// export const storage = getStorage(app);













// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyDte_DycKTrSSwlcmtRF8LOg4QCIGNSBTw",
  authDomain: "music-4d660.firebaseapp.com",
  projectId: "music-4d660",
  storageBucket: "music-4d660.appspot.com",
  messagingSenderId: "956326287282",
  appId: "1:956326287282:web:8fd446dc36c3795241f6ab"
};
// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const storage = getStorage(app);
