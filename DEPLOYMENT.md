# Deploying to Vercel + Resend

This deploys the **frontend** and **backend** as two separate Vercel
projects (from the same repo, different root directories), with
**Resend** wired in for contact-form email notifications. MongoDB Atlas is
still required for data storage — Resend only handles outgoing email, it
isn't a database.

```
                     ┌─────────────────────┐
  Browser  ───────▶  │ Vercel: client/      │  (static React build)
                     └──────────┬───────────┘
                                │ fetch('/api/...')
                                ▼
                     ┌─────────────────────┐
                     │ Vercel: server/      │  (serverless functions)
                     └──────────┬───────────┘
                       │                │
                       ▼                ▼
              ┌────────────────┐  ┌───────────┐
              │ MongoDB Atlas  │  │  Resend   │
              └────────────────┘  └───────────┘
```

## 0. Prerequisites

- A GitHub repo containing this project (push `client/` and `server/` as-is).
- A free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster.
- A free [Resend](https://resend.com) account.
- A [Vercel](https://vercel.com) account, linked to your GitHub.

## 1. MongoDB Atlas

1. Create a free (M0) cluster.
2. Database Access → add a user with a strong password.
3. Network Access → allow access from anywhere (`0.0.0.0/0`) — required
   since Vercel serverless functions don't have fixed IPs.
4. Get your connection string (Connect → Drivers): it looks like
   `mongodb+srv://<user>:<password>@<cluster>.mongodb.net/portfolio`.
   Keep this handy — it's your `MONGO_URI`.

## 2. Resend

1. Sign up at resend.com and grab an API key (Dashboard → API Keys).
   That's `RESEND_API_KEY`.
2. **Fastest path (no domain needed):** leave `RESEND_FROM_EMAIL` as
   `onboarding@resend.dev` — Resend's shared sandbox sender. Emails will
   land in your inbox fine; the only limitation is you can't customize the
   "from" address.
3. **Production path (optional, do this later):** Domains → Add Domain,
   add the DNS records Resend gives you, wait for verification, then set
   `RESEND_FROM_EMAIL` to something like
   `Portfolio <contact@yourdomain.com>`.
4. Set `CONTACT_EMAIL_TO` to whichever inbox should receive contact-form
   notifications (e.g. Abhinav's own email).

Resend is optional in the sense that the app works fine without it —
messages still save to MongoDB and show up in the admin dashboard. It just
means you won't get an email ping when someone submits the form.

## 3. Deploy the backend to Vercel

1. Vercel dashboard → **Add New → Project** → import your repo.
2. **Root Directory**: set to `server`.
3. Framework Preset: **Other** (it's not Next.js/etc — Vercel will detect
   `server/vercel.json` and `server/api/index.js` and route accordingly).
4. Environment Variables — add all of these:

   | Key | Value |
   |---|---|
   | `MONGO_URI` | your Atlas connection string |
   | `JWT_SECRET` | a long random string (`node -e "console.log(require('crypto').randomBytes(48).toString('hex'))"`) |
   | `JWT_EXPIRES_IN` | `7d` |
   | `CLIENT_URL` | your frontend's Vercel URL, e.g. `https://abhinav-portfolio.vercel.app` (you can fill this in after step 4, then redeploy) |
   | `RESEND_API_KEY` | from Resend |
   | `RESEND_FROM_EMAIL` | `onboarding@resend.dev` (or your verified domain sender) |
   | `CONTACT_EMAIL_TO` | where you want to receive contact-form emails |

5. Deploy. You'll get a URL like `https://abhinav-portfolio-api.vercel.app`.
6. Sanity check: visit `https://<your-backend>.vercel.app/api/health` —
   you should see `{"success":true,"data":{"status":"ok", ...}}`.

### Seed the database (one-time)

The seed script needs to run somewhere with your `.env` values and network
access to Atlas — Vercel doesn't give you a shell, so run it from your own
machine, pointed at the same database:

```bash
cd server
cp .env.example .env
# paste in the real MONGO_URI, ADMIN_EMAIL, ADMIN_PASSWORD (pick your own admin login)
npm install
npm run seed
```

This populates Projects/Skills/Education/Certifications/Settings and
creates your admin user in the same Atlas cluster your deployed backend
reads from.

## 4. Deploy the frontend to Vercel

1. **Add New → Project** → same repo, different project.
2. **Root Directory**: `client`.
3. Framework Preset: **Vite** (auto-detected).
4. Environment Variables:

   | Key | Value |
   |---|---|
   | `VITE_API_URL` | `https://<your-backend>.vercel.app/api` |

5. Deploy.
6. Go back to the **backend** project's environment variables and set
   `CLIENT_URL` to this frontend's actual URL, then redeploy the backend
   (Vercel → Deployments → ⋯ → Redeploy) so CORS allows it.

## 5. Verify end-to-end

- Visit the frontend URL — Projects/Skills/Education/Certifications should
  load from the live API (open DevTools → Network to confirm calls to
  `/api/...` succeed rather than silently falling back to bundled data).
- Submit the Contact form → check the inbox set in `CONTACT_EMAIL_TO` for
  the Resend notification, and check `/admin/messages` in the admin
  dashboard for the saved message.
- Log into `/admin/login` with the `ADMIN_EMAIL` / `ADMIN_PASSWORD` you
  seeded, and confirm you can edit a project and see it reflected on the
  public site.

## Custom domain (optional)

Add your domain under either Vercel project's Settings → Domains. If you
put the frontend on your root domain and want the backend reachable too,
a common pattern is `yourdomain.com` (frontend) and
`api.yourdomain.com` (backend) — just update `VITE_API_URL` and
`CLIENT_URL` to match once both are attached.

## Troubleshooting

- **CORS errors in the browser console**: `CLIENT_URL` on the backend
  doesn't match the frontend's actual origin exactly (check for trailing
  slashes, http vs https). Redeploy the backend after fixing it.
- **Contact form saves but no email arrives**: check the backend's Vercel
  function logs (Vercel dashboard → your backend project → Logs) for a
  `Resend notification failed:` line — it'll show the actual Resend error
  without breaking the form.
- **`/admin` login fails with "Invalid credentials"**: confirm the seed
  script ran against the *same* `MONGO_URI` the deployed backend uses —
  it's easy to accidentally seed a different cluster/database name.
- **Public site shows fallback (resume-only) data instead of live data**:
  `VITE_API_URL` is missing/wrong, or the backend URL doesn't respond.
  Check the Network tab for the actual failed request.
