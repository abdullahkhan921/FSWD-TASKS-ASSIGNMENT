# Lab 13: Docker Deployment & Complete CI/CD Pipeline (Kaarigar E-Commerce Store)

**Muhammad Abdullah Khan · Roll No. 241921 · Full Stack Web Development**

This lab containerizes the full-stack **Kaarigar E-Commerce Store** (React + Vite Frontend + NestJS Backend) using **production multi-stage Docker images**, **Nginx reverse proxying**, **Docker Compose**, and an automated **4-stage GitHub Actions CI/CD pipeline** publishing to **GitHub Container Registry (GHCR)**.

> **Folder Separation:** `fswd-lab10`, `fswd-lab11`, `fswd-lab12`, and `fswd-lab13` are kept completely separate.

---

## 1. Docker Architecture

```mermaid
flowchart LR
  User["Browser (http://localhost:8081)"] --> Nginx["kaarigar-lab13-frontend\nnginx:1.27-alpine\nPort 8081 -> 80"]
  Nginx -- "Static SPA (/)" --> Dist["React + Vite dist/"]
  Nginx -- "Reverse Proxy (/api/*)" --> API["kaarigar-lab13-backend\nnode:20-alpine (non-root)\nPort 3010"]
  subgraph Bridge["Docker Bridge Network (kaarigar-net)"]
    Nginx
    API
  end
```

### Key Containerization Files
| File | Purpose |
|---|---|
| `fswd-lab13/backend/Dockerfile` | Multi-stage `node:20-alpine` build (`builder` compiles TypeScript → `runner` installs prod-only deps, runs as non-root `node`, built-in `HEALTHCHECK`). |
| `fswd-lab13/frontend/Dockerfile` | Multi-stage `node:20-alpine` Vite build → `nginx:1.27-alpine` runtime serving static assets + `/api/*` reverse proxy via `nginx.conf.template`. |
| `fswd-lab13/frontend/nginx.conf.template` | Dynamic Nginx config (`${PORT}`, `${BACKEND_UPSTREAM}`) with SPA `try_files` fallback and proxy headers. |
| `fswd-lab13/docker-compose.yml` | Launches `kaarigar-backend` + `kaarigar-frontend` with `depends_on: condition: service_healthy` on `kaarigar-net`. |

---

## 2. Complete CI/CD Pipeline Design (GitHub Actions)

Active workflow: [`.github/workflows/fswd-lab13-cicd.yml`](../.github/workflows/fswd-lab13-cicd.yml) (mirrored in `fswd-lab13/ci-cd/fswd-lab13-cicd.yml`).

```mermaid
flowchart LR
  Push["Push / PR to main"] --> S1["Stage 1: Backend CI\nnpm ci + tsc + 10 API Tests"]
  Push --> S2["Stage 2: Frontend CI\nnpm ci + Vite Prod Build"]
  S1 --> S3["Stage 3: Docker Smoke\ndocker compose up + curl / & /api/products"]
  S2 --> S3
  S3 --> S4["Stage 4: CD Publish\nBuildx Push to GHCR (latest + SHA)\n+ Optional Cloud Deploy Hook"]
```

- **Stage 1 (`backend-ci`):** Installs backend dependencies, compiles NestJS TypeScript, and executes all 10 automated API integration tests.
- **Stage 2 (`frontend-ci`):** Installs frontend dependencies and verifies the production Vite bundle builds with zero errors.
- **Stage 3 (`docker-build-and-smoke`):** Runs `docker compose up -d --build`, waits for container healthchecks, verifies HTTP `200` on the Nginx frontend (`http://127.0.0.1:8081/`) and the reverse-proxied NestJS API (`http://127.0.0.1:8081/api/products`), then tears down cleanly.
- **Stage 4 (`publish-and-deploy`):** On merges/pushes to `main`, builds and pushes immutable, SHA-tagged Docker images (`ghcr.io/abdullahkhan921/kaarigar-backend` and `ghcr.io/abdullahkhan921/kaarigar-frontend`) to GitHub Container Registry and optionally triggers a cloud CD deploy hook (`RENDER_DEPLOY_HOOK_URL`).

---

## 3. Deploy & Verify Locally with Docker

```bash
cd fswd-lab13
docker compose up -d --build
docker compose ps
```

- **Storefront (Nginx + React):** http://localhost:8081
- **Proxied API via Nginx:** http://localhost:8081/api/products
- **Direct NestJS Backend API:** http://localhost:3010/api

To stop and remove containers:
```bash
docker compose down
```
