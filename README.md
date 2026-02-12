# CryptoTrack Frontend

Modern cryptocurrency portfolio tracker built with Next.js 14, Tailwind CSS, and Clerk authentication.

## Tech Stack

- **Framework:** Next.js 14 (App Router)
- **Styling:** Tailwind CSS + Lucide Icons
- **Auth:** Clerk (Session management + JWT)
- **State/Fetching:** React Query (TanStack Query) + Axios
- **Charts:** Recharts
- **Font:** Inter (via `next/font`)

---

## Project Structure

```
crypto-track-frontend/
│
├── app/                  # Next.js App Router
│   ├── layout.tsx        # Root layout (ClerkProvider + QueryProvider)
│   ├── page.tsx          # Landing page
│   ├── dashboard/        # Protected dashboard route
│   │   ├── layout.tsx    # Dashboard shell
│   │   └── page.tsx      # Main dashboard view
│   └── globals.css       # Tailwind directives + custom styles
│
├── components/           # React components
│   ├── Navbar.tsx        # Top navigation
│   └── dashboard/        # Dashboard-specific components
│       ├── StatsCard.tsx
│       ├── AssetTable.tsx
│       ├── AddAssetDialog.tsx
│       ├── EditAssetDialog.tsx
│       ├── PortfolioChart.tsx
│       └── DashboardSkeleton.tsx
│
├── lib/                  # Utilities
│   ├── api-client.ts     # Axios client with Clerk auth interceptor
│   └── utils.ts          # Formatting helpers (currency, percent)
│
├── public/               # Static assets
│   └── favicon.svg       # Custom logo
│
└── .env                  # Environment variables
```

---

## Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

Create a `.env` file in the root:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...

NEXT_PUBLIC_API_URL=http://localhost:8000
```

### 3. Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)


---

## How to Test

### UI Flow (CRUD Testing)

Follow these steps to verify the application:

1.  **Login**: Access `/` and click "Sign In". Use your Clerk credentials.
2.  **View Dashboard**: You should be redirected to `/dashboard`.
    -   *Check*: "Portfolio Value" and "Total Invested" cards should show data (or 0 if empty).
    -   *Check*: "Allocations" chart (pie chart) should be visible.

3.  **Add Asset**:
    -   Click the **"Add Asset"** button.
    -   Select "Bitcoin" from quick select or type "bitcoin" manually.
    -   Enter Quantity: `1`, Buy Price: `50000`.
    -   Click "Add Asset".
    -   *Verify*: The new asset appears in the table. Portfolio Value updates immediately.

4.  **Edit Asset**:
    -   Click the **Pencil icon** on the Bitcoin row.
    -   Change Quantity to `2`.
    -   Click "Save Changes".
    -   *Verify*: Quantity updates to `2.000` and Total Value doubles.

5.  **Delete Asset**:
    -   Click the **Trash icon** on the row.
    -   Confirm the prompt.
    -   *Verify*: Asset is removed from the table.

### Visualization Page
-   **Path**: `/dashboard`
-   **Chart**: The "Portfolio Allocation" chart updates in real-time as you add/remove assets. Hover over segments to see percentages.

---

## Features

- **Authentication**: Secure sign-up/sign-in with Clerk.
- **Dashboard**: Real-time overview of total portfolio value and profit/loss.
- **Asset Management**: Add, edit, and delete crypto holdings.
- **Live Prices**: Real-time price updates (via backend -> CoinGecko).
- **Visualization**: Interactive portfolio allocation chart.
- **Responsive Design**: Fully responsive UI with a clean dark theme.

---

## Key Files

- **`lib/api-client.ts`**: Handles all backend communication. Automatically attaches the Clerk session token as a `Bearer` token to every request.
- **`app/layout.tsx`**: Wraps the app in `ClerkProvider` and `QueryClientProvider`.
- **`components/dashboard/AssetTable.tsx`**: Main component for listing assets with edit/delete actions.

---
