import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

try {
  process.loadEnvFile('.env');
} catch (error) {
  if (error?.code !== 'ENOENT') {
    throw error;
  }
}

const runtimeConfig = {
  apiBaseUrl: process.env.API_BASE_URL ?? 'http://localhost:3000/api/v1',
  firebase: {
    apiKey: process.env.FIREBASE_API_KEY ?? '',
    authDomain: process.env.FIREBASE_AUTH_DOMAIN ?? '',
    projectId: process.env.FIREBASE_PROJECT_ID ?? '',
    appId: process.env.FIREBASE_APP_ID ?? '',
  },
};

const target = fileURLToPath(new URL('../public/env.js', import.meta.url));
writeFileSync(target, `window.__LENDLY_CONFIG__ = ${JSON.stringify(runtimeConfig, null, 2)};\n`);
