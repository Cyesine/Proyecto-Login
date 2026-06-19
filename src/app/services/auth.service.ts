import { Injectable, inject } from '@angular/core';
import { 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword, 
  signOut
} from 'firebase/auth'; 
import { 
  doc, 
  setDoc, 
  getDoc 
} from 'firebase/firestore'; 
import { Observable } from 'rxjs';

// Importamos los tokens de inyección creados en tu main.ts
import { FIREBASE_AUTH, FIREBASE_FIRESTORE } from '../../main';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  // Inyectamos las dependencias mediante los tokens y las forzamos como tipo 'any'
  private auth = inject(FIREBASE_AUTH) as any;
  private firestore = inject(FIREBASE_FIRESTORE) as any;

  // Monitoreo en vivo de la sesión usando el método nativo de Firebase
  user$: Observable<any> = new Observable((subscriber) => {
    return this.auth.onAuthStateChanged(subscriber);
  });

  async registrar(email: string, contrasena: string, nombreUsuario: string) {
    try {
      // 1. Registro de credenciales en Auth
      const credenciales = await createUserWithEmailAndPassword(this.auth, email, contrasena);
      const uid = credenciales.user.uid;

      // 2. Expediente NoSQL en Firestore mapeado con su UID
      const docRef = doc(this.firestore, `usuarios/${uid}`);
      await setDoc(docRef, {
        correo: email,
        nombreUsuario: nombreUsuario,
        rol: 'estudiante',
        fechaCreacion: new Date().toISOString()
      });

      return credenciales.user;
    } catch (error) {
      throw error;
    }
  }

  async login(email: string, contrasena: string) {
    try {
      const credenciales = await signInWithEmailAndPassword(this.auth, email, contrasena);
      return credenciales.user;
    } catch (error) {
      throw error;
    }
  }

  async obtenerPerfilUsuario(uid: string) {
    const docRef = doc(this.firestore, `usuarios/${uid}`);
    const snap = await getDoc(docRef);
    return snap.exists() ? snap.data() : null;
  }

  logout() {
    return signOut(this.auth);
  }
}
