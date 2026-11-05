# Musify

Musify is a full stack music platform composed of a Java REST API and two React clients.

## Structure

| Module | Role | Stack |
|---|---|---|
| `musifyapi` | Backend REST API | Java 21, Spring Boot, Maven, Cloudinary |
| `musify-app` | Public user client | React, Vite |
| `musify-admin-app` | Administration client | React, Vite |

## Running locally

Backend:

1. Copy `musifyapi/.env.example` to `musifyapi/.env` and fill in the Cloudinary values.
2. From `musifyapi`, run `./mvnw spring-boot:run`.

Frontends (run separately in each of `musify-app` and `musify-admin-app`):

1. `npm install`
2. `npm run dev`

## Notes

Secrets are never committed. The `.env` file is ignored at the repository root.
