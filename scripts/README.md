# Development scripts

These helpers are for local development only. Do not run them against production data.

Install backend dependencies first (`cd backend && npm install`), then run commands from the repository root.

| Script | Purpose |
| --- | --- |
| `node scripts/generate-token.js [email]` | Mint a JWT for a local user (defaults to `admin@myspace.com`) |
| `node scripts/fix-user-projects.js` | Reassign projects, repos, folders, and languages to the first user |
| `node scripts/test-folder-creation.js` | Log in and create a test folder through the API |
| `scripts/manual_fix.sql` | One-off SQL snapshot of the schema; prefer Prisma migrations |

`generate-token.js` prints a token to the terminal. Treat that output as a secret.

To wipe local data:

```bash
cd backend
npx prisma db seed
```
