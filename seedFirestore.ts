import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function seed() {
  const products = [
    { name: "Denim Jacket", price: 120, rating: 4.5 },
    { name: "White Sneakers", price: 80, rating: 4.8 },
    { name: "Leather Handbag", price: 150, rating: 4.7 },
  ];

  for (const product of products) {
    await addDoc(collection(db, "products"), product);
  }

  const orders = [
    { product: "Denim Jacket", qty: 2, status: "Pending" },
    { product: "White Sneakers", qty: 1, status: "Shipped" },
  ];

  for (const order of orders) {
    await addDoc(collection(db, "orders"), order);
  }

  console.log("Dummy data seeded to Firestore ✅");
}

seed();
