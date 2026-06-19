import { bootstrapApplication } from '@angular/platform-browser';
import { RouteReuseStrategy, provideRouter, withPreloading, PreloadAllModules } from '@angular/router';
import { IonicRouteStrategy, provideIonicAngular } from '@ionic/angular/standalone';

import { routes } from './app/app.routes';
import { AppComponent } from './app/app.component';

// Importaciones del SDK oficial de Firebase
import { initializeApp } from 'firebase/app';
import { getAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { InjectionToken } from '@angular/core';

// Tus credenciales reales del proyecto de Firebase
const firebaseConfig = {
  apiKey: "AIzaSyDbKH78xUZN69hGbKIHILDJf_GJ6u-wuT0",
  authDomain: "://firebaseapp.com",
  projectId: "projectlogin-1dd3b",
  storageBucket: "projectlogin-1dd3b.firebasestorage.app",
  messagingSenderId: "223245335119",
  appId: "1:223245335119:web:146f2fd35dbf591734c83a"
};

// Inicialización global síncrona
const firebaseApp = initializeApp(firebaseConfig);
const authInstance = getAuth(firebaseApp);
const firestoreInstance = getFirestore(firebaseApp);

// Creación de los tokens de inyección (corregido sin la palabra public)
export const FIREBASE_AUTH = new InjectionToken<any>('FirebaseAuth');
export const FIREBASE_FIRESTORE = new InjectionToken<any>('FirebaseFirestore');

bootstrapApplication(AppComponent, {
  providers: [
    { provide: RouteReuseStrategy, useClass: IonicRouteStrategy },
    provideIonicAngular(),
    provideRouter(routes, withPreloading(PreloadAllModules)),
    
    // Mapeo directo de las instancias con sus tokens correspondientes
    { provide: FIREBASE_AUTH, useValue: authInstance },
    { provide: FIREBASE_FIRESTORE, useValue: firestoreInstance }
  ],
}).catch(err => console.error(err));
