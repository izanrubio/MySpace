# GitHub repositories

Signed-in GitHub users can sync existing repositories and create new ones from MySpace.

## Sync repositories

After GitHub login, the backend imports repositories in the background. You can also trigger a sync with `POST /api/auth/github/sync`.

## Create a repository

1. Sign in with GitHub so the stored token includes the `repo` scope.
2. Open **Repositories**.
3. Create a GitHub repository with a name, optional description, visibility, and optional README.
4. The API returns clone URLs (HTTPS and SSH) and stores the repository in MySpace.

**Endpoint:** `POST /api/repositories/github`  
**Auth:** JWT  
**GitHub permission:** `repo`

If repository creation fails because the token lacks `repo`, sign out and sign in with GitHub again to grant the updated scopes.

## Manual vs GitHub repos

- **Create on GitHub** creates the remote repository and saves it locally.
- **Add repository** stores a reference to an existing URL without creating anything on GitHub.
