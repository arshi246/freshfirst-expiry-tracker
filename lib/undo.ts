import { FoodItem } from "./types";

export function createUndoManager() {
  let deletedItem: FoodItem | null = null;

  return {
    storeDeletedItem(item: FoodItem) {
      deletedItem = item;
    },

    getDeletedItem(): FoodItem | null {
      return deletedItem;
    },

    clearDeletedItem() {
      deletedItem = null;
    },

    hasDeletedItem(): boolean {
      return deletedItem !== null;
    },
  };
}
