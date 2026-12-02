# Sanity Setup

Status: **project not created yet**. The site currently runs on the bundled demo dataset (local demo mode). This guide is extended in Phase 3 with the schema reference and editor publishing instructions.

## 1. Create the project (Midgrow, in the client's name)

1. Sign in at <https://www.sanity.io/manage> with the client's account (or an account in the client's organisation).
2. Create a new project named "Ideation Architect" with dataset **`production`** (public visibility is fine: drafts are never publicly readable, and no leads are stored in Sanity).
3. Note the **Project ID**.

## 2. Configure the website

Set these in `.env.local` (local) and in Vercel (Preview + Production):

| Variable | Value |
|---|---|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Project ID from step 1 |
| `NEXT_PUBLIC_SANITY_DATASET` | `production` |
| `SANITY_API_READ_TOKEN` | API → Tokens → add a **Viewer** token (used only for draft previews; server-side) |
| `SANITY_REVALIDATE_SECRET` | A random string of 32+ characters (generate with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`) |

## 3. CORS origins

Sanity manage → API → CORS origins → add, **with credentials allowed**:
- `http://localhost:3000`
- the Vercel preview domain pattern (e.g. `https://*-<team>.vercel.app`)
- the production domain(s)

## 4. Webhook (instant content updates)

Sanity manage → API → Webhooks → Create:

| Setting | Value |
|---|---|
| URL | `https://<production-domain>/api/revalidate` |
| Dataset | `production` |
| Trigger on | Create, Update, Delete |
| Filter | *(leave empty)* |
| Projection | `{_type}` |
| Status | Enabled |
| HTTP method | POST |
| Secret | the same value as `SANITY_REVALIDATE_SECRET` |
| Drafts | **off** (published documents only) |

The endpoint rejects any request without a valid signature (401). After a publish, the next visitor sees the updated content. If a webhook is ever missed, pages refresh on their own within an hour.

A second webhook for redirects (triggering a Vercel deploy hook) is added in Phase 7.

## 5. Studio

The Studio is served by the website at `/studio`. Until the project ID is set, `/studio` shows a setup notice instead.

## 6. Seeding demo content (Phase 3)

`npm run seed:demo` (added in Phase 3) imports the demo documents and photos into the dataset, using a write token held only on the developer's machine (`SANITY_API_WRITE_TOKEN`, never in Vercel). `npm run demo:remove` deletes every `demo-*` document.
