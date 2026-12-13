# Linux Mastery Remote v1.0 — Cross-Network Mobile Presentation Controller

Control your **Linux Mastery** React/Vite presentation from an Android or iOS phone over any network (e.g., laptop on College Wi-Fi, phone on Jio 5G) using **Supabase Realtime** and **Supabase Edge Functions**.

---

## 1. Architecture Overview

- **Mode A — Presenter Display (`/`)**:
  - Runs inside the existing [PresentationDeck.tsx](src/components/PresentationDeck.tsx) without altering any slide content, transitions, or keyboard shortcuts.
  - Press **`R`** (or click the Smartphone icon in the bottom HUD) to open the Remote Control modal.
  - Creates a cryptographically random session (`LM-XXXXXX`) and 6-digit PIN via the `remote-session` Edge Function, and displays a scannable QR code (`/remote?session=LM-XXXXXX`).
  - Subscribes to Supabase Realtime channel `linux-mastery:session:<SESSION_CODE>` (Broadcast + Presence) and dispatches validated commands directly to `nextSlide()`, `prevSlide()`, `goToSlide(index)`, `toggleBlackScreen()`, and `toggleFullscreen()`.
- **Mode B — Mobile Remote Controller (`/remote`)**:
  - Mobile-first portrait UI ([MobileRemote.tsx](src/components/MobileRemote.tsx)) with dark/cyan/purple Linux Mastery styling.
  - Reads `?session=LM-XXXXXX` from the QR URL, pairs using the 6-digit PIN, receives a short-lived `controllerToken`, and stays synchronized with live slide state.
  - Includes **NEXT SLIDE**, **PREVIOUS**, **Black Screen**, **Fullscreen**, **Go To Slide** drawer, and **Disconnect**.

---

## 2. Supabase Setup

### Database & RLS
Migration file: [supabase/migrations/0001_create_presentation_remote_tables.sql](supabase/migrations/0001_create_presentation_remote_tables.sql)
- `public.presentation_sessions`: stores `session_code`, salted SHA-256 `pin_hash`, `presenter_token_hash`, `max_controllers`, `status`, and `expires_at`.
- `public.presentation_controllers`: stores paired controllers with `token_hash`, `device_label`, `status` (`active`/`revoked`), `expires_at`, and `last_seen_at`.
- **Row Level Security (RLS)** is enabled on both tables and all `anon`/`authenticated` privileges are revoked. Clients cannot query or modify session tables directly.

### Edge Function (`remote-session`)
Source: [supabase/functions/remote-session/index.ts](supabase/functions/remote-session/index.ts)

Deploy to your Supabase project (`xpzyilkgymflmgdbdcnb`):

```bash
npx supabase login
npx supabase functions deploy remote-session --project-ref xpzyilkgymflmgdbdcnb --no-verify-jwt
```

*(Alternatively, create a function named `remote-session` in the Supabase Dashboard → Edge Functions, paste the contents of `supabase/functions/remote-session/index.ts`, and disable JWT verification since authentication is handled via cryptographic session/controller tokens and PINs.)*

---

## 3. Environment Variables

Copy [.env.example](.env.example) to `.env.local` for local development:

```env
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_your_publishable_key
```

> **Security:** Never place `SUPABASE_SERVICE_ROLE_KEY` in `.env.local` or any `VITE_*` variable. The service role key is only used server-side inside the Supabase Edge Function.

---

## 4. Local Development

```bash
npm install
npm run dev
```

- Presentation Display: `http://localhost:5173/`
- Mobile Remote: `http://localhost:5173/remote`

---

## 5. Session Pairing & Security Model

1. **Cryptographic IDs & PINs**: Session IDs (`LM-XXXXXX`), 6-digit PINs, `presenterToken`, and `controllerToken` are generated server-side using `crypto.getRandomValues`.
2. **Hashed Storage**: Only salted SHA-256 hashes of PINs and SHA-256 hashes of tokens are stored in Postgres.
3. **QR Code Hygiene**: QR codes only contain `https://<domain>/remote?session=LM-XXXXXX`—no PINs or tokens are ever placed in URLs.
4. **Command Validation**: Every Realtime command carries `controllerId`, `controllerToken`, `nonce`, and `sentAt`. The presenter verifies the controller via `validate_controller`, rejects duplicate `nonce`s, and rejects stale commands (`> 60s`).
5. **Revocation & Limits**: Presenters can configure controller limits (`1–10`), revoke individual controllers immediately, or end the entire session. Sessions auto-expire after 3 hours (controller tokens after 2 hours).

---

## 6. Vercel Deployment

1. Push your changes to GitHub (`main` branch).
2. In **Vercel Dashboard → Project Settings → Environment Variables**, add:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_PUBLISHABLE_KEY`
3. [vercel.json](vercel.json) is already configured to rewrite `/remote` (and all SPA routes) to `/index.html`.
4. Trigger a redeploy in Vercel so the new environment variables are baked into the Vite production build.

---

## 7. Testing Checklist

- [ ] **Same Wi-Fi**: Laptop and Android phone on the same Wi-Fi network.
- [ ] **Cross-Network**: Laptop on College/Home Wi-Fi, Android phone on 5G mobile data.
- [ ] **Invalid PIN**: Entering a wrong 6-digit PIN returns `Invalid session PIN`.
- [ ] **Expired / Ended Session**: Ending the session on the laptop immediately disconnects the phone.
- [ ] **Controller Limit & Revocation**: Exceeding `max_controllers` returns `409`; clicking **Revoke** disconnects that phone.
- [ ] **Reconnection**: Locking the phone screen or toggling airplane mode briefly auto-reconnects and re-syncs the current slide.
- [ ] **Navigation & Controls**: `NEXT SLIDE`, `PREVIOUS`, `Go To Slide`, `Black Screen` (`B`), and `Fullscreen` (`F`).

---

## 8. Troubleshooting

- **QR `/remote` URL shows 404 on Vercel**: Verify [vercel.json](vercel.json) is committed and deployed.
- **Pairing fails with 404 from Edge Function**: Ensure `remote-session` is deployed to your Supabase project with `--no-verify-jwt`.
- **Fullscreen button on phone does not trigger fullscreen on laptop**: Modern browsers require a user gesture on the laptop tab to enter `requestFullscreen()`. Press `F` once on the laptop before starting.
