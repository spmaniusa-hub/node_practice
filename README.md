# Student Management & Authentication App (`node-practice`)

A full-stack Student Management web application built with Node.js, Express, SQLite (`better-sqlite3`), and vanilla HTML/CSS/JavaScript, featuring user registration, session-based login/logout, and full CRUD operations for student records.

---

## Project Requirements

- **User Authentication & Session Management**
  - Register a new account with name, email, and password (minimum 8 characters, hashed with `bcryptjs`).
  - Log in with email and password, creating a server-side session (`express-session` with `httpOnly`, `sameSite: "lax"` cookies).
  - View authenticated user profile via a protected `/api/profile` route (`requireLogin` middleware).
  - Log out via a **Logout** button on the dashboard, destroying the session and clearing `connect.sid`.
- **Student Management (CRUD)**
  - View all student records in a table.
  - Add new students (name, course, email).
  - Edit existing student records.
  - Delete student records with confirmation.
  - Refresh the student list on demand.

---

## Folder Structure

```text
node-practice/
├── .gitignore            # Excludes node_modules/, .DS_Store, and *.db
├── package.json          # Project metadata and dependencies
├── package-lock.json     # Locked dependency tree
├── db.js                 # SQLite connection, table creation (students, users), and seed data
├── server.js             # Express server, session config, auth APIs, and student CRUD APIs
├── app.js                # Node.js module practice script (uses math.js)
├── math.js               # Arithmetic helper module
├── callback.js           # Node.js callback practice script
├── README.md             # Project documentation
└── public/               # Static frontend served by Express
    ├── auth.html         # Registration & Login page
    ├── auth.js           # Frontend registration & login fetch handlers
    ├── index.html        # Student Management dashboard (with Logout button)
    ├── app.js            # Frontend student CRUD & logout handlers
    └── style.css         # Shared styling for auth and dashboard pages
```

---

## Technologies Used

- **Runtime & Backend:** Node.js, Express (`^5.3.0`)
- **Database:** SQLite via `better-sqlite3` (`^13.2.0`)
- **Authentication & Security:** `bcryptjs` (`^3.0.3`), `express-session` (`^1.19.0`), `cors` (`^2.8.6`)
- **Frontend:** HTML5, CSS3, Vanilla JavaScript (`fetch` API with `credentials: "include"`)

---

## Implementation Overview

1. **Database (`db.js`)**: Initializes `student_practice.db`, creates the `students` and `users` tables if they do not exist, and seeds initial sample student rows (`Alice`, `John`, `Bob`).
2. **Backend (`server.js`)**:
   - Configures `express.json()`, `cors`, `express-session`, and `express.static("public")`.
   - **Auth Endpoints:** `POST /api/register`, `POST /api/login` (with `req.session.regenerate`), `GET /api/profile` (guarded by `requireLogin`), and `POST /api/logout` (`req.session.destroy` + `res.clearCookie("connect.sid", ...)`).
   - **Student Endpoints:** `GET /api/students`, `GET /api/students/:id`, `POST /api/students`, `PUT /api/students/:id`, `DELETE /api/students/:id`.
3. **Frontend (`public/`)**:
   - `auth.html` & `auth.js` handle account registration and login, redirecting to `index.html` on successful login.
   - `index.html` & `app.js` load students on page open, handle form submissions, edit/delete actions, refresh, and **Logout** (`POST /api/logout` with error fallback `"Unable to log out"`).

---

## Setup & Local Run

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Start the server:**
   ```bash
   node server.js
   ```
   *(Optional auto-restart on edits: `node --watch server.js`)*
3. **Open in browser:**
   - Login / Register: `http://localhost:3000/auth.html`
   - Student Dashboard: `http://localhost:3000/index.html`

---

## Development Process

1. **Node Foundations:** Practiced CommonJS modules (`app.js`, `math.js`) and callbacks (`callback.js`).
2. **Database & API Layer:** Set up SQLite with `better-sqlite3` (`db.js`) and built RESTful `/api/students` CRUD routes in `server.js`.
3. **Frontend Integration:** Connected `public/index.html` and `public/app.js` to `/api/students` using `fetch()`.
4. **Authentication & Sessions:** Added `users` table, `bcryptjs` password hashing, `express-session` cookies, `auth.html` / `auth.js`, and the **Logout** flow with `res.clearCookie` and client-side error handling.
5. **Verification & Version Control:** Validated JavaScript syntax with `node --check`, configured `.gitignore` (`node_modules/`, `.DS_Store`, `*.db`), and synced to GitHub.
