import { Injectable, signal } from '@angular/core';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  type Auth,
  type User,
} from 'firebase/auth';
import { getFirebaseAuth } from '../config/firebase';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly auth: Auth = getFirebaseAuth();
  private readonly userState = signal<User | null>(this.auth.currentUser);

  readonly user = this.userState.asReadonly();

  constructor() {
    onAuthStateChanged(this.auth, (user) => this.userState.set(user));
  }

  async login(email: string, password: string): Promise<void> {
    await signInWithEmailAndPassword(this.auth, email, password);
  }

  async logout(): Promise<void> {
    await signOut(this.auth);
  }

  async waitUntilReady(): Promise<void> {
    await this.auth.authStateReady();
    this.userState.set(this.auth.currentUser);
  }

  async getIdToken(): Promise<string | null> {
    await this.waitUntilReady();
    return this.auth.currentUser?.getIdToken() ?? null;
  }
}
