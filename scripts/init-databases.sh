#!/bin/bash
set -e

POSTGRES_USER="${POSTGRES_USER:-alibou}"
POSTGRES_PASSWORD="${POSTGRES_PASSWORD:-alibou}"

# Wait for PostgreSQL to be ready
until PGPASSWORD=$POSTGRES_PASSWORD psql -h localhost -U $POSTGRES_USER -d postgres -c '\q' 2>/dev/null; do
  >&2 echo "PostgreSQL is unavailable - sleeping"
  sleep 1
done

>&2 echo "PostgreSQL is up - executing commands"

# Create databases
PGPASSWORD=$POSTGRES_PASSWORD psql -h localhost -U $POSTGRES_USER -d postgres <<-EOSQL
    SELECT 'CREATE DATABASE order'
    WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'order')\gexec
    
    SELECT 'CREATE DATABASE payment'
    WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'payment')\gexec
    
    SELECT 'CREATE DATABASE product'
    WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'product')\gexec
EOSQL

echo "Databases created successfully"

