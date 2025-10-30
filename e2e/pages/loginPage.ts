import { Page } from '@playwright/test';
import { PageAction, PageLocator, getByLocator, getByRole, getByTestId } from '../utils/pageUtils';
import { UserRole, envUsers } from '../utils/envUsers';

const emailField: PageLocator = getByLocator('input[type="email"]');
const passwordField: PageLocator = getByTestId('test-passwordinput');
const continueButton: PageLocator = getByRole({
  role: 'button',
  name: /continue|enter email to continue/i,
});
const confirmButton: PageLocator = getByRole({ role: 'button', name: 'Confirm' });

// Allow overriding baseURL when called from globalSetup
export const gotoBaseUrl: PageAction = async (page: Page, base?: string) => {
  // if base provided, navigate to it; otherwise rely on test runner baseURL with '/'
  const target = base ? (base.endsWith('/') ? base : `${base}/`) : '/';
  await page.goto(target, { waitUntil: 'domcontentloaded' });
};

export const userLogin = async (
  page: Page,
  user: UserRole,
  opts?: { baseURL?: string }
) => {
  const { username, password } = envUsers[user];

  // navigate correctly whether in tests or in globalSetup
  await gotoBaseUrl(page, opts?.baseURL);
  await emailField(page).fill(username);
  await continueButton(page).click();
  await passwordField(page).fill(password);
  await confirmButton(page).click();
};
