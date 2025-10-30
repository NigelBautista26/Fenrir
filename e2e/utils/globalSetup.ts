import {
  chromium,
  FullConfig,
} from '@playwright/test';

import { userLogin } from '../pages/loginPage';
import { UserRoles } from '../utils/envUsers';

const globalSetup = async (config: FullConfig): Promise<void> => {
  const { storageState, baseURL } = config.projects[0].use;

  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();

  try {
    // ✅ pass the real baseURL so userLogin doesn't use '/'
    await userLogin(page, UserRoles.StandardUser, { baseURL: baseURL as string });
    await page.waitForTimeout(5000); // this needs to be here so the global setup can wait and save the auth token within the state file...


    // save authenticated state to the same file configured in playwright.config.ts
    await page.context().storageState({ path: storageState as string });
  } finally {
    await browser.close();
  }
};

export default globalSetup;
