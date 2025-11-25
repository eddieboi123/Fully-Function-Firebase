import { ApplicationConfig } from '@angular/core';
import { provideFirebaseApp, initializeApp } from '@angular/fire/app';
import { provideFirestore, getFirestore } from '@angular/fire/firestore';

export const appConfig: ApplicationConfig = {
  providers: [
    provideFirebaseApp(() => initializeApp({
      apiKey: "AIzaSyBRe29GdkcBYDebrAhDwjO9KusBY2UUlwQ",
      authDomain: "finlab3-9bd1d.firebaseapp.com",
      projectId: "finlab3-9bd1d",
      storageBucket: "finlab3-9bd1d.firebasestorage.app",
      messagingSenderId: "579266531598",
      appId: "1:579266531598:web:75a1ce18771b03e1e4875f"
    })),
    provideFirestore(() => getFirestore())
  ]
};