# Abhinav Pandey — Portfolio (Full Stack)

A dark-first, Material UI portfolio for Abhinav Pandey, with a real Express +
MongoDB backend and a JWT-authenticated admin dashboard. Every piece of
content (education, skills, projects, certifications, languages, interests)
is sourced directly from his resume — nothing fabricated.

## Architecture

```
portfolio/
├── client/     React + Vite + MUI frontend (public site + admin dashboard)
└── server/     Express + MongoDB backend (REST API + JWT auth)
```

The public site fetches live content from the API (`/api/projects`,
`/api/skills`, etc.) and gracefully falls back to bundled resume data if the
backend isn't reachable — so the frontend can be deployed and demoed on its
own before the backend exists, and never breaks if the backend goes down.

## What's included

**Public site:** Navbar (responsive Drawer), Hero, About, Highlights,
Skills, Projects + Project Details pages, Education timeline,
Certifications, Languages & Interests, validated Contact form, Footer,
custom 404. Dark/light theme toggle.

**Backend API** (`server/`): Models for Project, Skill, Education,
Certification, Message, Settings, and User (admin). Full CRUD REST routes,
JWT + bcrypt authentication, Helmet, CORS, rate limiting (stricter on the
public contact endpoint), MongoDB sanitization, centralized error handling,
and a seed script that loads the resume content plus creates the first
admin account.

**Admin dashboard** (`/admin`): JWT-protected. Dashboard overview with
content counts, full CRUD screens (MUI DataGrid + dialogs) for Projects,
Skills, Education, and Certifications, a Messages inbox (read/unread,
reply-by-email, delete), and a Settings editor for profile info, social
links, resume URL, languages, and interests.

## Running locally

### 1. Backend

```bash
cd server
cp .env.example .env
# fill in MONGO_URI (MongoDB Atlas or local), JWT_SECRET, ADMIN_EMAIL, ADMIN_PASSWORD
npm install
npm run seed     # populates content + creates your admin account (one time)
npm run dev
```

Backend runs on http://localhost:5000.

### 2. Frontend

```bash
cd client
npm install
npm run dev
```

Frontend runs on http://localhost:5173 and proxies `/api` calls to
`http://localhost:5000` automatically (see `vite.config.js`).

Visit the public site at `/`, and the admin dashboard at `/admin/login`
using the `ADMIN_EMAIL` / `ADMIN_PASSWORD` you set in `server/.env`.

## Build for production

```bash
cd client && npm run build   # outputs to client/dist/
```

## Deployment

- **Frontend → Vercel**: point at `client/`, build command `npm run build`,
  output directory `dist`. `client/vercel.json` already handles SPA routing
  (all paths rewrite to `index.html`, so `/admin`, `/projects/:slug` etc.
  work on refresh).
- **Backend → Render**: point at `server/`, start command `npm start`. Set
  the same environment variables as `.env` in Render's dashboard.
- **Database → MongoDB Atlas**: create a free cluster, get the connection
  string, put it in `MONGO_URI` on the backend host.
- On the frontend, set `VITE_API_URL` (see `client/.env.example`) to your
  deployed backend's URL, e.g. `https://your-backend.onrender.com/api`.
- On the backend, set `CLIENT_URL` to your deployed frontend's origin so
  CORS allows it.
- Add the real resume PDF at `client/public/resume/Abhinav_Pandey_Resume.pdf`
  (a placeholder note currently sits there).

## Editing content

Two ways:

1. **Admin dashboard** (recommended once deployed) — log in at `/admin`
   and edit Projects, Skills, Education, Certifications, and Settings
   through the UI. Changes are live immediately.
2. **Directly in MongoDB**, or by editing `server/seed.js` and re-running
   `npm run seed` (note: this wipes and re-inserts content collections,
   but won't touch an existing admin user).

`client/src/data/portfolioData.js` is the offline fallback data — it's what
the public site shows if it can't reach the backend, and doesn't need to be
kept in sync with the database.

## API reference

All responses follow `{ success: true, data }` or `{ success: false, message }`.

| Method | Route | Auth | Purpose |
|---|---|---|---|
| POST | `/api/auth/login` | — | Admin login, returns JWT |
| GET | `/api/auth/me` | ✅ | Current admin user |
| GET | `/api/projects` | — | List projects |
| GET | `/api/projects/slug/:slug` | — | Get project by slug |
| POST/PUT/DELETE | `/api/projects[/:id]` | ✅ | Manage projects |
| GET | `/api/skills` | — | List skills |
| POST/PUT/DELETE | `/api/skills[/:id]` | ✅ | Manage skills |
| GET | `/api/education` | — | List education entries |
| POST/PUT/DELETE | `/api/education[/:id]` | ✅ | Manage education |
| GET | `/api/certifications` | — | List certifications |
| POST/PUT/DELETE | `/api/certifications[/:id]` | ✅ | Manage certifications |
| POST | `/api/messages` | — | Submit contact form (rate-limited) |
| GET | `/api/messages` | ✅ | List messages |
| PATCH | `/api/messages/:id/read` | ✅ | Mark read/unread |
| DELETE | `/api/messages/:id` | ✅ | Delete message |
| GET | `/api/settings` | — | Get site settings |
| PUT | `/api/settings` | ✅ | Update site settings |
| GET | `/api/health` | — | Health check |

## Security notes

- Passwords are bcrypt-hashed (never stored in plaintext).
- JWT secret and MongoDB URI live only in `.env` (gitignored) — never commit
  real values.
- The contact endpoint has its own rate limit (10 requests / 15 min / IP) on
  top of the global API limit, to deter spam.
- Admin routes require a valid, unexpired JWT; invalid/expired tokens return
  401 and the frontend clears the stored token and redirects to login.

## What's deliberately not included

Per the "no fake content" requirement, there are no fabricated internships,
GitHub stats, testimonials, or performance metrics anywhere in the app —
every field traces back to the uploaded resume or is left empty/configurable
via the admin Settings screen (e.g. GitHub URL, which the resume didn't
provide).

## Verified before delivery

- `cd server && node app.js` boots cleanly and responds correctly to
  `/api/health` (200) and unknown routes (404 JSON).
- `cd client && npm run build` completes with no errors or warnings.
- `npm run preview` serves the production build and both `/` and
  `/admin/login` return 200 (SPA routing confirmed working).

Not yet tested against a live MongoDB Atlas cluster or a real deployment —
that requires credentials only you have. The seed script and API were
verified for correctness against Mongoose's connection-buffering behavior
(requests fail gracefully with a 500 rather than crashing when no DB is
connected).
