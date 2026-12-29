# Deployment

The repository includes Vercel config for the frontend and a combined frontend + API setup.

## Frontend on Vercel

1. Import the GitHub repository in [Vercel](https://vercel.com).
2. Set:
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
3. Add environment variable `VITE_API_URL` with the backend URL.

`frontend/vercel.json` rewrites SPA routes to `index.html`.

Verify the production build locally:

```bash
cd frontend
npm run build
```

## Combined deploy

The root `vercel.json` routes `/api/*` and `/health` to the Express app and serves the frontend for other paths.

Set backend environment variables from `backend/.env.example` in the hosting dashboard. Use production URLs for `GITHUB_CALLBACK_URL` and `FRONTEND_URL`, and set `NODE_ENV=production`.

## After deploy

- Allow the frontend origin in backend CORS (`FRONTEND_URL`).
- Confirm GitHub OAuth callback URLs match the deployed API.
- Rotate secrets if they were ever committed.
