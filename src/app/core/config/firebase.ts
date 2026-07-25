import { getApp, getApps, initializeApp, type FirebaseApp } from 'firebase/app';
import { getAuth, type Auth } from 'firebase/auth';
import { runtimeConfig } from './runtime-config';

let firebaseApp: FirebaseApp | undefined;

function getFirebaseApp(): FirebaseApp {
  if (firebaseApp) {
    return firebaseApp;
  }

  firebaseApp = getApps().length
    ? getApp()
    : initializeApp({
        apiKey: runtimeConfig.firebase.apiKey,
        authDomain: runtimeConfig.firebase.authDomain,
        projectId: runtimeConfig.firebase.projectId,
        appId: runtimeConfig.firebase.appId,
      });

  return firebaseApp;
}

export function getFirebaseAuth(): Auth {
  return getAuth(getFirebaseApp());
}
