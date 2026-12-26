import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'org.openwaqf.qari',
  appName: 'Qari Finder',
  webDir: 'dist',
  // The app's own dark colour (--bg-dark in src/index.css): without it a phone in light mode shows a light
  // screen for a moment before the app appears.
  backgroundColor: '#02040a',
  plugins: {
    SystemBars: {
      // Light icons on both system bars: the app has only a dark design. The default follows the
      // phone, and in light mode it makes them dark on the dark screen.
      style: 'DARK',
      // The page leaves room for the bars itself (viewport-fit=cover in index.html). Said here, Capacitor
      // knows it from the start; else it leaves room too, then takes it away, and the screen jumps.
      initialViewportFitValueHint: 'cover',
    },
  },
};

export default config;
