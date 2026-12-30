#!/bin/bash
# Runs once, when the primary is created
set -e

psql -v ON_ERROR_STOP=1 -U postgres -d app <<SQL
  -- A user that is only used for replication
  CREATE ROLE replicator WITH REPLICATION LOGIN PASSWORD '$REPLICATION_PASSWORD';

  -- A slot makes the primary keep changes until the replica has received them
  SELECT pg_create_physical_replication_slot('replica1');

  CREATE TABLE notes (
    id         BIGSERIAL PRIMARY KEY,
    text       TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
  );
SQL

# Allow the replicator user to connect for replication
echo "host replication replicator all scram-sha-256" >> "$PGDATA/pg_hba.conf"
