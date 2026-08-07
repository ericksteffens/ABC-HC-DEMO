# HCP Webinar Demo — Claude Code Setup Guide

## What this project is

This is a live webinar demo site combining **PathFactory Chat Factory** (AI content discovery) with a **Kaltura Conversational Avatar** (eSelf-backed, clientId + flowId auth) for a generic Healthcare Provider use case.

The demo was built by Corey as a starting point. All brand content, colors, copy, and Groq enrichment are complete. The only things left to wire in are the credentials from PathFactory and the Kaltura Conversational Studio, which the AE or SE demoing the webinar will provide.

**Stack:**
- Frontend: Vanilla JS + Vite + single HTML entry point (`hcp-demo.html`)
- Avatar: Kaltura Conversational Avatar SDK (eSelf under the hood) — `clientId` + `flowId` auth
- Content: PathFactory Chat Factory — org, pool, context UUIDs
- Search/Knowledge: Kaltura Genie API — partner ID `6510092`, requires fresh KS
- Enrichment: Groq (Llama 3.3 70B) — `.env` has a working API key
- Deployment: Vercel (static, Vite build)

---

## Auto-Setup: What Claude Should Do When This Repo Is Opened

**Run this immediately when loading the project:**

```bash
grep -r "TODO_" . --include="*.html" --include="*.js" --include="*.json" --include="*.env" 2>/dev/null
```

For each unique `TODO_` placeholder found, ask the user to provide the value, then find-replace it across all files where it appears. After all values are supplied, run `npm run dev` to confirm the site loads at `http://localhost:3104/hcp-demo.html`.

---

## Variables to Supply

All `TODO_` placeholders are in [hcp-demo.html](hcp-demo.html) inside the `hcpSettings` object.

**Note:** `genieKs` is no longer a `TODO_` — it is generated automatically on every `npm run dev` / `npm run build` via `scripts/gen-ks.js`. See the section below.

| Placeholder | Description | Where to get it |
|---|---|---|
| `TODO_AVATAR_CLIENT_ID` | Kaltura Conversational Avatar Client ID | [studio.kaltura.com](https://studio.kaltura.com) → Conversational Studio → your agent → Client ID |
| `TODO_AVATAR_FLOW_ID` | Kaltura Conversational Avatar Flow ID | [studio.kaltura.com](https://studio.kaltura.com) → Conversational Studio → your agent → Flow ID |
| `TODO_PF_CLIENT_ID` | PathFactory Chat Factory Client ID | PathFactory account → Settings → API → Client ID |
| `TODO_PF_ORG_ID` | PathFactory Organization UUID | PathFactory account → Settings → Organization UUID |
| `TODO_PF_CONTENT_POOL_ID` | PathFactory Content Pool UUID | PathFactory → Content Pools → select HCP pool → UUID in URL |
| `TODO_PF_CONTEXT_UUID` | PathFactory Context UUID | PathFactory → Contexts → select the HCP context → UUID |
| `TODO_PF_CF_BASE_URL` | PathFactory Chat Factory base URL | Your PathFactory subdomain, e.g. `https://yourco.pathfactory.com` |

**Groq API key** is already set in [.env](.env) — do not commit `.env` to git.

---

## Generating a Fresh Genie KS (automatic)

**You don't need to do this manually.** Every `npm run dev` and `npm run build` automatically calls `scripts/gen-ks.js`, which hits the Kaltura session API with the admin secret from `.env` and writes a fresh KS to `.env.local`. Vite picks it up as `import.meta.env.VITE_GENIE_KS`.

To regenerate manually at any time:
```bash
npm run gen-ks
```

The `.env` file (gitignored) must be present with `KALTURA_ADMIN_SECRET=<secret>`. If `.env` is missing, the script skips silently — get the `.env` file from Corey.

---

## Running Locally

```bash
npm install
npm run dev
# Opens at http://localhost:3104/hcp-demo.html
```

---

## Deploying to Vercel

1. Push repo to GitHub (public)
2. Import into [vercel.com](https://vercel.com) → New Project → select repo
3. Framework preset: **Vite**
4. Add environment variable: `VITE_GROQ_API_KEY` = (value from `.env`)
5. Deploy — root URL serves `hcp-demo.html` via the rewrite in [vercel.json](vercel.json)

**Important:** The Genie KS is hardcoded in `hcp-demo.html`. Vercel serves it as a static file — there is no server-side secret rotation. Regenerate the KS in the HTML before deploying for a live demo.

---

## Project Background (for context)

- **Built by:** Corey (Solutions Engineer)
- **Purpose:** Live webinar demo — PathFactory Chat Factory + Kaltura Conversational Avatar combo
- **Base:** Adapted from the LSEG Chat Demo (lseg-chat-demo-main.zip) — same runtime architecture
- **Avatar SDK:** `src/kre-runtime.js` — reads `avatarClientId` and `avatarFlowId` from `hcpSettings` object, falls back to kre-runtime.js defaults if not set
- **Groq enrichment:** `src/services/groq.js` — rewrites PathFactory RAG answers in conversational tone, captures leads, scores buying intent
- **Admin panel:** `src/components/admin-panel.js` — accessible via the "Admin" button top-right; shows live intent scoring, PathFactory content pool status, avatar config

## What Corey Built / What You're Finishing

**Already done:**
- Full HCP brand (navy/blue color scheme, healthcare copy, clinical sector pills)
- Healthcare Groq system prompt (EHR, HIPAA, workflow, patient engagement knowledge)
- Admin panel default queries updated for healthcare
- Avatar credentials surfaced in `hcpSettings` (visible, grep-able)
- Kaltura partner ID `6510092` wired directly (no TODO needed)
- Groq API key in `.env`

**Remaining (fill in the TODOs):**
- PathFactory credentials (org, pool, context, base URL, client ID)
- Avatar credentials (client ID + flow ID from Kaltura Conversational Studio)
- Fresh Genie KS (generate before demo day)
- Player uiconf ID (new HCP-branded widget from Kaltura Studio)
