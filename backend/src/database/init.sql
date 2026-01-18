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