import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'org.duckdns.smartbroiler.app',
  appName: 'Broilabs SmartFarm',
  webDir: 'out',
  server: {
    url: 'https://broilabs.trpl.space',
    cleartext: true,
    androidScheme: 'https',
  },
};

export default config;
