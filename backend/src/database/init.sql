-- If Exists Table Drop
DROP TABLE IF EXISTS users cascade;
-- ================
--   TABLE [users]
-- ================
-- create users table
CREATE TABLE users(
    "id" SERIAL PRIMARY KEY,
    "username" VARCHAR(64) NOT NULL,
    "email" VARCHAR(64) UNIQUE NOT NULL,
    "password" VARCHAR(255) NOT NULL,
    "created_time" TIMESTAMPTZ DEFAULT NOW(),
    "refresh_token" VARCHAR(255),
    "is_active" BOOLEAN DEFAULT TRUE
);