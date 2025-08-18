# ℹ️ Project Notes & Setup Instructions

<img width="1643" height="1059" alt="image" src="https://github.com/user-attachments/assets/3d0a562e-85ea-4993-8316-6aae13a9acbf" />


> This assignment is based on the **Next-Forge** boilerplate.  
> Since the requirement only involves the **main application** (`apps/app`), I’ve removed / disabled all additional tooling, pages and services that are not required for this assignment.  
> Below is a clear summary of what was adjusted and how to run the project locally.

---

## ✅ What I Disabled (Not Relevant to This Assignment)

| Item | Status | Reason |
|------|--------|------------------------------------------------------------------|
| `apps/docs` (Mintlify) | **Disabled** | No documentation required |
| `apps/api` (Stripe / API) | **Disabled** | Stripe listener and server API not part of scope |
| `apps/web` (Landing site) | **Disabled** | Not required for this assignment |
| Liveblocks Realtime Auth | **Removed** | Replaced with static `Response.json()` (not required) |
| `/app/(authenticated)/search/page.tsx` | **Renamed → `page.tsx.bak`** | Page not part of scope (prevents Next.js route validation) |
| Sentry integration | **Disabled** | Error monitoring not needed |
| Clerk  | **Implemented** | Google authentication has been set up using Clerk |
| Vitest `NODE_ENV` syntax | **Fixed** | Replaced with `cross-env` for Windows compatibility |

---

## 🧪 Local Development

Run everything from the **repo root** (`my-app/`):

### Install dependencies

```bash
pnpm install
```

### Run the app locally

```bash
pnpm turbo run dev --filter=app
```

> App will run at: **http://localhost:3000**

### Build the app

```bash
pnpm turbo run build --filter=app
```

> *(You can add `--no-cache --ignore-scripts` if you want to skip tests in local build.)*

---

## 🚀 Vercel Deployment Setup

| Setting | Value |
|--------|---------------------------|
| **Root Directory** | `apps/app` |
| **Build Command** | `pnpm turbo run build` |
| **Output Directory** | `.next` |

### Required Environment Variables (Vercel)

| Name | Value |
|--------------------------|------------------------------|
| NEXT_PUBLIC_APP_URL      | URL of the deployed App project |

---

## ✅ Ready for Review

Only the **main application (`apps/app`)** is in scope for this assignment.  
All other features from the base starter have been **cleanly removed or disabled**, and the app builds and runs successfully **locally** and on **Vercel**.

If needed, any of the optional services (Sentry, Clerk, Mintlify, Liveblocks, Stripe, etc.) can be re-enabled easily.
