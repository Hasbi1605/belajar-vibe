# belajar-vibe

Bun + Elysia HTTP API backed by MySQL via Drizzle ORM.

- Entry point: `src/index.ts` (Elysia server; `GET /` → "Hello Elysia", `GET /users` → rows from the `users` table).
- DB schema: `src/db/schema.ts`; connection in `src/db/index.ts` (opens a MySQL connection at import time using `DATABASE_URL`).

## Cursor Cloud specific instructions

Services: a single Bun/Elysia API server plus a local MySQL 8 server it depends on.

- MySQL is installed in the VM snapshot but is NOT started automatically. Start it each session before running anything DB-related: `sudo service mysql start`.
- App DB/user (created during setup, preserved in the snapshot): database `belajar_vibe`, user `appuser` / password `apppass`. Root uses `auth_socket`, so the app must use the `appuser` credentials, not root.
- `.env` is git-ignored and not committed. Create it if missing with:
  `DATABASE_URL="mysql://appuser:apppass@127.0.0.1:3306/belajar_vibe"` and `PORT=3000`. Bun auto-loads `.env`; drizzle-kit reads it too.
- The DB connection in `src/db/index.ts` runs at module import (top-level await), so the server exits/fails to boot if MySQL is down or `DATABASE_URL` is wrong. Always confirm MySQL is up first.
- Apply schema to the DB with `bunx drizzle-kit push` (there is no separate migrations folder). Run this once per fresh database; it is not part of the startup update script.
- Run the dev server (hot reload): `bun --watch run src/index.ts`. The README's `bun run index.ts` path is stale — the real entry is `src/index.ts`.
- Typecheck: `bunx tsc --noEmit`. There is no separate lint or automated test setup in this repo.
- There is no create-user endpoint; seed users directly, e.g. `mysql -u appuser -papppass -h 127.0.0.1 belajar_vibe -e "INSERT INTO users (name,email) VALUES ('X','x@example.com');"`.
