import type { FoodStatus as UIFoodStatus } from "../types/food";

export type FoodStatus = "Expired" | "Use Today" | "Use Soon" | "Fresh";

export function getDaysRemaining(expiryDate: string): number {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  
  const expiry = new Date(expiryDate);
  expiry.setHours(0, 0, 0, 0);

  const difference = expiry.getTime() - today.getTime();
  const daysRemaining = Math.ceil(difference / (1000 * 60 * 60 * 24));

  return daysRemaining;
}

export function getStatus(expiryDate: string): FoodStatus {
  const daysRemaining = getDaysRemaining(expiryDate);

  if (daysRemaining < 0) {
    return "Expired";
  }

  if (daysRemaining === 0) {
    return "Use Today";
  }

  if (daysRemaining <= 3) {
    return "Use Soon";
  }

  return "Fresh";
}

export function getFoodStatus(expiryDate: string): {
  status: FoodStatus;
  daysRemaining: number;
} {
  const daysRemaining = getDaysRemaining(expiryDate);
  const status = getStatus(expiryDate);

  return { status, daysRemaining };
}

// Single source of truth for converting backend statuses to UI statuses
export function mapBackendStatusToUI(status: FoodStatus): UIFoodStatus {
  switch (status) {
    case "Expired":
      return "expired";
    case "Use Today":
    case "Use Soon":
      return "expiring";
    case "Fresh":
      return "fresh";
    default:
      return "fresh";
  }
}