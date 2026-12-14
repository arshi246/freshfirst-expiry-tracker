
export type FoodStatus = "fresh" | "expiring" | "expired";

export type Food = {
  id: number;
  name: string;
  category: string;
  quantity: string;
  expiryDate: string;
  status: FoodStatus;
};
