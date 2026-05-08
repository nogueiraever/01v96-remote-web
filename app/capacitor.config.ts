import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.theadrill.v96remote',
  appName: '01V96 Remote',
  webDir: 'www',
  server: {
    url: 'http://<IP_DO_BACKEND>:4000',
    cleartext: true,
  },
};

export default config;
