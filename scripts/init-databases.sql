-- Create databases for microservices
-- Note: PostgreSQL doesn't support IF NOT EXISTS for CREATE DATABASE
-- This script should be run manually or via init container

-- Connect to postgres database first, then run:
-- CREATE DATABASE "order";
-- CREATE DATABASE "payment";
-- CREATE DATABASE "product";

-- Grant privileges (run as superuser)
-- GRANT ALL PRIVILEGES ON DATABASE "order" TO alibou;
-- GRANT ALL PRIVILEGES ON DATABASE "payment" TO alibou;
-- GRANT ALL PRIVILEGES ON DATABASE "product" TO alibou;

