import { Page } from "@playwright/test";

import {
  COURIER_OPTION_VALUE,
  INVALID_ORDER_NUMBER,
  NO_MATCHING_ORDERS_TEXT,
  SUCCESS_MESSAGE,
  TEST_MERCHANT,
  TEST_MERCHANT_OPTION,
  TEST_WEIGHT,
  VALID_ORDER_NUMBER,
} from "../constants/createReturnConstants";
import {
  getByLocator,
  getByRole,
  getByText,
  PageLocator,
} from "../utils/pageUtils";

const createReturnLink: PageLocator = getByRole({
  role: "link",
  name: "Create return",
});

const selectMerchantButton: PageLocator = getByRole({
  role: "button",
  name: "Select merchant...",
});

const merchantTextbox: PageLocator = getByRole({
  role: "textbox",
  name: "Merchant",
});

const merchantOption: PageLocator = getByRole({
  role: "button",
  name: TEST_MERCHANT_OPTION,
});

const orderNoTextbox: PageLocator = getByRole({
  role: "textbox",
  name: "Order no",
});

export const lookupOrderButton: PageLocator = getByRole({
  role: "button",
  name: "Lookup order",
});

const itemQuantityBox: PageLocator = (page: Page) =>
  page.locator(".css-1m5jnul").first();

const courierSelect: PageLocator = (page: Page) => page.getByRole("combobox");

const courierButton: PageLocator = getByRole({
  role: "button",
  name: "6dd371d6-918e-4d36-8b57-7305b21b67a2-Hermes 48 Non POD-image Evri - 48 Hours",
});

export const weightBox: PageLocator = getByLocator("#weight");

export const createCustomerReturnButton: PageLocator = getByRole({
  role: "button",
  name: "Create customer return",
});

export const returnSuccessMessage = getByText(SUCCESS_MESSAGE);

export const createAnotherReturnButton = getByRole({
  role: "button",
  name: "Create another return",
});

export const viewReturnDetailsButton = getByRole({
  role: "button",
  name: "View return details",
});

export const startManualReturnButton = getByRole({
  role: "button",
  name: "Start manual return",
});

export const noMatchingResults = getByText(NO_MATCHING_ORDERS_TEXT);

export const selectReasonByValue = async (page: Page, value: string) => {
  await page.getByRole("combobox").selectOption(value);
};

const fillReturnForm = async (
  page: Page,
  {
    withOrder = true,
    withWeight = true,
    orderNumber,
    reasonOption, // <-- NEW
  }: {
    withOrder?: boolean;
    withWeight?: boolean;
    orderNumber?: string;
    reasonOption?: string; // UUID of the reason to select
  }
) => {
  await createReturnLink(page).click();
  await selectMerchantButton(page).click();
  await merchantTextbox(page).fill(TEST_MERCHANT);
  await merchantOption(page).click();

  if (!withOrder) return;

  const orderValue = orderNumber || VALID_ORDER_NUMBER;
  await orderNoTextbox(page).fill(orderValue);
  await lookupOrderButton(page).click();
  await itemQuantityBox(page).click();

  if (withWeight) {
    await weightBox(page).fill(TEST_WEIGHT);

    if (reasonOption) {
      await page.getByRole("combobox").selectOption(reasonOption);
    }
  }

  await courierSelect(page).selectOption(COURIER_OPTION_VALUE);
  await courierButton(page).click();

  if (withOrder && withWeight) {
    await createCustomerReturnButton(page).click();
  }
};

export const createNewReturn = async (page: Page) =>
  fillReturnForm(page, { withWeight: true });

export const createNewReturnWithoutWeight = async (page: Page) =>
  fillReturnForm(page, { withWeight: false });

export const createNewReturnWithoutOrderNumber = async (page: Page) =>
  fillReturnForm(page, { withOrder: false });

export const createNewReturnWithInvalidOrderNumber = async (
  page: Page,
  invalidValue = INVALID_ORDER_NUMBER
) => {
  await createReturnLink(page).click();
  await selectMerchantButton(page).click();
  await merchantTextbox(page).fill(TEST_MERCHANT);
  await merchantOption(page).click();
  await orderNoTextbox(page).fill(invalidValue);
  await lookupOrderButton(page).click();
};

export const createNewReturnWithReason = async (
  page: Page,
  reasonUUID: string
) => fillReturnForm(page, { withWeight: true, reasonOption: reasonUUID });
