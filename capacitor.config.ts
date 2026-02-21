import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.example.app',
  appName: 'cap-app',
  webDir: 'dist/cap-app/browser',
  "server": {
    "url": "http://192.168.1.61:4200",
    "cleartext": true
  },
};

export default config;
