# Publish Readiness Review

Review date: 2026-12-17

## Summary

**Status: Not ready for a production publish yet.** The frontend production build
passes, and the backend JavaScript source passes syntax checks. Before deploying,
resolve the public first-admin bootstrap risk and the remaining lint/test gaps,
then verify the production environment and deployment configuration.

## Findings

### High — First admin registration is publicly callable

`POST /api/admin/register` is registered before the admin-auth middleware. The
controller prevents registration only after an admin already exists; while no
admin exists, any visitor can attempt to create the first administrator. The
local backend environment includes an `ADMIN_SETUP_SECRET` setting, but the
backend source does not enforce it.

**Before publishing:** Require a one-time setup secret or perform first-admin
creation through a private, controlled deployment operation. Keep the setup
secret out of client-side configuration and disable setup after provisioning.

Files: `backend/routes/adminRoutes.js`, `backend/controllers/adminController.js`

### High — Automated quality checks are not green

- `npm run lint` fails with **4 errors and 9 warnings**. Errors include
  synchronous state updates inside effects in the admin approval pages and
  login page, and an unescaped apostrophe in the login page.
- `backend/package.json` defines `npm test` as a placeholder that exits with
  an error; there is no backend test suite to validate authentication,
  permissions, or patient-history behavior.

**Before publishing:** Resolve the lint errors and add/run backend tests for
login, role checks, admin access, and patient-history access.

Files: `frontend/src/app/components/admin/AdminDoctorApproval.tsx`,
`frontend/src/app/components/admin/AdminPatientApproval.tsx`,
`frontend/src/app/login/page.tsx`, `backend/package.json`

### Medium — JWTs are stored in browser session storage

The login pages store bearer tokens in `sessionStorage`. This is cleared when
the browser tab session ends, but JavaScript executing in the page can read it.
For an application handling health information, consider moving authentication
to secure, `HttpOnly`, `Secure`, `SameSite` cookies and review the application
for cross-site scripting risks.

Files: `frontend/src/app/login/page.tsx`,
`frontend/src/app/admin/login/page.tsx`

### Medium — Login endpoint has no rate limiting

No login throttling or lockout mechanism is configured in the inspected server
and authentication routes. Add a production-appropriate rate limit and monitor
repeated failed attempts to reduce password-guessing risk.

Files: `backend/routes/authRoutes.js`, `backend/server.js`

### Low — Authentication middleware emits debug logs

The auth middleware logs whether `JWT_SECRET` is configured, user IDs/roles,
and token-verification failure messages. It does not log the secret itself, but
these diagnostics are unnecessary in production and should be replaced with
controlled, sanitized logging.

File: `backend/middleware/authMiddleware.js`

## Changes made during this review

- Added a root `.gitignore` that excludes environment files, dependency
  directories, build output, and logs. Local `.env` files exist; keep real
  credentials private and do not force-add them to a repository. The workspace
  currently has no Git metadata, so tracked/staged files could not be inspected.
- Moved the patient-search route ahead of the `/:patientId` route so `/search`
  is matched correctly.
- Replaced the hard-coded localhost URL on admin registration with
  `NEXT_PUBLIC_API_URL`.

## Verification

- `frontend`: `npm run build` — **passed**.
- `frontend`: `npm run lint` — **failed**, 4 errors and 9 warnings (see above).
- `frontend`: focused lint for the release-fix files — **passed**.
- `backend`: `node --check` across 18 JavaScript source files — **passed**.
- Patient-search route-order check — **passed**.
- `backend`: `npm test` — **not available**; the configured script is a
  placeholder that exits with an error.
- Production hosting, database connectivity, TLS, backup/restore, and
  environment-variable values were not verified in this local review.

## Production checklist

- [ ] Protect first-admin provisioning with a one-time server-side secret or a
  private operational procedure.
- [ ] Fix all frontend lint errors and add meaningful backend tests.
- [ ] Configure production `MONGO_URI`, `JWT_SECRET`, `FRONTEND_URL`, and
  `NEXT_PUBLIC_API_URL`; use strong unique secrets and never expose backend
  secrets through `NEXT_PUBLIC_*`.
- [ ] Confirm CORS allows only the intended production frontend origin.
- [ ] Deploy behind HTTPS and configure database access, backups, and monitoring.
- [ ] Review applicable privacy, health-data, retention, and breach-response
  requirements for the jurisdictions where the service will operate.
- [ ] Confirm environment files and credentials are excluded from the published
  source and hosting logs.
database user credentials

nikhilcasio_db_user
f1O8kfU1XD3Ibs1i
mongodb+srv://nikhilcasio_db_user:Nikhil13@helthcare.nu9ekuo.mongodb.net/