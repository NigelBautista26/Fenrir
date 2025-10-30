import { Page, Locator } from '@playwright/test';

// 💡 Type aliases for clean function signatures
export type PageLocator = (page: Page) => Locator;
export type PageAction = (...args: any[]) => Promise<void>;

// 🎯 Accessible roles Playwright supports
type Role =
  | 'textbox'
  | 'heading'
  | 'button'
  | 'combobox'
  | 'option'
  | 'alert'
  | 'link'
  | 'gridcell'
  | 'checkbox'
  | 'radiogroup'
  | 'menuitem';

// --- 🔍 Locator utilities ---

export const getByTestId =
  (testId: string): PageLocator =>
  (page: Page) =>
    page.getByTestId(testId);

export const getByRole =
  ({ role, name }: { role: Role; name?: string | RegExp }): PageLocator =>
  (page: Page) =>
    page.getByRole(role, { name });

export const getByText =
  (text: string | RegExp): PageLocator =>
  (page: Page) =>
    page.getByText(text);

export const getByLocator =
  (selector: string): PageLocator =>
  (page: Page) =>
    page.locator(selector);

export const getByPlaceholder =
  (placeholder: string): PageLocator =>
  (page: Page) =>
    page.getByPlaceholder(placeholder);

export const getByLabel =
  (label: string): PageLocator =>
  (page: Page) =>
    page.getByLabel(label);

export const getById =
  (id: string): PageLocator =>
  (page: Page) =>
    page.locator(`#${id}`);

// --- ⚙️ Common reusables ---

/**
 * Clicks a locator and waits for a specified time.
 */
export const clickAndWait = async (
  locator: PageLocator,
  page: Page,
  timeout: number = 1000
) => {
  await locator(page).click();
  await page.waitForTimeout(timeout);
};

/**
 * Waits for an element to be visible on screen.
 */
export const waitForVisible = async (
  locator: PageLocator,
  page: Page,
  timeout: number = 5000
) => {
  await locator(page).waitFor({ state: 'visible', timeout });
};
