# Project sharing and notifications

Users can invite other registered accounts to a project and receive in-app notifications.

## Share a project

1. Open a project.
2. Share it with another user's email.
3. Choose a role: `viewer` or `editor`.
4. The invitee receives a notification.

The owner can list collaborators (`GET /api/projects/:id/shares`), change a role, or revoke access.

## Notifications

The header bell polls unread notifications. Invitees can accept or reject a project invitation. Accepting creates a `ProjectShare` row.

| Method | Endpoint | Description |
| --- | --- | --- |
| `POST` | `/api/projects/:id/share` | Invite a user by email |
| `GET` | `/api/projects/:id/shares` | List users with access |
| `PUT` | `/api/projects/:id/shares/:userId` | Update a collaborator role |
| `DELETE` | `/api/projects/:id/shares/:userId` | Revoke access |
| `GET` | `/api/notifications` | List notifications |
| `GET` | `/api/notifications/unread-count` | Unread count |
| `PUT` | `/api/notifications/:id/read` | Mark one as read |
| `PUT` | `/api/notifications/mark-all-read` | Mark all as read |
| `DELETE` | `/api/notifications/:id` | Delete a notification |
| `POST` | `/api/notifications/:id/accept` | Accept an invitation |
| `POST` | `/api/notifications/:id/reject` | Reject an invitation |

All of these routes require a JWT. Sharing checks project ownership and rejects duplicate invites.
