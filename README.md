# Technician Work Orders

Next.js + TypeScript assessment app for managing technician work orders.

## Quick start

```bash
npm install
npm run seed
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Scripts

| Command | Purpose |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Production build |
| `npm run start` | Run the production build |
| `npm run seed` | Reset `data/work-orders.json` with sample orders |
| `npm run test` | Run unit/component tests (Vitest) |
| `npm run lint` | ESLint |

## Testing

```bash
npm run test
```

Two tests, focused on the core path:

1. **Unit** — Zod schema validation (`src/lib/work-orders/schema.test.ts`)
2. **Component** — form shows field errors after a failed create (`src/components/work-order-form.test.tsx`)

Playwright E2E was skipped to stay inside the timebox. The API and UI flows are straightforward to verify manually (see demo video).

## Decisions (4–8h timebox)

| Area | Choice | Why |
| --- | --- | --- |
| Filter vs search | **Status filter** | Server-driven via `?status=`, no client-side list filtering logic |
| Server data access | Repository import on server pages | Avoids self-HTTP during SSR; API stays the mutation contract |
| Caching | `force-dynamic` | JSON file has no invalidation hook; static cache would serve stale data |
| Persistence | `data/work-orders.json` | Matches brief; swap repository impl for a DB later |
| Client components | Form, delete, filter only | Everything else stays server-rendered |
| Delete UX | `window.confirm` | Good enough for scope; modal would be polish, not value |
| Tests | 2 targeted tests | Cover validation + form error path without a heavy test suite |

## Architecture

- **App Router** with Server Components for list, detail, and edit pages
- **Route Handlers** at `src/app/api/work-orders` for CRUD
- **Zod** validation server-side; field errors returned to forms
- Descriptions rendered as plain text (`whitespace-pre-wrap`), not `dangerouslySetInnerHTML`

## API

```
GET    /api/work-orders?status=Open
POST   /api/work-orders
GET    /api/work-orders/:id
PUT    /api/work-orders/:id
DELETE /api/work-orders/:id
```

Validation errors return `400`:

```json
{
  "message": "Validation failed",
  "errors": {
    "title": "Title must be at least 2 characters"
  }
}
```

## Submission

### Repository

Push this folder to a **public** GitHub repository and reply to the application email with the URL.

```bash
git add .
git commit -m "Add technician work orders assessment app"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

### Videos

Upload both videos to Google Drive, Loom, or YouTube (unlisted) and paste the links below before submitting.

| Video | Max length | Link |
| --- | --- | --- |
| **Demo** — create, detail, edit, delete, status filter | 5 min | _add your link_ |
| **Self-introduction** — see `docs/VIDEO_SCRIPTS.md` | 1 min | _add your link_ |

**Demo shot list (~3 min is enough):**

1. List page with seeded orders
2. Filter by status (e.g. Open → In Progress)
3. Create a new order
4. Open detail view
5. Edit title/status, save
6. Delete and confirm it disappears from the list

See `docs/VIDEO_SCRIPTS.md` for a full demo script and a 1-minute self-intro template.
