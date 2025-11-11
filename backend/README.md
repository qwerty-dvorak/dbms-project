# Inventra Backend — Docker Compose setup

This adds a Docker Compose setup to run a local Postgres database and the Spring Boot backend with a persistent volume and DB seeding.

Files added:
- `docker-compose.yml` — starts Postgres and the backend service
- `docker/postgres/initdb/schema.sql` — initialization SQL executed by Postgres on first start
- `Dockerfile` — multi-stage build for the backend
- `.dockerignore` — files excluded from build context

Quick start:

1. From the `backend/` directory run:

```bash
docker compose up --build
```

2. The backend will be available at http://localhost:8080 and Postgres on port 5432.

Environment variables (can be adjusted in `docker-compose.yml`):
- `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`

Notes:
- The provided `schema.sql` is copied into Postgres' `docker-entrypoint-initdb.d` directory and will run only the first time the container is initialized (when the volume is empty).
- If you want to re-run the initialization, remove the `inventra_db_data` Docker volume:

```bash
docker volume rm vit_db_inventra_inventra_db_data
```

Replace the volume name above with the one listed in `docker volume ls` if different.
