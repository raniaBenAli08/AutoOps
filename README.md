# AutoOps

**A DevOps automation project exploring incident detection and remediation for deployment environments.**

AutoOps aims to reduce recovery time by identifying common application and deployment failures and, in future iterations, suggesting or triggering corrective actions.

> **Project status:** Work in progress. The implemented features and planned features are listed separately below.

## Current implementation

- [x] Node.js application with an `/health` endpoint
- [x] Docker containerization
- [x] Docker Compose setup
- [x] GitHub Actions workflow for automated builds
- [ ] Prometheus and Grafana monitoring
- [ ] Incident classification
- [ ] Automated remediation (for example, recovery actions after a failed health check)
- [ ] Incident history
- [ ] Dashboard

## Technology stack

| Area | Technologies |
|---|---|
| Application | Node.js, Express |
| Containers | Docker, Docker Compose |
| CI/CD | GitHub Actions |
| Planned observability | Prometheus, Grafana |
| Development environment | Windows, WSL2, Ubuntu |

## Run locally

### Prerequisites

- Git
- Docker
- Docker Compose

### Steps

```bash
git clone https://github.com/raniaBenAli08/AutoOps.git
cd AutoOps
docker compose up --build
```

To stop the services:

```bash
docker compose down
```

## Roadmap

1. Add application and container metrics.
2. Configure Prometheus scraping and Grafana dashboards.
3. Record incidents with their timestamps and status.
4. Implement and test safe remediation workflows.
5. Document the architecture and add deployment examples.

## Goal

Build the project incrementally, validate each component and document what is actually implemented before marking it as complete.
