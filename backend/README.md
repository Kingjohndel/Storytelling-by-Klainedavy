# Backend

`inquiry.ts` validates requests and prepares FormSubmit submissions. `db/` and `drizzle/` contain the existing database schema and migration metadata.

The framework entry at `frontend/app/api/inquiry/route.ts` exports the backend handler. Browser delivery stays in the frontend; no separate server process is needed.
