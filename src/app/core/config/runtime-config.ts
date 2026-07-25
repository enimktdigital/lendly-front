export interface RuntimeConfig {
  apiBaseUrl: string;
  firebase: {
    apiKey: string;
    authDomain: string;
    projectId: string;
    appId: string;
  };
}

declare global {
  interface Window {
    __LENDLY_CONFIG__?: Partial<RuntimeConfig>;
  }
}

const config = window.__LENDLY_CONFIG__;

export const runtimeConfig: RuntimeConfig = {
  apiBaseUrl: config?.apiBaseUrl ?? 'http://localhost:3000/api/v1',
  firebase: {
    apiKey: config?.firebase?.apiKey ?? '',
    authDomain: config?.firebase?.authDomain ?? '',
    projectId: config?.firebase?.projectId ?? '',
    appId: config?.firebase?.appId ?? '',
  },
};
