# Data model

The source of truth is [`backend/prisma/schema.prisma`](../backend/prisma/schema.prisma).

## Relationships

```
User (1) ──┬── (N) Repository
           ├── (N) Folder ──── (N) Folder (hierarchy)
           │                      └── (N) AIResource
           ├── (N) Language
           ├── (N) Notification
           └── (N) Project ──┬── (M) Repository (ProjectRepository)
                             ├── (M) AIResource (ProjectAIResource)
                             ├── (M) Language (ProjectLanguage)
                             ├── (N) ProjectLink
                             └── (M) User (ProjectShare)
```

## Main models

| Model | Role |
| --- | --- |
| `User` | Account with optional password and GitHub OAuth fields |
| `Repository` | Git repository metadata, tags, status, optional deploy URL |
| `Folder` | Nested folders for AI resources |
| `AIResource` | AI tool or service (`web`, `local`, `api`) |
| `Project` | Group of repos, AI resources, languages, links, and Markdown notes |
| `Language` | Programming language reference owned by a user |
| `ProjectShare` | Share a project with another user (`viewer` or `editor`) |
| `Notification` | In-app notifications, including project invitations |

Join tables: `ProjectRepository`, `ProjectAIResource`, `ProjectLanguage`, `ProjectLink`.

Foreign keys cascade on user or project deletion unless noted in the schema (`AIResource.folderId` uses `SetNull`).
