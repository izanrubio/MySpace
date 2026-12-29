# GitHub OAuth setup

## 1. Create a GitHub OAuth App

1. Open [GitHub Developer Settings](https://github.com/settings/developers).
2. Go to **OAuth Apps** → **New OAuth App**.
3. Fill in:
   - **Application name**: MySpace (or any name)
   - **Homepage URL**: `http://localhost:5173`
   - **Authorization callback URL**: `http://localhost:3000/api/auth/github/callback`
4. Register the application, copy the **Client ID**, and generate a **Client Secret**.

The app requests the `user:email` and `repo` scopes so users can sign in and create or sync repositories.

## 2. Configure environment variables

Copy `backend/.env.example` to `backend/.env` and set:

```env
GITHUB_CLIENT_ID=your-github-client-id
GITHUB_CLIENT_SECRET=your-github-client-secret
GITHUB_CALLBACK_URL=http://localhost:3000/api/auth/github/callback
FRONTEND_URL=http://localhost:5173
SESSION_SECRET=change-me-generate-with-openssl-rand-hex-32
JWT_SECRET=change-me-generate-with-openssl-rand-hex-32
```

Generate secrets with:

```bash
openssl rand -hex 32
```

Copy `frontend/.env.example` to `frontend/.env` if you need to override the API URL:

```env
VITE_API_URL=http://localhost:3000
```

## 3. Restart and test

```bash
# Terminal 1
cd backend && npm run dev

# Terminal 2
cd frontend && npm run dev
```

Open `http://localhost:5173/login`, choose **Sign in with GitHub**, and authorize the app.

## Production

Update the OAuth App homepage and callback URLs, then set `GITHUB_CALLBACK_URL`, `FRONTEND_URL`, and `NODE_ENV=production`. Use HTTPS in production.

## Security

- Never commit real client secrets or session secrets.
- Use different secrets for development and production.
- Rotate any secret that has appeared in git history.
