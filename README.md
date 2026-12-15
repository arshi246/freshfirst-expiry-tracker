# FreshFirst

An expiry tracker that tells you what to use first.

FreshFirst is a browser-based food expiry tracker for households, students, and anyone who wants a simple view of the food they have and what needs attention. Add food with an expiry date, review its current status, and keep the inventory available in browser storage on the device you are using.

## Features

- Add, edit, and delete food items with required-field validation.
- Show three visible status pills: `Fresh`, `Expiring Soon`, and `Expired`. Internally, dates are classified as `Fresh`, `Use Soon`, `Use Today`, or `Expired`; `Use Soon` and `Use Today` appear in the UI as `Expiring Soon`.
- Search food by name or category and filter with `All Foods`, `Fresh`, `Expiring Soon`, and `Expired` chips.
- View dashboard totals for all items and each visible status.
- Get a `Use First` recommendation for the most urgent item that is due today or soon. Statuses are refreshed when the app loads and once per day while it remains open.
- Request one short meal suggestion based on the current inventory, with a built-in fallback when the AI response is unavailable.
- Delete an item and undo the deletion.
- Import and export inventory data as JSON.
- Load example food data without duplicating matching items.
- Use a light or dark theme with a responsive layout.
- Persist the inventory in browser `localStorage`.

## Tech stack

- Next.js 16 with the App Router
- React 19
- TypeScript
- Tailwind CSS 4
- Lucide icons
- Jest and ESLint

## Getting started

### Prerequisites

- Node.js (LTS)
- npm

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

Run tests:

```bash
npm test
```

Build for production:

```bash
npm run build
```

Run linting:

```bash
npm run lint
```

## Limitations

- **Food safety:** FreshFirst tracks the dates you enter; it does not determine whether food is safe to eat. Always check appearance, smell, storage conditions, and package instructions.
- **Data location:** The inventory is stored in `localStorage` in the browser on this device. There is no account, cloud storage, or synchronization. Clearing browser data erases the list, and another browser or device has a separate list.
- **Input accuracy:** Statuses are only as accurate as the dates entered. An incorrect date produces an incorrect status.
- **AI meal suggestions:** Each request returns one short idea. If the AI service is unavailable because the app is offline, no API key is configured, or an error occurs, FreshFirst uses a built-in suggestion list. Suggestions are ideas, not dietary or medical advice.
- **Not included in this version:** Barcode scanning, photo or date scanning, push notifications, multi-user sharing, and any guarantee of food safety. These are future-scope ideas, not current features.

## Food safety note

Always check food appearance, smell, storage conditions, and package instructions. An expiry date tracker cannot guarantee that food is safe to eat.

## Team

- **Arshi Nisar** — Project lead: project coordination, work distribution, management, and testing — [nisararshi25@gmail.com](mailto:nisararshi25@gmail.com)
- **Hamza Yaseen** — Logic & backend: core logic, status engine, storage, tests, and API — [hamza.sce1@gmail.com](mailto:hamza.sce1@gmail.com)
- **Faraz Sohail** — UI & frontend: page structure, components, and styling — [kingfarazsohail786@gmail.com](mailto:kingfarazsohail786@gmail.com)

## License

This is a private project intended for personal or educational use.
