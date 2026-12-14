# Person 2 Implementation - Integration Guide

## Overview
All Person 2 backend/logic tasks have been implemented. This guide explains how to integrate them into the UI.

## Available Functions

### 1. Types (`lib/types.ts`)
```typescript
import { FoodItem } from "@/lib/types";

type FoodItem = {
  id: string;
  name: string;
  expiryDate: string; // YYYY-MM-DD format
  createdAt: string;  // ISO timestamp
};
```

### 2. Status Engine (`lib/status.ts`)
```typescript
import { getStatus, getDaysRemaining, getFoodStatus } from "@/lib/status";

// Get status only: "Expired" | "Use Today" | "Use Soon" | "Fresh"
const status = getStatus(food.expiryDate);

// Get days remaining (can be negative for expired)
const days = getDaysRemaining(food.expiryDate);

// Get both together
const { status, daysRemaining } = getFoodStatus(food.expiryDate);
```

### 3. Storage (`lib/storage.ts`)
```typescript
import { 
  loadFoodItems, 
  saveFoodItems, 
  updateFoodItem, 
  deleteFoodItem 
} from "@/lib/storage";

// Load all items (returns empty array if none)
const items = loadFoodItems();

// Save all items (overwrites existing)
saveFoodItems(items);

// Update one item
updateFoodItem(updatedItem);

// Delete one item by ID
deleteFoodItem(itemId);
```
**Note**: All functions handle browser/server rendering correctly (safe for SSR).

### 4. Sorting (`lib/sorting.ts`)
```typescript
import { sortByExpiry } from "@/lib/sorting";

// Returns NEW array sorted by expiry date (closest first)
const sorted = sortByExpiry(items);
```

### 5. Use First Logic (`lib/useFirst.ts`)
```typescript
import { getUseFirstItem } from "@/lib/useFirst";

// Returns the item that should be used first (expires soonest within 3 days)
// Returns null if no urgent items
const urgentItem = getUseFirstItem(items);
```

### 6. Filtering (`lib/filtering.ts`)
```typescript
import { filterFoodItems, filterByStatus } from "@/lib/filtering";

// Filter by category
const filtered = filterFoodItems(items, "Use Soon"); // "All" | "Fresh" | "Use Soon" | "Use Today" | "Expired"

// Or filter by specific status
const expired = filterByStatus(items, "Expired");
```

### 7. Undo (`lib/undo.ts`)
```typescript
import { createUndoManager } from "@/lib/undo";

// Create an undo manager (typically one per component)
const undoManager = createUndoManager();

// Before deleting, store the item
undoManager.storeDeletedItem(itemToDelete);

// Check if there's an item to restore
if (undoManager.hasDeletedItem()) {
  const item = undoManager.getDeletedItem();
  // Restore item...
  undoManager.clearDeletedItem();
}
```

### 8. Example Data (`lib/exampleData.ts`)
```typescript
import { getExampleData } from "@/lib/exampleData";

// Get 4 example food items (Bread, Milk, Banana, Tomato)
const examples = getExampleData();
```

### 9. Export/Import (`lib/exportImport.ts`)
```typescript
import { 
  exportToJSON, 
  downloadJSON, 
  importFromJSON, 
  importFromFile 
} from "@/lib/exportImport";

// Export to JSON string
const json = exportToJSON(items);

// Trigger download
downloadJSON(items, "my-foods.json");

// Import from JSON string (throws error if invalid)
try {
  const items = importFromJSON(jsonString);
} catch (error) {
  console.error("Import failed:", error.message);
}

// Import from file
try {
  const items = await importFromFile(file);
} catch (error) {
  console.error("Import failed:", error.message);
}
```

### 10. AI Meal Suggestions (`lib/meals.ts`)
```typescript
import { getMealSuggestion, getFallbackMealSuggestion } from "@/lib/meals";

// Get AI suggestion (automatically falls back if API fails)
const suggestion = await getMealSuggestion(foods);

// Get only fallback (no API call)
const fallback = getFallbackMealSuggestion(foodNames);
```

### 11. API Route (`/api/meal-idea`)
```typescript
// POST to /api/meal-idea
const response = await fetch("/api/meal-idea", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ foods: ["Bread", "Milk", "Banana"] }),
});

const { suggestion } = await response.json();
```

**Environment Variable**: Create `.env.local` with `GROQ_API_KEY=your_key` for AI features. If not set, built-in fallbacks are used.

## Typical Usage Patterns

### Loading and Displaying Items
```typescript
"use client";
import { useState, useEffect } from "react";
import { loadFoodItems, sortByExpiry } from "@/lib/...";
import { getFoodStatus } from "@/lib/status";

function FoodList() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    setItems(sortByExpiry(loadFoodItems()));
  }, []);

  return (
    <div>
      {items.map(item => {
        const { status, daysRemaining } = getFoodStatus(item.expiryDate);
        return <div key={item.id}>{item.name} - {status}</div>;
      })}
    </div>
  );
}
```

### Adding an Item
```typescript
import { loadFoodItems, saveFoodItems } from "@/lib/storage";

function addItem(name: string, expiryDate: string) {
  const items = loadFoodItems();
  const newItem = {
    id: crypto.randomUUID(),
    name,
    expiryDate,
    createdAt: new Date().toISOString(),
  };
  saveFoodItems([...items, newItem]);
}
```

### Deleting with Undo
```typescript
const undoManager = createUndoManager();

function deleteItem(id: string) {
  const items = loadFoodItems();
  const item = items.find(i => i.id === id);
  if (item) {
    undoManager.storeDeletedItem(item);
    deleteFoodItem(id);
  }
}

function undoDelete() {
  const item = undoManager.getDeletedItem();
  if (item) {
    const items = loadFoodItems();
    saveFoodItems([...items, item]);
    undoManager.clearDeletedItem();
  }
}
```

## Testing
All core functions are tested:
- `npm test` runs Jest tests
- Coverage: status, sorting, storage functions

## Important Notes
1. All storage functions are SSR-safe (check for browser environment internally)
2. Use `"use client"` directive in components that use localStorage
3. Dates should be in YYYY-MM-DD format
4. AI meal suggestions work without API key (built-in fallbacks)
5. All functions return new arrays (no mutations)
6. IDs should be generated with `crypto.randomUUID()`

## Status Colors (Suggestion)
- **Expired**: Red
- **Use Today**: Orange
- **Use Soon**: Yellow
- **Fresh**: Green
