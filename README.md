# LinkMind AI

**Personal Learning, Internship & Career Opportunity Intelligence Platform**

LinkMind AI is a full-stack personal intelligence platform that transforms scattered links, GitHub repositories, job postings, course catalogs, and documents into a structured, searchable career workspace. Built with **FastAPI**, **SQLAlchemy**, **React**, **TypeScript**, and **Tailwind CSS**, it combines multi-source opportunity extraction, `roadmap.sh`-style interactive career trees, skill-gap matching, and dedicated trackers—backed by TOTP two-factor authentication and SSRF-hardened ingestion.

---

## Key Features

### 1. Intelligent Link & Document Ingestion
- **One-Source-to-Many Extraction**: Paste a URL or upload a document (`.pdf`, `.docx`, `.txt`, `.md`) to automatically extract multiple distinct courses, internships, jobs, or hackathons from a single post or catalog.
- **Curated Course Catalogs & GitHub Resolution**: Automatically fetches raw markdown from GitHub repositories, resolves relative links with `main`/`master` and `blob`/`tree` detection, and organizes multi-section catalogs into folder collections.
- **SPA Job Board Support**: Native API extraction for **HackerRank**, **Greenhouse**, and **Lever** job postings.
- **Dual-Link Provenance**: Separates direct apply/competition URLs from reference/source post links with one-click copy and cascade deletion.
- **Zero-Hallucination Guardrails**: Operates with optional Gemini/OpenAI adapters or a built-in heuristic parser—missing fields are never fabricated.

### 2. `roadmap.sh`-Style Interactive Roadmaps
- **Visual Tree Architecture**: Structured milestones, subtopics, importance levels, interactive completion checkboxes, and linked library courses.
- **Multi-Track Hybrid Synthesis**: Combine tracks such as **AI Engineer**, **Core Backend SDE**, **Cloud DevOps**, and **Data Structures & Algorithms (DSA)** into a unified roadmap.
- **Parallel Execution ("Do Together")**: Daily focus workspace for executing complementary tracks side by side.
- **Curated Playlists & Custom Materials**: Built-in YouTube playlists and subtopic references, plus the ability to attach and manage your own custom learning links and notes per topic.

### 3. Dedicated Trackers & Smart Collections
- **Separate Course & Career Trackers**: Track course progress independently from internship/job applications, with automatic sync for saved internships.
- **Dedicated Views**: Filterable workspaces for **Courses**, **Course Tracker**, **Internships**, **Jobs**, **Hackathons**, **Collections**, and **Inbox**.
- **Human-in-the-Loop Active Learning**: Submit corrections and feedback on extracted listings to refine classification via the built-in few-shot learning engine.

### 4. Resume Parsing & Skill Intelligence
- **Resume Upload & Sync**: Upload `.pdf`, `.docx`, or `.txt` resumes to extract technical skills, frameworks, and tools into your skill profile.
- **Skill Gap & Match Scoring**: Automatically recalculates opportunity match scores and recommendations against your current skills and target roles.

### 5. Security-First Design
- **JWT Authentication + Google Authenticator (TOTP 2FA)**: Password hashing with `bcrypt`, strict JWT `scope` enforcement (`access` vs `2fa_pending`), and QR-code TOTP setup/verification.
- **SSRF Protection**: Blocks private/loopback/link-local/cloud-metadata IP ranges (`169.254.169.254`, `127.0.0.1`, RFC 1918, IPv6 ULA) and validates every HTTP redirect hop before sending requests.
- **Hardened API & Uploads**: Configurable CORS allowlist, security response headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`), upload filename sanitization, and size/extension enforcement.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Backend** | Python 3.12, FastAPI, SQLAlchemy 2.0, Alembic, Pydantic Settings |
| **Frontend** | React 18, TypeScript, Vite, Tailwind CSS, TanStack React Query, React Router v6, Lucide React |
| **Database** | SQLite (default local development) / PostgreSQL 16 (production / Docker) |
| **Auth & Security** | PyJWT, bcrypt, PyOTP, QRCode, custom SSRF validator (`httpx` redirect hooks) |
| **Parsing & AI** | BeautifulSoup4, PyMuPDF (`fitz`), `python-docx`, heuristic extractor + optional Gemini / OpenAI |
| **Testing** | Pytest, FastAPI `TestClient` |

---

## Project Structure

```text
.
├── backend/
│   ├── alembic/                 # Database migrations
│   ├── app/
│   │   ├── api/
│   │   │   ├── deps.py          # Auth & DB dependencies
│   │   │   └── v1/              # Modular v1 REST routers
│   │   ├── core/
│   │   │   ├── config.py        # Settings & secret resolution
│   │   │   ├── db.py            # SQLAlchemy engine & session
│   │   │   ├── security.py      # JWT, bcrypt & TOTP helpers
│   │   │   └── ssrf.py          # SSRF IP & URL validator
│   │   ├── models/              # SQLAlchemy ORM models
│   │   ├── schemas/             # Pydantic request/response schemas
│   │   ├── services/            # Fetcher, extractors, roadmaps, matcher, learning engine
│   │   └── main.py              # FastAPI app, CORS & security headers
│   ├── tests/
│   │   └── test_linkmind.py     # Backend integration & security tests
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/          # CaptureModal, GoogleAuthModal, ResourceCard, Sidebar, Header
│   │   ├── context/             # AuthContext, ThemeContext
│   │   ├── pages/               # Dashboard, Roadmaps, Courses, Internships, Jobs, Hackathons, etc.
│   │   ├── services/api.ts      # Typed API client
│   │   └── types/index.ts       # TypeScript interfaces
│   └── package.json
├── .env.example                 # Root environment template
├── Dockerfile                   # Multi-stage build (Node + Python)
└── docker-compose.yml           # App + PostgreSQL orchestration
```

---

## Getting Started

### Prerequisites
- **Python 3.10+** (3.12 recommended)
- **Node.js 18+** and **npm**

### 1. Configure Environment Variables
Copy the example environment file and generate a strong `SECRET_KEY`:

```bash
cp .env.example .env
```

Generate a random secret key:
```bash
python -c "import secrets; print(secrets.token_urlsafe(48))"
```
Paste the generated value into `SECRET_KEY` inside `.env` (or `backend/.env`).

### 2. Backend Setup
```bash
cd backend
python -m venv venv

# Activate virtual environment:
# Windows (PowerShell):
.\venv\Scripts\Activate.ps1
# macOS / Linux:
source venv/bin/activate

pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```
The API will be available at `http://localhost:8000` (interactive docs at `http://localhost:8000/docs`).

### 3. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
The frontend dev server runs at `http://localhost:5173` and proxies `/api` requests to `http://localhost:8000`.

### 4. Docker Compose (Production-Style Setup)
Ensure `.env` has `SECRET_KEY` and `POSTGRES_PASSWORD` set, then run:
```bash
docker compose up --build
```

---

## Environment Variables

| Variable | Default | Description |
| :--- | :--- | :--- |
| `ENVIRONMENT` | `development` | Set to `production` to enforce a configured `SECRET_KEY`. |
| `SECRET_KEY` | Ephemeral in dev | Secret key for signing JWT access and 2FA tokens. Required in production. |
| `DATABASE_URL` | `sqlite:///./backend/linkmind.db` | SQLAlchemy database connection string (SQLite or PostgreSQL). |
| `CORS_ORIGINS` | `http://localhost:5173,...` | Comma-separated list of allowed CORS origins. |
| `ALLOW_DEMO_FALLBACK` | `false` | Keep `false` in production; requires Bearer token on all protected endpoints. |
| `AI_PROVIDER` | `auto` | `auto`, `gemini`, `openai`, or `heuristic`. |
| `GEMINI_API_KEY` | `""` | Optional Google Gemini API key for enhanced extraction. |
| `OPENAI_API_KEY` | `""` | Optional OpenAI API key for enhanced extraction. |
| `UPLOAD_DIR` | `./data/uploads` | Directory for uploaded resumes and documents. |
| `MAX_UPLOAD_SIZE` | `15728640` | Maximum upload size in bytes (15 MB). |
| `REQUEST_TIMEOUT_SECONDS` | `15` | Timeout for outbound HTTP fetches. |

---

## API Overview (`/api/v1`)

- **`/auth`**: Register, login, TOTP 2FA setup/enable/disable/verify, and current user (`/me`).
- **`/sources` & `/imports`**: Single URL ingestion, document upload, bulk URL import, and reprocessing.
- **`/resources` & `/collections`**: Full CRUD, search, filtering, and smart folder collections.
- **`/roadmaps`**: Track catalog, single/hybrid roadmap generation, topic completion toggles, and custom references.
- **`/skills`, `/profile`, `/recommendations`**: Skill management, resume upload/parsing, and match recalculation.
- **`/applications` & `/course-tracker`**: Independent job/internship pipeline and course progress tracking.
- **`/feedback` & `/stats`**: Active learning feedback submissions and dashboard analytics.
- **`/settings`**: Full JSON user data export and account deletion.

---

## Running Tests

```bash
cd backend
.\venv\Scripts\python.exe -m pytest tests/test_linkmind.py -v
```

Frontend type-check and production build:
```bash
cd frontend
npm run build
```

---

## Security Notes

- **Never commit `.env` or `.db` files**—both are excluded via `.gitignore`.
- **Always set a strong `SECRET_KEY`** in production (`ENVIRONMENT=production` will refuse to start with placeholder or empty keys).
- **2FA Enforcement**: Temporary `2fa_pending` tokens are strictly rejected by all authenticated endpoints until verified via `/api/v1/auth/2fa/verify-login`.

---

## License

This project is open-source and available under the [MIT License](LICENSE).
