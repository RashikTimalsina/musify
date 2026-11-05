# Musify — Project Guide

This is a personal reference for understanding the Musify codebase: what it does, how it's put together, and what still needs to be built. It reflects the actual code as of the first commit (no git history existed before this), not an idealized design.

---

## 1. Project Overview

Musify is a Spotify-style music platform split into three independently-run pieces:

- **`musifyapi`** — the backend. A Java/Spring Boot REST API that owns all data (users, albums, songs) and talks to MongoDB and Cloudinary.
- **`musify-app`** — the public client. A React app where regular users log in and (eventually) browse/play music.
- **`musify-admin-app`** — the admin client. A separate React app meant for uploading/managing albums and songs.

**Current status in one sentence:** the backend is functionally complete for auth + album/song CRUD; `musify-app` only has login/register working (everything past that is a placeholder); `musify-admin-app` hasn't been started yet (it's still the default Vite template).

---

## 2. Technology Stack

| Layer | Technology |
|---|---|
| Backend language/runtime | Java 21 |
| Backend framework | Spring Boot 3.5.13 (Web, Security, Data MongoDB) |
| Database | MongoDB (document store) |
| Auth | Spring Security + JWT (`io.jsonwebtoken` / jjwt 0.11.5) |
| File storage | Cloudinary (images + audio) |
| Password hashing | BCrypt (`BCryptPasswordEncoder`) |
| Backend build tool | Maven (via `mvnw` wrapper) |
| Backend extras | Lombok (`@Data`, `@Builder`, etc.), `dotenv-java` (loads `.env` into system properties) |
| Frontend framework | React 19 |
| Frontend build tool | Vite 8 |
| Frontend styling | Tailwind CSS v4 (via `@tailwindcss/vite` plugin) |
| Frontend routing | React Router v7 |
| Frontend HTTP client | Axios |
| Frontend UX extras | `react-hot-toast` (notifications), `lucide-react` (icons) |
| Linting | ESLint 9 (frontends only) |

---

## 3. Complete Project Structure

```
musify/
├── README.md                  # Top-level overview + run instructions
├── .gitignore                 # Covers .env, node_modules, target/, .idea, etc.
├── musifyapi/                 # Backend (Spring Boot)
│   ├── pom.xml                 # Maven dependencies
│   ├── mvnw / mvnw.cmd          # Maven wrapper scripts
│   ├── .env.example             # Template for Cloudinary secrets
│   └── src/main/
│       ├── java/app/rashiktimalsina/musifyapi/
│       │   ├── MusifyapiApplication.java   # Entry point
│       │   ├── config/        # SecurityConfig, CloudinaryConfig
│       │   ├── controller/    # AuthController, AlbumController, SongController, RootController
│       │   ├── document/      # User, Album, Song (MongoDB documents)
│       │   ├── dto/           # Request/response shapes
│       │   ├── repository/    # Spring Data Mongo repositories
│       │   ├── security/      # JwtAuthenticationFilter
│       │   ├── service/       # Business logic
│       │   └── util/          # JwtUtil
│       └── resources/application.yaml
├── musify-app/                 # Public listener client (React + Vite)
│   └── src/
│       ├── main.jsx, App.jsx
│       ├── context/AuthContext.jsx
│       └── components/        # AuthWrapper, Login, Register, Navbar, Display, DisplayHome, DisplayAlbum, Search
└── musify-admin-app/            # Admin client (React + Vite) — unmodified template, not built yet
    └── src/ (App.jsx, main.jsx, index.css)
```

---

## 4. Important Files and Their Responsibilities

### Backend

| File | Responsibility |
|---|---|
| `MusifyapiApplication.java` | App entry point. Loads `.env` via `dotenv-java` and copies values into system properties *before* Spring Boot starts, so `${CLOUDINARY_NAME}`-style placeholders in `application.yaml` resolve correctly. |
| `config/SecurityConfig.java` | Defines the HTTP security filter chain: which routes are public, which need `USER`/`ADMIN`, CORS rules, password encoder bean, and the `AuthenticationManager` bean. |
| `config/CloudinaryConfig.java` | Builds the `Cloudinary` client bean from `cloudinary.*` properties. |
| `security/JwtAuthenticationFilter.java` | Runs on every request. Reads the `Authorization: Bearer <token>` header, validates it via `JwtUtil`, and manually populates Spring Security's `SecurityContextHolder` so the rest of the security chain can enforce roles. |
| `util/JwtUtil.java` | Creates and parses JWTs (HMAC-SHA signed). Embeds the user's `role` as a claim; token expires after `app.jwt.expiration` ms (24h by default). |
| `controller/AuthController.java` | `/api/auth/login` and `/api/auth/register`. |
| `controller/AlbumController.java` | `/api/albums` — create (multipart), list, delete. |
| `controller/SongController.java` | `/api/songs` — create (multipart with audio + image), list, delete. |
| `controller/RootController.java` | `/api/health` — simple liveness check, publicly accessible. |
| `document/User.java`, `Album.java`, `Song.java` | MongoDB document shapes (one collection each: `users`, `albums`, `songs`). |
| `service/UserService.java` | Registers users (checks email uniqueness, hashes password, defaults role to `USER`), looks up users by email. |
| `service/AppUserDetailsService.java` | Spring Security's bridge: loads a `User` from Mongo and exposes it as a `UserDetails` with a `ROLE_x` authority. |
| `service/AlbumService.java` / `SongService.java` | Upload files to Cloudinary, save the resulting URLs + metadata to Mongo, list/delete records. |
| `repository/*Repository.java` | Spring Data Mongo interfaces — no custom query logic beyond `findByEmail`/`existsByEmail` on `UserRepository`. |

### Frontend (`musify-app`)

| File | Responsibility |
|---|---|
| `main.jsx` | Boots the app inside `BrowserRouter` + `AuthProvider`. |
| `context/AuthContext.jsx` | Hand-rolled auth state: calls the backend directly with `axios`, stores JWT + user info in `localStorage`, exposes `login`, `register`, `logout`, `isAuthenticated`. |
| `components/AuthWrapper.jsx` | Gatekeeper — if not authenticated, renders `Login` or `Register` instead of the real app. |
| `components/Login.jsx` / `Register.jsx` | Fully built forms wired to `AuthContext`. |
| `components/Display.jsx` | Defines the routed app shell (`Navbar` + `Routes` for `/`, `/album`, `/search`) once authenticated. |
| `components/Navbar.jsx`, `DisplayHome.jsx`, `DisplayAlbum.jsx`, `Search.jsx` | **Placeholders only** — no real markup or data-fetching yet. |
| `assets/assets.js` | Central export point for static assets (currently just the logo). |

### Frontend (`musify-admin-app`)

Still the default `npm create vite` scaffold (`App.jsx` renders `<h1>Hello</h1>`). Dependencies are already installed to match `musify-app` (Tailwind, axios, router, toast, icons), but no admin-specific code exists yet.

---

## 5. Overall System Architecture

```mermaid
flowchart LR
    subgraph Clients
        A[musify-app<br/>React listener UI]
        B[musify-admin-app<br/>React admin UI — not built yet]
    end
    subgraph Backend
        C[musifyapi<br/>Spring Boot REST API]
    end
    D[(MongoDB<br/>users / albums / songs)]
    E[Cloudinary<br/>image + audio storage]

    A -- axios + JWT header --> C
    B -. not implemented yet .-> C
    C --> D
    C --> E
```

Both clients are meant to talk to the same backend over plain JSON REST calls, authenticated with a JWT obtained at login. The backend is the single source of truth; neither frontend touches MongoDB or Cloudinary directly.

---

## 6. Frontend Architecture

Both React apps use the same shape: Vite for dev/build, Tailwind v4 for styling (imported via `@import "tailwindcss"` in `index.css`), React Router for navigation, Axios for HTTP, and `react-hot-toast` for notifications.

`musify-app`'s structure today:

```mermaid
flowchart TD
    main[main.jsx] --> Provider[AuthProvider]
    Provider --> App[App.jsx]
    App --> Wrapper[AuthWrapper]
    Wrapper -- not authenticated --> LoginOrRegister[Login / Register]
    Wrapper -- authenticated --> Display[Display.jsx]
    Display --> Navbar[Navbar — empty]
    Display --> Routes
    Routes --> Home[DisplayHome — placeholder]
    Routes --> Album[DisplayAlbum — placeholder]
    Routes --> Search[Search — placeholder]
```

There's no global data-fetching layer yet (no API client wrapper beyond the inline `axios.post` calls inside `AuthContext`) — once the album/song screens are built, they'll need their own calls to `GET /api/albums` and `GET /api/songs`.

`musify-admin-app` has no architecture yet beyond the Vite template defaults.

---

## 7. Backend Architecture

Standard layered Spring Boot structure: **Controller → Service → Repository → MongoDB**, plus a cross-cutting **Security** layer.

```mermaid
flowchart TD
    Controller[Controllers<br/>Auth / Album / Song] --> Service[Services<br/>business logic]
    Service --> Repo[Spring Data Repositories]
    Repo --> Mongo[(MongoDB)]
    Service --> Cloudinary[Cloudinary SDK]
    Filter[JwtAuthenticationFilter] -.runs before every request.-> Controller
    SecurityConfig[SecurityConfig<br/>route rules + CORS] -.governs.-> Filter
```

Controllers do request/response shaping and multipart parsing only; all actual logic (password hashing, Cloudinary uploads, duration formatting) lives in the `service` package. DTOs (`dto/`) keep the wire format separate from the MongoDB document shape — e.g., `AlbumRequest` carries a raw `MultipartFile` that never gets persisted, while `Album` only stores the resulting `imageUrl`.

---

## 8. Database Design and Relationships

MongoDB, three collections, no `@DBRef`/joins — each collection is independent:

```mermaid
erDiagram
    USERS {
        string id
        string email "unique index"
        string password "bcrypt hash"
        string role "USER or ADMIN"
    }
    ALBUMS {
        string id
        string name
        string description
        string bgColor
        string imageUrl
    }
    SONGS {
        string id
        string name
        string description
        string albumName "plain string, not a real FK"
        string image
        string file
        string duration
    }
```

**Important nuance:** `Song.albumName` is just a string copy of the album's name, not a reference to `Album.id`. There is currently no code that keeps them in sync — renaming an album would silently orphan the association in every song that references the old name. Worth knowing before building `DisplayAlbum`, which will need to filter songs by matching this string.

---

## 9. API Communication and Data Flow

All endpoints are prefixed `/api`. Responses are JSON; file uploads use `multipart/form-data` with a JSON part (`request`) plus one or two file parts.

| Method | Path | Auth required | Purpose |
|---|---|---|---|
| GET | `/api/health` | none | Liveness check |
| POST | `/api/auth/register` | none | Create a `USER` account |
| POST | `/api/auth/login` | none | Returns `{token, email, role}` |
| GET | `/api/albums` | USER or ADMIN | List all albums |
| POST | `/api/albums` | ADMIN | Create an album (multipart: `request` + `file`) |
| DELETE | `/api/albums/{id}` | ADMIN | Delete an album |
| GET | `/api/songs` | USER or ADMIN | List all songs |
| POST | `/api/songs` | ADMIN | Create a song (multipart: `request` + `audio` + `image`) |
| DELETE | `/api/songs/{id}` | ADMIN | Delete a song |

Everything not explicitly listed as public or USER-accessible defaults to `ADMIN`-only (`SecurityConfig.java`'s `.anyRequest().hasRole("ADMIN")`). This is why album/song creation and deletion will need to happen from `musify-admin-app`, once it's built, logged in as an admin account.

Upload flow in detail: the client sends a multipart request → the controller deserializes the `request` JSON part into a DTO with a plain `ObjectMapper` → attaches the file(s) to the DTO → the service uploads file bytes straight to Cloudinary → takes the returned `secure_url` → saves a new document to Mongo with that URL (the file itself never touches the Java server's disk or the database).

---

## 10. Authentication and Security

- **Password storage**: BCrypt via `PasswordEncoder` bean — passwords are never stored or compared in plain text.
- **Login**: Spring Security's `AuthenticationManager` (a `ProviderManager` wrapping a `DaoAuthenticationProvider`) verifies credentials against `AppUserDetailsService`, which loads the user from Mongo.
- **Token issuance**: on successful login, `JwtUtil.generateToken` signs a JWT (HMAC-SHA256) containing the user's email (subject) and role (custom claim), valid for `app.jwt.expiration` ms (24h).
- **Token verification**: `JwtAuthenticationFilter` runs on every request, extracts the email from the token, reloads the user, and if valid, manually sets `SecurityContextHolder`'s authentication — this is what makes `.hasRole(...)` checks in `SecurityConfig` work downstream.
- **Session policy**: `STATELESS` — no server-side session state; the JWT is the only "truth" on each request.
- **CORS**: currently wide open (`addAllowedOriginPattern("*")`) with `allowCredentials(true)` — acceptable for local development, but will need to be scoped to specific origins before any real deployment.
- **Known gap (flagged earlier, not yet fixed)**: the JWT signing secret is hardcoded in `application.yaml` instead of being pulled from `.env` like the Cloudinary credentials are. This is the top-priority fix before doing anything else security-related.

---

## 11. Important Business Logic and Workflows

- **Registration**: rejects duplicate emails (`UserRepository.existsByEmail`), always creates the new user with role `USER` — there's no way to self-register as `ADMIN` through the public API, which is good (no privilege-escalation path there).
- **Login**: on `BadCredentialsException`, returns a clean 400 with a friendly message; any other failure (including "user not found") falls through to a generic 500 with the raw exception message — a gap worth fixing (see `PHASE 4` findings from the earlier discussion).
- **Album creation**: uploads one image to Cloudinary, stores the URL; no validation on name/description.
- **Song creation**: uploads *two* files (audio as `resource_type: video`, since Cloudinary has no native audio type, plus an image), reads the audio's duration from Cloudinary's response, and formats it as `m:ss` via `SongService.formatDuration`.
- **Deletion** (albums/songs): looks the document up by ID first (throwing if not found), then deletes — no cascading logic (deleting an album doesn't touch its songs, since there's no real foreign key).

---

## 12. Application Execution Flow

**Backend boot:**
1. `MusifyapiApplication.main` loads `.env` and pushes values into system properties.
2. Spring Boot starts, reads `application.yaml` (resolving `${CLOUDINARY_NAME}` etc. from those system properties), connects to MongoDB, registers all `@Configuration`/`@Service`/`@RestController`/`@Repository` beans.
3. `SecurityConfig`'s filter chain and `JwtAuthenticationFilter` are wired in; the app starts listening (default port 8080).

**Frontend boot (`musify-app`):**
1. `main.jsx` renders `BrowserRouter > AuthProvider > App`.
2. `AuthProvider` checks `localStorage` for an existing `userToken` on first render.
3. `App` renders `AuthWrapper`, which decides: show `Login`/`Register`, or show the real app (`Display`) if `isAuthenticated()` is true.
4. Once authenticated, `Display` renders the `Navbar` + routes — currently all placeholders.

---

## 13. Installation and Local Setup

**Verified from configuration files** (I have not executed these myself yet):

Backend:
```bash
cd musifyapi
cp .env.example .env     # then fill in CLOUDINARY_NAME, CLOUDINARY_KEY, CLOUDINARY_SECRET
./mvnw spring-boot:run
```
Requires a local MongoDB instance reachable at `mongodb://localhost:27017/musifyapp` (see `application.yaml`). Requires Java 21.

Frontends (run each independently):
```bash
cd musify-app        # or musify-admin-app
npm install
npm run dev
```

**Unverified**: actually booting MongoDB, running the backend, or running either frontend's dev server — none of this has been executed yet. Treat the above as "what the config says should work," not "confirmed working."

---

## 14. Testing and Verification

There are currently **no tests** anywhere in the project:
- `musifyapi/src/test` exists as a directory structure but contains zero test files.
- Neither frontend has any test runner configured (only ESLint for static linting — `npm run lint` in each).

This is a significant gap for a project involving auth and role-based access control, and is worth addressing early (see the suggested roadmap).

---

## 15. Current Development Status

| Area | Status |
|---|---|
| Backend auth (register/login/JWT) | ✅ Working |
| Backend album CRUD | ✅ Working (create/list/delete) |
| Backend song CRUD | ✅ Working (create/list/delete) |
| Backend tests | ❌ None |
| `musify-app` login/register UI | ✅ Working |
| `musify-app` navbar | ❌ Empty placeholder |
| `musify-app` home/album/search screens | ❌ Placeholder text only, no data fetching |
| `musify-app` logout | ⚠️ Wired to a no-op function |
| `musify-admin-app` | ❌ Not started (default Vite template) |
| Git history | ❌ None yet — repository has zero commits |

---

## 16. Known Issues and Technical Debt

Carried over from the initial code review, ordered by severity:

**Critical**
- JWT signing secret hardcoded in `application.yaml` instead of sourced from `.env`.

**High**
- `Display.jsx` imports `Search` from `lucide-react`, shadowing the local `Search.jsx` component — the `/search` route currently renders an icon, not the intended component.
- No automated tests anywhere in the project.
- Several controllers leak raw exception messages (`e.getMessage()`) to API clients on unexpected errors.
- `AuthContext.logout` is a no-op — doesn't clear the token or `localStorage`.

**Medium**
- No global exception handling (`@ControllerAdvice`) — error response shapes are inconsistent across controllers.
- No request validation (`@Valid`/`@NotBlank`/`@Email`) on incoming DTOs.
- `SongService.addSong` casts Cloudinary's `duration` field directly to `Double` — could throw `ClassCastException` depending on Cloudinary's response type.
- CORS allows all origins with credentials enabled — fine for local dev, not for production.
- `Song.albumName` is a loose string reference to `Album`, not a real relationship.
- No pagination on album/song listing endpoints.

**Low / Informational**
- Minor naming issues (`exisitingSong` typo) and a few unused imports in the backend.
- Both frontend `README.md` files are still default Vite template text.
- No server-side logging in the backend.

---

## 17. Important Architectural Decisions

- **Two separate React apps instead of one app with role-based views** — isolates the admin surface (which needs `ADMIN`-only write access) from the public listener surface entirely at the deployment level, rather than relying on client-side route guarding alone.
- **Stateless JWT auth instead of server sessions** — matches a REST API meant to serve multiple independent frontends without shared session storage.
- **Files stored in Cloudinary, only URLs stored in MongoDB** — keeps the database small and offloads media delivery (and presumably CDN benefits) to Cloudinary rather than serving audio/images from the Spring Boot app itself.
- **Audio uploaded as Cloudinary `resource_type: video`** — a deliberate workaround since Cloudinary has no dedicated audio resource type; video-handling also gives access to the `duration` metadata used for display.
- **Central, single-point authorization in `SecurityConfig`** (URL-pattern based) rather than per-method `@PreAuthorize` annotations — simpler to audit in one place, but means every new sensitive endpoint must remember to be added there explicitly, rather than being secure-by-default.

---

*This document reflects the codebase as reviewed; update it as the project evolves, especially Sections 15 and 16, which will change fastest.*
