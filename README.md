# TurfSync Client

A modern sports turf discovery, hourly slot booking, and venue management web application for Bangladesh (`BDT ৳`), built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **TanStack Query**, and **Stripe Hosted Checkout**.

---

## 1. Project Overview & Problem Statement

Booking football, cricket, badminton, or tennis turfs in Bangladesh often relies on scattered phone calls, unverified availability, and manual payment tracking. **TurfSync** replaces that friction with one platform where:

- **Players** can search venues by area or sport, view live hourly slot availability, and lock in matches online with transparent BDT (`৳`) pricing.
- **Turf Owners** can publish and update venues, approve paid booking requests, mark games as completed, and track per-venue revenue.
- **Admins** can monitor platform-wide KPIs and revenue trends, manage user roles and account status, and audit every Stripe transaction.

---

## 2. Roles & Dashboards

| Role | Routes | Capabilities |
| :--- | :--- | :--- |
| **Player** | `/player/dashboard` | Summary KPIs (`Total Bookings`, `Active`, `Completed`, `Total Spent`), status-filtered booking & payment history, cancel or remove eligible bookings |
| **Owner** | `/owner/dashboard`, `/owner/turfs`, `/owner/bookings` | Revenue-by-turf Recharts bar chart, full Turf CRUD (create/edit/delete), incoming booking queue with Approve / Mark Completed / Cancel actions |
| **Admin** | `/admin/dashboard`, `/admin/users`, `/admin/payments` | Platform KPIs, revenue-over-time area chart, users-by-role breakdown, user management (search, filter, role switch, block/unblock, soft delete), full Stripe payments ledger |

---

## 3. Key Features

- **Authentication:** Email/password Login & Signup (React Hook Form + Zod validation), Google OAuth (`@react-oauth/google`), and Quick Demo Access buttons on `/login`.
- **Next.js 16 Proxy Guard (`src/proxy.ts`):** Server-side JWT expiry and role checks protect `/player/*`, `/owner/*`, and `/admin/*` on reloads and direct navigation while preserving `?redirect=` paths for seamless return after login.
- **Server-Side Discovery (`/turfs`):** Debounced search and location filters, sport type filtering, sorting (`newest`, `price_asc`, `price_desc`), and URL-synced pagination backed directly by `GET /turfs`.
- **Live Slot Locking & Stripe Checkout (`/turfs/[id]`):** Real-time 17-slot hourly picker (`06:00-07:00` to `22:00-23:00`), `409 Conflict` double-booking handling with automatic slot refresh, Stripe Hosted Checkout redirect, and automatic verification on `/payment/success`.
- **Consistent UI States:** Every data-fetching view handles Loading (skeletons), Error (with Retry), Empty (with action CTA), and Success (with `sonner` toast feedback).
- **Zero `any` Policy:** Strict TypeScript enforced alongside ESLint `@typescript-eslint/no-explicit-any: "error"`.

---

## 4. Tech Stack & Folder Structure

- **Framework:** Next.js `16.5.3` (App Router, Turbopack), React `19.2`, TypeScript `5.9`
- **Styling & Icons:** Tailwind CSS v4, `Plus Jakarta Sans`, `lucide-react`
- **Data & State:** TanStack Query v5, Axios
- **Forms & Validation:** React Hook Form, Zod v4, `@hookform/resolvers`
- **Auth & Charts:** `@react-oauth/google`, `js-cookie`, `jwt-decode`, Recharts, `sonner`

```text
turfsync-client/
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── login/page.tsx
│   │   │   └── signup/page.tsx
│   │   ├── (public)/
│   │   │   ├── turfs/
│   │   │   │   ├── page.tsx
│   │   │   │   └── [id]/page.tsx
│   │   │   └── payment/
│   │   │       ├── success/page.tsx
│   │   │       └── cancel/page.tsx
│   │   ├── (player)/player/
│   │   │   ├── layout.tsx
│   │   │   └── dashboard/page.tsx
│   │   ├── (owner)/owner/
│   │   │   ├── layout.tsx
│   │   │   ├── dashboard/page.tsx
│   │   │   ├── turfs/page.tsx
│   │   │   └── bookings/page.tsx
│   │   ├── (admin)/admin/
│   │   │   ├── layout.tsx
│   │   │   ├── dashboard/page.tsx
│   │   │   ├── users/page.tsx
│   │   │   └── payments/page.tsx
│   │   ├── globals.css
│   │   ├── icon.svg
│   │   ├── layout.tsx
│   │   └── page.tsx
│   ├── components/
│   │   ├── auth/GoogleAuthButton.tsx
│   │   ├── dashboard/{RevenueChart,StatusBadge}.tsx
│   │   ├── shared/{DashboardSidebar,EmptyState,ErrorState,Footer,Navbar,Pagination,StatCard}.tsx
│   │   ├── turfs/{FeaturedTurfsSection,SlotPicker,TurfCard,TurfFilterBar,TurfFormModal}.tsx
│   │   └── ui/{Badge,Button,Card,Input,Modal,Skeleton}.tsx
│   ├── lib/{auth,axiosInstance,queryClient,utils}.ts
│   ├── providers/AppProviders.tsx
│   ├── types/index.ts
│   └── proxy.ts
├── .env.example
└── package.json
```

---

## 5. Live Links & Test Credentials

- **Live Client App:** `https://turfsync-client.vercel.app`
- **Backend API:** `https://turfsync-server.vercel.app/api/v1`
- **Client Repo:** `https://github.com/akashdnet/turfsync-client`

| Role | Email | Password |
| :--- | :--- | :--- |
| **Admin** | `admin@turfsync.com` | `Admin@123` |
| **Owner** | `owner@turfsync.com` | `Owner@123` |
| **Player** | `player@turfsync.com` | `Player@123` |

*(Quick Demo Access buttons are also available directly on `/login`.)*

---

## 6. Token Storage & Security Rationale

- **Where the JWT lives:** The backend access token is stored in the `accessToken` cookie via `js-cookie` (`sameSite: "lax"`, `path: "/"`, `secure` on HTTPS, 7-day expiry) and attached to API calls via the `Authorization: Bearer <token>` header in `axiosInstance.ts`. Non-sensitive user display metadata (`turfsync_user`) is cached in `localStorage`.
- **Why this approach:** The frontend and backend (`turfsync-server.vercel.app`) run on separate cross-origin domains. Using a readable cookie plus `Bearer` header enables both reliable cross-origin API authentication and reload-safe server-side route protection inside Next.js 16's `src/proxy.ts` before protected pages render.
- **Trade-off:** For a same-domain deployment, `httpOnly`, `Secure` cookies set directly by the server would provide stronger protection against XSS token theft. Here, that trade-off is mitigated by React's escaping, strict open-redirect checks on `?redirect=`, automatic `401` session clearing, and server-side signature/expiry verification on every protected backend endpoint.

---

## 7. Key Design Decisions & Why

1. **TanStack Query Cache Invalidation:** Every booking, turf CRUD, and admin user mutation invalidates only the affected query keys (`player-bookings`, `owner-bookings`, `owner-turfs`, `turf-slots`, `admin-users`, `dashboard-stats`) so KPI cards, charts, and tables stay in sync without full-page reloads.
2. **Next.js 16 `src/proxy.ts` with `?redirect=` Preservation:** Unauthenticated requests to `/player/*`, `/owner/*`, or `/admin/*` are intercepted before rendering, redirected to `/login?redirect=<intended-path>`, and returned directly to their original destination after sign-in. Role mismatches redirect users to their own dashboard.
3. **Stripe Hosted Checkout:** No Stripe keys live on the client. All session creation, amount calculation, and payment verification happen on `turfsync-server`, keeping the frontend slim and preventing client-side price tampering.

---

## 8. Local Setup

```bash
# 1. Clone and install dependencies
git clone https://github.com/akashdnet/turfsync-client.git
cd turfsync-client
npm install

# 2. Configure environment variables
cp .env.example .env.local
# Update NEXT_PUBLIC_API_URL and NEXT_PUBLIC_GOOGLE_CLIENT_ID in .env.local

# 3. Start the development server
npm run dev
```

Available scripts:

- `npm run dev` — Run local dev server on `http://localhost:3000`
- `npm run lint` — Run ESLint checks
- `npm run build` — Build production bundle
- `npm run start` — Serve production build
