// src/constants/testData.ts

export const TEST_MERCHANT = "nigel";
export const TEST_MERCHANT_OPTION = "nigel's emporyum";

export const VALID_ORDER_NUMBER = "#1032";
export const INVALID_ORDER_NUMBER = "invalidOrderValue";

export const TEST_WEIGHT = "10";

export const COURIER_OPTION_VALUE = "fed0a6bf-173c-56fb-9078-a14a03c878d0";

export const SUCCESS_MESSAGE =
  "Return created successfully! Please note this return may take a few moments to become searchable in our system.";

export const NO_MATCHING_ORDERS_TEXT = "No orders match your search";

// -----------------------------
// Reason UUIDs
// -----------------------------
export const RETURN_REASONS = {
  INCORRECT_ITEM_RECEIVED: "863bc398-e6bf-546f-931e-751fb5b9b531",
  DAMAGED_OR_FAULTY: "fed0a6bf-173c-56fb-9078-a14a03c878d0",
  OTHER: "0246c23e-994f-5f31-b29a-7317342f9ff3",
  RECYCLE_SCHEME: "497f783e-f5d3-5373-aab4-f03c312e46b7",
  TOO_SMALL: "65aab41e-7c85-5b9c-91cf-83e36cf0fbbc",
  TOO_LARGE: "82dd3f3c-5b3c-5565-bbb6-eeace529f3c5",
  DIFFERENT_TO_IMAGE: "73a32e2f-b0b5-5fca-98f2-59a7c13ebb16",
  DIFFERENT_TO_DESCRIPTION: "9077230f-dc72-5e40-96c1-703c0fe1db33",
  POOR_QUALITY: "fbc8df9b-49e1-5bbb-ac84-e1524a1ee8ae",
  TOO_EXPENSIVE: "8f3a2c40-3842-55ec-b720-fbfe1b132bbc",
  CHANGED_MY_MIND: "69bc2f4c-1fe6-59bc-9df8-203e2ec10cf8",
  ARRIVED_LATE: "9335a30d-55c9-5bd4-a780-e567a7fe1292",
  ACCIDENTAL_PURCHASE: "f6aced06-f031-5cdb-884f-ed1293014000",
} as const;

export type ReturnReasonKey = keyof typeof RETURN_REASONS;
