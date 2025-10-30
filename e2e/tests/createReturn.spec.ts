import { RETURN_REASONS } from "e2e/constants/createReturnConstants";

import { expect, test } from "@playwright/test";

import {
  createAnotherReturnButton,
  createCustomerReturnButton,
  createNewReturn,
  createNewReturnWithInvalidOrderNumber,
  createNewReturnWithoutOrderNumber,
  createNewReturnWithoutWeight,
  createNewReturnWithReason,
  lookupOrderButton,
  noMatchingResults,
  returnSuccessMessage,
  startManualReturnButton,
  viewReturnDetailsButton,
  weightBox,
} from "../pages/newReturnPage";

test.describe("Create returns tests...", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("");
  });

  test("Create a return...", async ({ page }) => {
    await createNewReturn(page);
    await Promise.all([
      expect(returnSuccessMessage(page)).toBeVisible(),
      expect(createAnotherReturnButton(page)).toBeVisible(),
      expect(viewReturnDetailsButton(page)).toBeVisible(),
    ]);
  });

  test("Create a return without weight...", async ({ page }) => {
    await createNewReturnWithoutWeight(page);

    await Promise.all([
      expect(weightBox(page)).toHaveAttribute("aria-invalid", "true"),
      expect(weightBox(page)).toHaveCSS("border-color", "rgb(229, 62, 62)"),
      expect(createCustomerReturnButton(page)).toBeDisabled(),
    ]);
  });

  test("Create a return without order number...", async ({ page }) => {
    await createNewReturnWithoutOrderNumber(page);

    await Promise.all([
      expect(lookupOrderButton(page)).toBeDisabled(),
      expect(startManualReturnButton(page)).toBeDisabled(),
    ]);
  });

  test("Create a return with invalid order number...", async ({ page }) => {
    await createNewReturnWithInvalidOrderNumber(page);

    await Promise.all([
      expect(noMatchingResults(page)).toBeVisible(),
      expect(lookupOrderButton(page)).toBeEnabled(),
      expect(startManualReturnButton(page)).toBeVisible(),
    ]);
  });

  test("Create a return with incorrect item received reason", async ({
    page,
  }) => {
    await createNewReturnWithReason(
      page,
      RETURN_REASONS.INCORRECT_ITEM_RECEIVED
    );
  });

  test("Create a return with damaged or faulty reason", async ({ page }) => {
    await createNewReturnWithReason(page, RETURN_REASONS.DAMAGED_OR_FAULTY);
  });

  test("Create a return with other reason", async ({ page }) => {
    await createNewReturnWithReason(page, RETURN_REASONS.OTHER);
  });

  test("Create a return with recycle scheme reason", async ({ page }) => {
    await createNewReturnWithReason(page, RETURN_REASONS.RECYCLE_SCHEME);
  });

  test("Create a return with too small reason", async ({ page }) => {
    await createNewReturnWithReason(page, RETURN_REASONS.TOO_SMALL);
  });

  test("Create a return with too large reason", async ({ page }) => {
    await createNewReturnWithReason(page, RETURN_REASONS.TOO_LARGE);
  });

  test("Create a return with different to image reason", async ({ page }) => {
    await createNewReturnWithReason(page, RETURN_REASONS.DIFFERENT_TO_IMAGE);
  });

  test("Create a return with different to description reason", async ({
    page,
  }) => {
    await createNewReturnWithReason(
      page,
      RETURN_REASONS.DIFFERENT_TO_DESCRIPTION
    );
  });

  test("Create a return with poor quality reason", async ({ page }) => {
    await createNewReturnWithReason(page, RETURN_REASONS.POOR_QUALITY);
  });

  test("Create a return with too expensive reason", async ({ page }) => {
    await createNewReturnWithReason(page, RETURN_REASONS.TOO_EXPENSIVE);
  });

  test("Create a return with changed my mind reason", async ({ page }) => {
    await createNewReturnWithReason(page, RETURN_REASONS.CHANGED_MY_MIND);
  });

  test("Create a return with arrived late reason", async ({ page }) => {
    await createNewReturnWithReason(page, RETURN_REASONS.ARRIVED_LATE);
  });

  test("Create a return with accidental purchase reason", async ({ page }) => {
    await createNewReturnWithReason(page, RETURN_REASONS.ACCIDENTAL_PURCHASE);
  });
});
