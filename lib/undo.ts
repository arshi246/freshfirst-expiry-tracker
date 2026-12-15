import { FoodItem } from "./types";

export function createUndoManager<T = FoodItem>() {
  let deletedItem: T | null = null;

  return {
    storeDeletedItem(item: T) {
      deletedItem = item;
    },

    getDeletedItem(): T | null {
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
