-- If Exists Table Drop
DROP TABLE IF EXISTS users cascade;

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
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

CREATE TABLE games(
    "id" SERIAL PRIMARY KEY,
    "name" VARCHAR(64) NOT NULL,
    "max_players" INT
);

CREATE TABLE versions(
    "id" SERIAL PRIMARY KEY,
    "game_id_fk" INT REFERENCES games("id"),
    "version" VARCHAR(64) NOT NULL
);

CREATE TABLE "servers"(
    "id" SERIAL PRIMARY KEY,
    "name" VARCHAR(255) NOT NULL,
    "location" VARCHAR(255) NOT NULL,
    "description" TEXT,
    "cores" SMALLINT NOT NULL,
    "ram" INTEGER NOT NULL
);

CREATE TABLE "sessions"(
    "id" UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    "title" VARCHAR(255) NOT NULL,
    "admin_id_fk" INT REFERENCES users("id") NOT NULL,
    "game_id_fk" INT REFERENCES games("id") NOT NULL,
    "version_id_fk" INT REFERENCES versions("id") NOT NULL,
    "password" VARCHAR(255) NOT NULL,
    "link" VARCHAR(255),
    "created_time" TIMESTAMPTZ DEFAULT NOW(),
    "uptime" BIGINT DEFAULT 0,
    "players" INTEGER DEFAULT 0,
    "status" VARCHAR(255) DEFAULT 'creating',
    "server_id_fk" INT REFERENCES servers("id"),
    "to_be_deleted" BOOLEAN NOT NULL DEFAULT FALSE
);

CREATE TABLE "saves"(
    "id" BIGSERIAL PRIMARY KEY,
    "session_id_fk" UUID NOT NULL REFERENCES sessions("id") ON DELETE CASCADE,
    "filepath" VARCHAR(255) NOT NULL,
    "filename" VARCHAR(255) NOT NULL,
    "created_time" TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE "logs" (
    "id" BIGSERIAL PRIMARY KEY,
    "session_id_fk" UUID NOT NULL REFERENCES sessions("id") ON DELETE CASCADE,
    "level" VARCHAR(255) NOT NULL,
    "message" TEXT NOT NULL,
    "created_time" TIMESTAMPTZ DEFAULT NOW()
);

-- Filling up with games --
INSERT INTO games(name, max_players) VALUES('Minecraft', 25);
INSERT INTO games(name, max_players) VALUES('Factorio', 12);
INSERT INTO games(name, max_players) VALUES('Terraria', 16);
INSERT INTO games(name, max_players) VALUES('Mindustry', 16);

-- Filling up with versions of games --
INSERT INTO versions(game_id_fk, version) VALUES (1, '1.21.7'), (1, '1.21.8'), (1, '1.21.9'), (1, '1.21.10'), (1, '1.21.11');
INSERT INTO versions(game_id_fk, version) VALUES (2, '1.1.110'), (2, '2.0.70'), (2, '2.0.71'), (2, '2.0.72'), (2, '2.0.73');
INSERT INTO versions(game_id_fk, version) VALUES (3, '1.4.3'), (3, '1.4.4'), (3, '1.4.4.8'), (3, '1.4.4.8.1'), (3, '1.4.4.9');
INSERT INTO versions(game_id_fk, version) VALUES (4, '6.0'), (4, '7.0'), (4, '8.0');