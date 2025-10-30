import path from 'path';

// playwright.config.ts
import {
  defineConfig,
  devices,
} from '@playwright/test';

interface EnvironmentConfig {
  baseURL: string;
  storageState: string;
}
interface DeviceConfig {
  [key: string]: any;
}

export const getEnvironmentConfig = (): EnvironmentConfig => {
  const env = process.env.NODE_ENV || 'dev';
  switch (env) {
    case 'dev':
      return {
        baseURL: 'https://dev.heimdall.pages.dev/', // <-- your dev URL
        storageState: 'state.json',
      };
    case 'local':
      return {
        baseURL: 'http://localhost:8080/',
        storageState: 'state.json',
      };
    default:
      throw new Error(`Unsupported environment: ${env}`);
  }
};

const getDeviceConfig = (device: string): DeviceConfig => {
  switch (device) {
    case 'mobile-chrome':
      return { ...devices['Pixel 5'], name: 'Mobile Chrome' };
    case 'mobile-firefox':
      return { ...devices['Pixel 5'], name: 'Mobile Firefox' };
    case 'chrome':
    case 'desktop':
      return devices['Desktop Chrome'];
    case 'firefox':
      return devices['Desktop Firefox'];
    case 'safari':
      return devices['Desktop Safari'];
    default:
      throw new Error(`Unsupported device: ${device}`);
  }
};

const envCfg = getEnvironmentConfig();
const deviceCfg = process.env.DEVICE ? getDeviceConfig(process.env.DEVICE) : {};

export default defineConfig({
  testDir: './e2e/tests',
  testMatch: '**/*.spec.*',
  timeout: 60_000,
  expect: { timeout: 10_000 },
  retries: 0,
  workers: 4,
  reporter: [['list'], ['html', { open: 'never' }]],

  // ✅ enable global setup
  globalSetup: path.resolve(__dirname, 'e2e/utils/globalSetup.ts'),

  use: {
    baseURL: envCfg.baseURL,
    // ✅ make the runner load the cookie/session state file at test start
    storageState: path.resolve(__dirname, envCfg.storageState),
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    ...deviceCfg,
  },
});
