# C24 UI Master

This is a micro-frontend host app for the C24 platform. It loads each remote app on demand when the user visits that route.

## What this app does

- Hosts the main shell application
- Renders a home page with navigation links
- Dynamically loads remote apps for:
  - Buy Car
  - Sell Car
  - Servicing Car
  - Loans for Car

## Repos to run

Clone and start all of the following repositories in separate terminals:

- c24-ui-master
- c24-ui-buy-car
- c24-ui-sell-car
- c24-ui-servicing-car
- c24-ui-loans-for-car

## Run locally

From each repository:

```bash
npm install
npm run dev
```

Cross-app HMR is enabled in the Module Federation Vite config. The npm scripts
explicitly select `vite.config.ts` because TypeScript builds can emit a
`vite.config.js`, which Vite would otherwise prefer. Keep the shell and each
remote dev server running while developing; edits to a remote automatically
reload the shell's browser tab without restarting its terminal. Restart each
server once after updating these settings.

## Styling

The host app uses Tailwind CSS v4. Its utilities are loaded from `src/index.css`
with `@import "tailwindcss";`, and Tailwind automatically scans the project
source files for class names. Add styling with Tailwind utility classes rather
than custom CSS files or a legacy JavaScript Tailwind configuration.

Start the apps in this order:

1. c24-ui-buy-car
2. c24-ui-sell-car
3. c24-ui-servicing-car
4. c24-ui-loans-for-car
5. c24-ui-master

## Expected ports

- Buy Car: http://localhost:3001
- Sell Car: http://localhost:3002
- Servicing Car: http://localhost:3003
- Loans for Car: http://localhost:3004
- Master app: http://localhost:3000

## Check remote entry loading

Open the browser dev tools and go to the Network tab.

Then visit the host app at:

```text
http://localhost:3000
```

When you navigate to a route like:

- /buy
- /sell
- /servicing
- /loan

you should see the remote entry files being requested, such as:

- remoteEntry.js
- http://localhost:3001/remoteEntry.js
- http://localhost:3002/remoteEntry.js
- http://localhost:3003/remoteEntry.js
- http://localhost:3004/remoteEntry.js

If the remote entry loads only after you route into that module, the micro-frontend is loading correctly on demand.

## Notes

The host app uses Module Federation and lazy route-based loading so the remote modules are not loaded as soon as the home page opens.

## Aditional Info and architecture details

Successfully configured a route-level Module Federation (MFE) setup where:

- **Host App** (c24-ui-master) runs on `http://localhost:3000`
- **Remote App** (c24-ui-buy-car) runs on `http://localhost:3001`
- Routes starting with `/buy/*` are dynamically loaded from the remote application

## Setup Details

### 1. **Dependencies Added**

Both repositories now include:

- `react-router-dom` - For client-side routing
- `antd` - Ant Design component library
- `tailwindcss` - Utility-first CSS framework
- `@tailwindcss/postcss` - Tailwind CSS v4 PostCSS plugin

### 2. **Styling Setup**

- **Tailwind CSS**: Configured with PostCSS in both apps
  - `tailwind.config.js` - Tailwind configuration
  - `postcss.config.js` - PostCSS configuration with @tailwindcss/postcss plugin
  - Both `index.css` files include `@tailwind` directives
- **Ant Design**: Imported globally in both apps
  - `antd/dist/reset.css` imported in `main.tsx` for style reset
  - Tailwind's `corePlugins.preflight` set to false to avoid conflicts

### 3. **Remote App Structure (c24-ui-buy-car)**

```
src/
├── pages/
│   ├── Listing.tsx     - Car listing page with table
│   └── Detail.tsx      - Car detail page with full information
├── BuyCarApp.tsx       - Router wrapper component
├── routes.tsx          - Route definitions
└── App.tsx             - Main app component
```

**Pages Created:**

- **Listing Page** (`/buy`):
  - Displays cars in an Ant Design Table
  - Shows brand, model, year, price, and status
  - "View Details" button links to detail page
- **Detail Page** (`/buy/:id`):
  - Shows full car details with Descriptions component
  - Car specifications and pricing information
  - Action buttons: Contact Dealer, Schedule Test Drive, Add to Wishlist

### 4. **Host App Structure (c24-ui-master)**

```
src/
├── pages/
│   └── Home.tsx            - Landing page
├── components/
│   └── BuyCarLayout.tsx    - MFE wrapper with lazy loading
└── App.tsx                 - Main router
```

**Features:**

- Home page with navigation to browse cars
- Lazy-loaded BuyCarApp component via React's Suspense
- Route-based MFE loading at `/buy/*`

### 5. **Module Federation Configuration**

**Remote App (c24-ui-buy-car) - vite.config.ts:**

- Exposes `./BuyCar` - Original BuyCar component
- Exposes `./BuyCarApp` - New router-wrapped component (for route-level MFE)
- Shared dependencies: react, react-dom, react-router-dom (all singleton)

**Host App (c24-ui-master) - vite.config.ts:**

- Remotes: Maps `c24_ui_buy_car` to `http://localhost:3001/remoteEntry.js`
- Shared dependencies: react, react-dom, react-router-dom (all singleton)

### 6. **Type Declarations**

Updated `declarations.d.ts` in host app to support TypeScript for the remote module:

```typescript
declare module "c24_ui_buy_car/BuyCarApp" {
  import { ComponentType } from "react";
  const BuyCarApp: ComponentType;
  export default BuyCarApp;
}
```

### 7. **Routing Flow**

**Host App Routes:**

- `/` - Home page
- `/buy/*` - Lazy-loads BuyCarApp from remote

**Remote App Routes (exposed as BuyCarApp):**

- `/buy` - Listing page
- `/buy/:id` - Detail page

### 8. **Build Status**

✅ Both apps build successfully
✅ TypeScript compilation passes
✅ No build warnings related to configuration

## How to Test

### Start Remote App (Terminal 1)

```bash
cd c24-ui-buy-car
npm run dev
```

This starts on `http://localhost:3001`

### Start Host App (Terminal 2)

```bash
cd c24-ui-master
npm run dev
```

This starts on `http://localhost:3000`

### Testing Steps

1. Navigate to `http://localhost:3000` (Host App)
2. Click "Browse Cars" or "Start Shopping" button
3. Verify the Listing page loads from the remote app
4. Click "View Details" on any car
5. Verify the Detail page loads correctly
6. Go back to listing
7. Check that both pages use Tailwind CSS and Ant Design components

## Benefits of This Setup

- ✅ Route-level code splitting and lazy loading
- ✅ Independent deployment of the cars module
- ✅ Shared React, React Router, and dependencies between apps
- ✅ Consistent styling with Tailwind CSS and Ant Design
- ✅ Type-safe component imports via module federation
- ✅ Seamless user experience with integrated routing
