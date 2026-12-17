<div align="center">

![LinkMind AI Animated Hero Banner](./assets/hero-banner.svg)

<br/>

[![FastAPI](https://img.shields.io/badge/FastAPI-0.110+-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![React](https://img.shields.io/badge/React-18.2-61DAFB?style=for-the-badge&logo=react&logoColor=0B1120)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.2-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![SQLAlchemy](https://img.shields.io/badge/SQLAlchemy-2.0-D71F00?style=for-the-badge&logo=sqlalchemy&logoColor=white)](https://www.sqlalchemy.org/)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?style=for-the-badge&logo=docker&logoColor=white)](./Dockerfile)
[![License: MIT](https://img.shields.io/badge/License-MIT-A855F7?style=for-the-badge)](./LICENSE)

<p>
  <strong>Turn scattered links, GitHub course catalogs, job boards, and resumes into structured career roadmaps &amp; trackers.</strong>
</p>

[Features](#-key-features) • [Pipeline](#-intelligence-pipeline) • [Architecture](#-architecture) • [Quick Start](#-getting-started) • [Security](#-security-architecture) • [API](#-api-overview-apiv1)

</div>

---

## ⚡ Intelligence Pipeline

<div align="center">

![LinkMind AI Animated Pipeline](./assets/pipeline-flow.svg)

</div>

---

## ✨ Key Features

<table>
  <tr>
    <td width="50%" valign="top">
      <h3>🔗 One-Source-to-Many Extraction</h3>
      <ul>
        <li>Ingest URLs, bulk link lists, or <code>.pdf</code> / <code>.docx</code> / <code>.txt</code> / <code>.md</code> files.</li>
        <li>Automatically extracts multiple distinct <strong>courses, internships, jobs, and hackathons</strong> from a single post.</li>
        <li><strong>GitHub Raw Resolver</strong>: Fetches pristine markdown READMEs and resolves relative links (<code>main</code>/<code>master</code>, <code>blob</code>/<code>tree</code>).</li>
        <li><strong>SPA Job Board APIs</strong>: Native extraction for <strong>HackerRank</strong>, <strong>Greenhouse</strong>, and <strong>Lever</strong>.</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>🗺️ <code>roadmap.sh</code> Visual Career Trees</h3>
      <ul>
        <li>Interactive milestone trees with subtopics, importance levels, and completion checkboxes.</li>
        <li><strong>Multi-Track Hybrid Synthesis</strong>: Combine <em>AI Engineer</em>, <em>Core Backend SDE</em>, <em>Cloud DevOps</em>, and <em>DSA</em>.</li>
        <li><strong>Parallel Execution ("Do Together")</strong>: Daily focus workspace for complementary tracks.</li>
        <li>Curated YouTube playlists, subtopic references, and custom user material attachments.</li>
      </ul>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <h3>📊 Dedicated Trackers &amp; Collections</h3>
      <ul>
        <li>Separate <strong>Course Tracker</strong> and <strong>Application Tracker</strong> (with auto-sync for saved internships).</li>
        <li>Dedicated workspaces for <strong>Courses</strong>, <strong>Internships</strong>, <strong>Jobs</strong>, <strong>Hackathons</strong>, and <strong>Inbox</strong>.</li>
        <li>Auto-groups curated catalogs into <strong>Section Folder Collections</strong> with dual-link provenance (direct apply + source post).</li>
      </ul>
    </td>
    <td width="50%" valign="top">
      <h3>🧠 Resume Matching &amp; Active Learning</h3>
      <ul>
        <li>Parse uploaded resumes to extract technical skills, frameworks, and tools into your profile.</li>
        <li>Automatically recalculate opportunity match scores and skill gaps.</li>
        <li><strong>Human-in-the-Loop Feedback</strong>: Correct classifications to improve future extraction via the few-shot learning engine.</li>
      </ul>
    </td>
  </tr>
</table>

---

## 🏗️ Architecture

```mermaid
flowchart LR
    UI["React 18 + TypeScript\nVite + Tailwind CSS"] -->|JWT Bearer + CORS| API["FastAPI v1\nSecurity Headers + Auth"]
    API --> Fetch["SSRF-Guarded Fetcher\nPer-Hop Redirect Check"]
    API --> Extract["Extractor & Matcher\nHeuristic / Gemini / OpenAI"]
    API --> Roadmaps["Roadmap Engine\nHybrid Trees + Playlists"]
    API --> DB[("SQLite Dev /\nPostgreSQL 16 Prod")]
```

<details>
<summary><strong>📁 Explore Project Directory Structure</strong></summary>

```text
.
├── assets/                      # Animated SVG visuals for documentation
├── backend/
│   ├── alembic/                 # Database migrations
│   ├── app/
│   │   ├── api/
│   │   │   ├── deps.py          # JWT & DB dependencies
│   │   │   └── v1/              # Modular v1 REST routers
│   │   ├── core/
│   │   │   ├── config.py        # Settings & secret resolution
│   │   │   ├── db.py            # SQLAlchemy engine & session
│   │   │   ├── security.py      # JWT, bcrypt & TOTP helpers
│   │   │   └── ssrf.py          # SSRF IP & URL validator
│   │   ├── models/              # SQLAlchemy ORM models
│   │   ├── schemas/             # Pydantic schemas
│   │   ├── services/            # Fetcher, extractors, roadmaps, matcher, learning engine
│   │   └── main.py              # FastAPI app, CORS & security headers
│   ├── tests/
│   │   └── test_linkmind.py     # Integration & security tests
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

</details>

---

## 🛡️ Security Architecture

LinkMind AI is built with defense-in-depth defaults:

| Control | Implementation |
| :--- | :--- |
| **Authentication & 2FA** | `bcrypt` password hashing, JWT Bearer auth, and **Google Authenticator TOTP 2FA** with QR provisioning. |
| **Strict Token Scoping** | `decode_access_token` enforces `scope == "access"`, blocking `2fa_pending` tokens from protected endpoints. |
| **SSRF Protection** | Blocks localhost, RFC 1918, link-local, cloud metadata (`169.254.169.254`), and IPv6 ULA ranges—including **per-hop redirect validation**. |
| **Upload Hardening** | Enforces extension allowlists (`.pdf`, `.docx`, `.txt`, `.md`), 15 MB size limits, and `os.path.basename` filename sanitization. |
| **HTTP & Secret Hygiene** | Restricted `CORS_ORIGINS`, security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`), and production `SECRET_KEY` enforcement. |

---

## 🚀 Getting Started

### Prerequisites
- **Python 3.10+** (3.12 recommended)
- **Node.js 18+** & **npm**

### 1. Configure Environment
```bash
cp .env.example .env
python -c "import secrets; print(secrets.token_urlsafe(48))"
```
Paste the generated key into `SECRET_KEY` inside `.env` (or `backend/.env`).

### 2. Run Backend & Frontend Locally

<details open>
<summary><strong>Local Development Commands (Backend + Frontend)</strong></summary>

**Backend (`http://localhost:8000`)**
```bash
cd backend
python -m venv venv

# Windows (PowerShell):
.\venv\Scripts\Activate.ps1
# macOS / Linux:
source venv/bin/activate

pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

**Frontend (`http://localhost:5173`)**
```bash
cd frontend
npm install
npm run dev
```

</details>

<details>
<summary><strong>🐳 Docker Compose (Production-Style Setup)</strong></summary>

Ensure `.env` defines `SECRET_KEY` and `POSTGRES_PASSWORD`, then start both services:
```bash
docker compose up --build
```

</details>

---

## ⚙️ Environment Variables

| Variable | Default | Description |
| :--- | :--- | :--- |
| `ENVIRONMENT` | `development` | Set to `production` to require a configured `SECRET_KEY`. |
| `SECRET_KEY` | Ephemeral in dev | Secret key for signing JWT access and 2FA tokens. |
| `DATABASE_URL` | `sqlite:///./backend/linkmind.db` | SQLAlchemy connection string (SQLite or PostgreSQL). |
| `CORS_ORIGINS` | `http://localhost:5173,...` | Comma-separated allowed CORS origins. |
| `ALLOW_DEMO_FALLBACK` | `false` | Keep `false` in production; requires Bearer token on all protected routes. |
| `AI_PROVIDER` | `auto` | `auto`, `gemini`, `openai`, or `heuristic`. |
| `GEMINI_API_KEY` | `""` | Optional Google Gemini API key. |
| `OPENAI_API_KEY` | `""` | Optional OpenAI API key. |
| `UPLOAD_DIR` | `./data/uploads` | Directory for uploaded documents and resumes. |
| `MAX_UPLOAD_SIZE` | `15728640` | Max upload size in bytes (15 MB). |

---

## 🔌 API Overview (`/api/v1`)

<details>
<summary><strong>View All v1 Endpoint Groups</strong></summary>

| Prefix | Purpose |
| :--- | :--- |
| `/api/v1/auth` | Registration, login, TOTP 2FA setup/enable/disable/verify, `/me` |
| `/api/v1/sources` & `/imports` | Single URL ingestion, document upload, bulk URL import, reprocessing |
| `/api/v1/resources` & `/collections` | Resource CRUD, search, filtering, and section folder collections |
| `/api/v1/roadmaps` | Track catalog, hybrid roadmap generation, topic toggles, custom materials |
| `/api/v1/skills`, `/profile`, `/recommendations` | Skill profile, resume parsing, and match score recalculation |
| `/api/v1/applications` & `/course-tracker` | Independent internship/job pipeline and course progress tracker |
| `/api/v1/feedback` & `/stats` | Active learning feedback submissions and dashboard metrics |
| `/api/v1/settings` | Full JSON user data export and account deletion |

</details>

---

## 🧪 Running Tests

```bash
# Backend integration & security tests
cd backend
.\venv\Scripts\python.exe -m pytest tests/test_linkmind.py -v

# Frontend TypeScript check & production build
cd frontend
npm run build
```

---

<div align="center">

![LinkMind AI Animated Footer](./assets/footer-wave.svg)

</div>
