# HCP Webinar Demo

A live webinar demo site combining **PathFactory Chat Factory** (AI-powered content discovery) with a **Kaltura Conversational Avatar** (eSelf-backed) for a generic Healthcare Provider use case.

Built as a single-page Vite app — no backend required. Deployed as a static site on Vercel.

---

## Where This Started / What Was Built

**Origin:** Adapted from the LSEG Chat Demo (internal Kaltura/PathFactory demo build). The LSEG demo itself descended from an AGTEK earthworks demo and before that an HPE demo — all built on the same `kre-runtime.js` architecture (KRE = Kaltura Revenue Engagement widget).

**What Corey built for HCP:**
- Full rebrand: navy/clinical-blue color scheme, healthcare copy, clinical sector pills, HCP wordmark
- Healthcare Groq system prompt (EHR, HIPAA, workflow, patient engagement, revenue cycle knowledge)
- Admin panel default queries updated for healthcare
- Avatar credentials (`avatarClientId`, `avatarFlowId`) surfaced in the main `hcpSettings` object so they're visible and grep-able
- Kaltura partner ID `6510092` wired directly (Corey's account)
- Groq API key pre-loaded in `.env`
- `TODO_*` placeholders for all PathFactory and avatar credentials the AE/SE needs to supply

**What's left:** Fill in the `TODO_*` placeholders (see table below) and deploy.

---

## What This Demo Does

The demo page presents as a healthcare provider's website. It includes:

- **Kaltura AI chat widget** — powered by PathFactory Chat Factory (RAG-based content recommendations) + Groq enrichment (conversational tone, lead capture, buying intent scoring)
- **Conversational Avatar** — Kaltura Conversational Studio / eSelf avatar embedded via Client ID + Flow ID
- **Genie knowledge search** — Kaltura Genie API returns relevant video clips from the content library for inline playback
- **Admin panel** — accessible via the "Admin" button (top right); shows live intent scoring, PathFactory pool status, avatar config, and conversation analytics

---

## Quick Start

```bash
npm install
npm run dev
# Opens at http://localhost:3104/hcp-demo.html
```

| Command | Purpose |
|---|---|
| `npm run dev` | Dev server with hot reload |
| `npm run build` | Production bundle → `dist/` |
| `npm run preview` | Preview the production build locally |

---

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | Vanilla JS + Vite |
| Avatar | Kaltura Conversational Avatar SDK (eSelf engine, clientId + flowId auth) |
| Content discovery | PathFactory Chat Factory (org / pool / context UUID pattern) |
| Knowledge search | Kaltura Genie API (partner 6510092) |
| Enrichment | Groq API (Llama 3.3 70B) |
| Deployment | Vercel (static, Vite build) |

---

## Project Structure

```
hcp-demo.html              ← Main entry point — all config + credentials live here
src/
  kre-runtime.js           ← Core widget runtime (avatar, chat, intent scoring, UI)
  services/
    groq.js                ← Groq enrichment service + HCP system prompt
    genie.js               ← Kaltura Genie search service
    pathfactory.js         ← PathFactory Chat Factory client
    avatar.js              ← Kaltura Avatar SDK wrapper
    calendly.js            ← Calendly booking integration
  components/
    admin-panel.js         ← Admin panel UI
    booking-panel.js       ← Booking/Calendly panel
  styles/
    widget.css             ← Widget styles
    admin.css              ← Admin panel styles
    kre-theme.js           ← Theme token utilities
public/images/             ← HCP logo and avatar icon SVGs
vite.config.js             ← Vite build config (entry: hcp-demo.html)
vercel.json                ← Vercel rewrite: / → /hcp-demo.html
.env                       ← Groq API key (gitignored)
CLAUDE.md                  ← Claude Code setup wizard
```

---

## Credentials Required

All credentials live in the `hcpSettings` object at the bottom of [hcp-demo.html](hcp-demo.html). Find every placeholder:

```bash
grep -n "TODO_" hcp-demo.html
```

| Placeholder | Description | Source |
|---|---|---|
| `TODO_GENIE_KS` | Kaltura Session for Genie API — **regenerate before every demo** | `curl` command below |
| `TODO_PLAYER_UICONF_ID` | Kaltura player widget ID | Kaltura Video Portal → Studio → new player widget |
| `TODO_AVATAR_CLIENT_ID` | Avatar Client ID | Kaltura Conversational Studio |
| `TODO_AVATAR_FLOW_ID` | Avatar Flow ID | Kaltura Conversational Studio |
| `TODO_PF_CLIENT_ID` | PathFactory Client ID | PathFactory → Settings → API |
| `TODO_PF_ORG_ID` | PathFactory Organization UUID | PathFactory → Settings |
| `TODO_PF_CONTENT_POOL_ID` | PathFactory Content Pool UUID | PathFactory → Content Pools |
| `TODO_PF_CONTEXT_UUID` | PathFactory Context UUID | PathFactory → Contexts |
| `TODO_PF_CF_BASE_URL` | PathFactory base URL | Your PathFactory subdomain, e.g. `https://yourco.pathfactory.com` |

**Already wired in (no action needed):**
- `geniePartnerId` / `playerPartnerId` → `6510092`
- `VITE_GROQ_API_KEY` → in `.env`

---

## Generating a Fresh Genie KS

**This is automatic.** `npm run dev` and `npm run build` both run `scripts/gen-ks.js` as a pre-hook — it fetches a fresh KS from the Kaltura session API and writes it to `.env.local`. No manual curl needed.

To regenerate manually:
```bash
npm run gen-ks
```

Requires `KALTURA_ADMIN_SECRET` to be present in `.env` (gitignored — get the file from Corey if missing).

---

## Using Claude Code to Wire Credentials (Recommended)

If you open this repo in Claude Code, the [CLAUDE.md](CLAUDE.md) file acts as an automated setup wizard:

1. Clone the repo and open it in Claude Code
2. Claude will automatically scan for `TODO_` placeholders
3. For each one, it will prompt you for the value and find-replace it across all files
4. Run `npm run dev` to verify everything loads

---

## Deploy to Vercel

1. Push repo to GitHub (public or private)
2. Import into [vercel.com](https://vercel.com) → New Project → select repo
3. Framework preset: **Vite**
4. Add environment variable: `VITE_GROQ_API_KEY` = your Groq key
5. Deploy — root URL serves `hcp-demo.html` via the rewrite rule in `vercel.json`

**Note:** The Genie KS is hardcoded in `hcp-demo.html` (static file, no server-side rotation). Regenerate it and redeploy before any live event.

---

## Admin Panel

Click the **Admin** button (top right) to open the admin panel. Four tabs:

| Tab | Contents |
|---|---|
| **Live** | Real-time intent score, lead data, Groq analysis, signal history |
| **Settings** | Override any widget setting without redeploying |
| **Debug** | Per-turn scoring log with full signal breakdown |
| **About** | Version, avatar config, SDK status |
