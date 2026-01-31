import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

const firebaseConfig = { apiKey: 'AIzaSyAGQG6ozWatnH-Rgdo5l62_YKmNLLyshVM', authDomain: 'buddhist-monastery-school.firebaseapp.com', projectId: 'buddhist-monastery-school', storageBucket: 'buddhist-monastery-school.firebasestorage.app', messagingSenderId: '451915093628', appId: '1:451915093628:web:8a3ba0bf20e500844f9bf9', measurementId: 'G-SLLGQ2GWDT' };

const app = initializeApp(firebaseConfig); export const db = getFirestore(app);