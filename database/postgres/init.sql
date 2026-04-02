-- Lost & Found Campus App — DB Init
-- Tables are auto-created by SQLAlchemy/Alembic on first run.
-- This file sets up extensions and initial configuration.

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS pg_trgm;  -- for fuzzy text search

-- Full-text search index will be created by Alembic migration

