# Spec-Driven Todo AI

A full-stack AI-powered todo application built using **Spec-Driven Development** methodology — where every feature is specified before any code is written. Built with a FastAPI backend, Next.js frontend, AI integration, and Docker containerization.

---

## What makes this different

Most projects jump straight to code. This one follows a strict **Project Constitution**: no implementation is allowed without an approved specification. AI tools are constrained to follow written specs — they cannot invent features or make assumptions outside the spec.

This approach mirrors real-world software engineering practices used in professional teams.

---

## Tech stack

| Layer | Technology |
|-------|-----------|
| Frontend | Next.js + TypeScript + Tailwind CSS |
| Backend | FastAPI + Python |
| Database | SQLite (`todo.db`) + `create_db.py` setup |
| AI layer | `ai/` module — AI-powered task logic |
| Containerization | Docker + Docker Compose |
| Spec docs | `CONSTITUTION.md`, `CLAUDE.md`, `overview.md` |

---

## Project architecture

```
spec-driven-todo-ai/
├── ai/              # AI logic and integrations
├── components/      # Next.js UI components
├── core/            # Core backend logic
├── models/          # Data models
├── routers/         # FastAPI route handlers
├── schemas/         # Pydantic schemas
├── services/        # Business logic layer
├── types/           # TypeScript type definitions
├── lib/             # Shared utilities
├── phase1/          # Phase 1 implementation
├── main.py          # FastAPI app entry point
├── create_db.py     # Database initialization
├── dockerfile       # Docker image definition
├── docker-compose.yml  # Multi-container setup
├── CONSTITUTION.md  # Project rules and principles
└── CLAUDE.md        # AI collaboration spec
```

---

## Spec-Driven Development methodology

This project follows 5 strict principles from `CONSTITUTION.md`:

1. **Specifications come before code** — features are fully specified first
2. **Phase-based development** — each phase completed before moving to next
3. **AI tools follow written specs** — no assumptions or invented features
4. **Simplicity over over-engineering** — minimal, readable code
5. **Every feature must be testable and demoable**

---

## Local setup

```bash
# Clone the repo
git clone https://github.com/Abs-17/spec-driven-todo-ai.git
cd spec-driven-todo-ai

# Backend setup
pip install -r requirements.txt
python create_db.py
uvicorn main:app --reload

# Frontend setup
npm install
npm run dev

# Or run everything with Docker
docker-compose up --build
```

---

## What I learned

- Spec-driven development: writing specifications before writing code
- Building a proper FastAPI backend with routers, schemas, services, and models separation
- Full-stack development with Next.js (TypeScript) + FastAPI (Python)
- Docker and Docker Compose for containerized deployment
- Integrating AI functionality into a structured application
- Professional project organization and documentation practices
