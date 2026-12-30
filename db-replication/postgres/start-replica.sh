#!/bin/bash
set -e

# First start only: copy the whole primary database.
# -R writes the settings that make this server a replica of the primary.
# -c fast starts copying immediately.
if [ ! -s "$PGDATA/PG_VERSION" ]; then
  pg_basebackup -h primary -U replicator -D "$PGDATA" -X stream -S replica1 -R -c fast
fi

exec postgres
