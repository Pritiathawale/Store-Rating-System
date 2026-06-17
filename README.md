# Store Rating App — Full Stack Intern Challenge

A complete starter project for the assignment: Express.js + MySQL (Sequelize) backend,
React (Vite) frontend, JWT auth, three roles (Admin, Normal User, Store Owner).

This is wired end-to-end and builds cleanly — your job over the next 2 days is to get it
running locally, understand each file, test every flow, and polish the UI. Don't just
submit it as-is without running it yourself; the goal is that you can explain every part
in an interview.

---

## 0. Tech stack used (and why)

- **Backend:** Express.js — the simplest of the three allowed options, huge amount of
  documentation/tutorials if you get stuck, and matches "intermediate JS" comfortably.
- **Database:** MySQL — you already know this from your other projects, so no new tool
  to learn under time pressure.
- **ORM:** Sequelize — lets you define tables as JS classes (models) instead of writing
  raw SQL everywhere, and auto-creates tables for you (`sequelize.sync`).
- **Auth:** JWT (JSON Web Token) — on login, the server hands the browser a signed token
  containing `{ id, role }`. The browser sends it back on every request; the server
  verifies it and uses `role` to allow/deny access. This is what "single login system,
  different access based on role" means in practice.
- **Frontend:** React + Vite + React Router + Axios + Bootstrap (via CDN, no build setup
  needed). Bootstrap is just for speed — swap styling later if you have time.

You do **not** need Spring Boot here even though it's your strongest stack — the
assignment explicitly restricts the backend to Express/Loopback/NestJS.

---

## 1. Project structure

```
store-rating-app/
├── backend/
│   ├── config/db.js              MySQL connection (Sequelize)
│   ├── models/                   User, Store, Rating + associations
│   ├── middleware/auth.js        JWT verification + role guard
│   ├── controllers/              business logic per role
│   ├── routes/                   maps URLs -> controllers, with role guards
│   ├── utils/validators.js       the 4 validation rules from the spec
│   ├── seed.js                   creates the first Admin login
│   └── server.js                 entry point
└── frontend/
    └── src/
        ├── api/axios.js          pre-configured HTTP client (auto-attaches JWT)
        ├── context/AuthContext.jsx   stores logged-in user in memory
        ├── components/           Navbar, ProtectedRoute (role-based route guard)
        └── pages/
            ├── Login.jsx, Signup.jsx, UpdatePassword.jsx
            ├── user/StoreListing.jsx        normal user: browse + rate stores
            ├── admin/                       dashboard, user/store lists, add forms
            └── storeOwner/OwnerDashboard.jsx
```

---

## 2. Day 1 (today, June 16) — get the backend fully working

### Step 1 — Install MySQL & create the database
If you don't have MySQL running locally, install MySQL Community Server (or use XAMPP/
WAMP, which bundles it). Then open a MySQL client and run:

```sql
CREATE DATABASE store_rating_db;
```

### Step 2 — Configure environment variables
```
cd backend
cp .env.example .env
```
Edit `.env` and fill in your real `DB_USER`, `DB_PASSWORD`, and set `JWT_SECRET` to any
long random string.

### Step 3 — Install & run
```
npm install
npm run dev          # starts server on http://localhost:5000, auto-creates tables
```
If you see "Database synced" and "Server running", your schema is live. If you get a
connection error, double check `.env` credentials and that MySQL is actually running.

### Step 4 — Seed your first Admin account
```
npm run seed
```
This prints `admin@example.com / Admin@1234`. Use these to log in as Admin once the
frontend is up (Day 2) — without this you have no way to access admin-only screens.

### Step 5 — Test the API directly (before touching the frontend)
Use Postman, Thunder Client, or `curl` to hit each endpoint and confirm it works:

- `POST /api/auth/signup` — `{ name (20-60 chars!), email, password, address }`
- `POST /api/auth/login` — `{ email, password }` → returns a `token`
- `GET /api/admin/dashboard` — header `Authorization: Bearer <admin token>`
- `POST /api/admin/users` — create a `store_owner` user (you'll need their `id` for Step 6)
- `POST /api/admin/stores` — `{ name, email, address, ownerId }`
- `GET /api/user/stores` — as a normal user
- `POST /api/user/ratings` — `{ storeId, rating }`
- `GET /api/store-owner/dashboard` — as the store_owner you created

**Important gotcha:** the "Name" field validation requires 20-60 characters. Short
names like "John" will fail signup/add-user. Use longer test names like
"Priti Sanjay Deshmukh Test" while testing.

If every one of these works in Postman, your backend is done — move to Day 2 with
confidence. If something fails, fix it now; debugging the API directly is much faster
than debugging through the UI.

---

## 3. Day 2 (June 17) — frontend + full walkthrough + polish

### Step 1 — Install & run
```
cd frontend
npm install
npm run dev          # opens on http://localhost:5173
```
Make sure the backend (`npm run dev` in `backend/`) is still running in another terminal.

### Step 2 — Walk through every role end to end
1. **Signup as a normal user** at `/signup`, then log in.
2. **Log in as Admin** (seeded credentials). Go to Add User, create one `store_owner`
   account — copy their numeric ID from the Users list.
3. **Add a Store** as Admin, pasting that owner's ID into "Owner User ID".
4. **Log in as the normal user**, go to Browse Stores, search by name/address, submit a
   rating, then change it — confirm the average updates.
5. **Log in as the store owner**, check their dashboard shows the rater and average.
6. **Update password** from the navbar as any logged-in role.

If all six steps work, your core requirements are met.

### Step 3 — Polish (use remaining time here)
- Add loading states / better error messages.
- Improve styling beyond plain Bootstrap (your call — not assessed as strictly as
  functionality, but it helps the impression).
- Double-check every validation rule actually blocks bad input (try a name under 20
  chars, a password without a special character, etc.).
- Add a few more seeded stores/ratings so the dashboards aren't empty when you demo it.

---

## 4. Validation rules (already implemented in `utils/validators.js`)

| Field    | Rule                                                  |
|----------|--------------------------------------------------------|
| Name     | 20–60 characters                                       |
| Address  | Max 400 characters                                      |
| Password | 8–16 characters, ≥1 uppercase letter, ≥1 special char   |
| Email    | Standard email format                                   |

These are enforced both in the relevant controllers (server-side, the part that's
actually graded) — adding matching client-side checks in the React forms is a nice-to-have
but not strictly required since the backend already rejects bad input.

---

## 5. Known simplifications (mention these if asked in interview — shows awareness)

- `sequelize.sync({ alter: true })` is used instead of formal migrations, fine for an
  assignment, not how you'd do it in a real production system (you'd use Sequelize
  migrations or a tool like `db-migrate`).
- Store-owner assignment is done by manually typing a numeric `ownerId` — in a polished
  version you'd render a dropdown of existing store_owner users instead.
- No automated tests included — if you have spare time on Day 2, even 2-3 simple tests
  with Jest/Supertest on the auth routes would stand out.
- Passwords are hashed with bcrypt (never stored in plain text) — keep this; it's a
  baseline expectation, not optional.

---

## 6. Submission checklist (do this morning of June 18, before 10 AM)

1. Push `backend/` and `frontend/` to a single GitHub repo (don't commit `.env` or
   `node_modules` — there's already a sensible place to add a `.gitignore`).
2. Add a short README section (or keep this one) explaining how to run it locally.
3. Test the whole flow one more time on a clean clone if you have time — catches the
   classic "works on my machine" surprise.
4. Submit the repo link before the deadline. If the form allows a live demo link and
   you have time to deploy (e.g. Render for backend, Vercel/Netlify for frontend), that's
   a strong bonus — but a working local repo with clear instructions is what actually
   gets evaluated first.

Good luck — you have intermediate JS and some Express/React already, this is a very
buildable scope in two days if you follow the steps above in order rather than jumping
around.
