# ℹ️ Project Notes & Setup Instructions

> This assignment is based on the **Next-Forge** boilerplate.  
> Since the requirements only involve the main application and landing page (`apps/app` + `apps/web`), I’ve removed / disabled the tooling and services that are not required for this assignment.  
> Below is a clear summary of what was adjusted and how to run the project locally.

---

## ✅ What I Disabled (Not Relevant to This Assignment)

| Item | Status | Reason |
|------|--------|------------------------------------------------------------------|
| `apps/docs` (Mintlify) | **Disabled** | No documentation required |
| `apps/api` (Stripe / API) | **Disabled** | Stripe listener and server API not part of scope |
| Liveblocks Realtime Auth | **Removed** | Replaced with static `Response.json()` (not required) |
| `/app/(authenticated)/search/page.tsx` | **Renamed → `page.tsx.bak`** | Page not part of scope (prevents Next.js route validation) |
| Sentry integration | **Disabled** | Error monitoring not needed |
| Clerk / Basehub Env Vars | **Commented** | Authentication not part of the assignment |
| Vitest `NODE_ENV` syntax | **Fixed** | Replaced with `cross-env` for Windows compatibility |

---

## 🧪 Local Development

Run everything from the **repo root** (`my-app/`):

### Install dependencies

```bash
pnpm install
```

### Run both apps locally

```bash
pnpm turbo run dev --filter=app --filter=web
```

| Workspace | URL |
|----------|---------------------------|
| `app`    | http://localhost:3000     |
| `web`    | http://localhost:3001     |

### Build a single workspace

```bash
# Build app
pnpm turbo run build --filter=app

# Build web
pnpm turbo run build --filter=web
```

> *(You can add `--no-cache --ignore-scripts` if you want to skip tests in local build.)*

---

## 🚀 Vercel Deployment Setup

This project is deployed as **two separate Vercel projects**:

| Vercel Project | Root Directory | Build Command | Output Directory |
|----------------|----------------|------------------------------|------------------|
| `app`          | `apps/app`     | `pnpm turbo run build`       | `.next`           |
| `web`          | `apps/web`     | `pnpm turbo run build`       | `.next`           |

⚠️ The `--filter` flag is **not required in Vercel** because the **Root Directory is already scoped** to a single workspace.

### Required Environment Variables (Vercel)

| Project | Name | Value |
|--------|--------------------------|-----------------------------------------|
| `app`  | NEXT_PUBLIC_APP_URL      | URL of the deployed App project         |
| `app`  | NEXT_PUBLIC_WEB_URL      | URL of the deployed Web project         |
| `web`  | –                         | _None required at the moment_           |

---

## ✅ Ready for Review

Only the **main application (`apps/app`)** and the **landing site (`apps/web`)** are in scope for this assignment.  
All other features from the base starter have been **cleanly disabled**, and the app builds and runs successfully **locally** and on **Vercel**.

If needed, any of the optional services (Sentry, Clerk, Mintlify, Liveblocks, Stripe, etc.) can be re-enabled easily.
