import { pgTable as table, serial, varchar, timestamp, boolean, integer, text, smallint, uuid, bigint, bigserial } from 'drizzle-orm/pg-core';

export const users = table('users', {
  id: serial().primaryKey(),
  username: varchar({ length: 64 }).notNull(),
  email: varchar({ length: 64 }).unique().notNull(),
  password: varchar({ length: 255 }).notNull(),
  createdTime: timestamp('created_time').defaultNow(),
  refreshToken: varchar('refresh_token', { length: 255 }),
  isActive: boolean('is_active').default(true),
});

export const games = table('games', {
  id: serial().primaryKey(),
  name: varchar({ length: 64 }).notNull(),
  maxPlayers: integer('max_players'),
});

export const versions = table('versions', {
  id: serial().primaryKey(),
  gameId: integer('game_id_fk').references(() => games.id), // REFERENCE
  version: varchar({ length: 64 }).notNull(),
});

export const servers = table('servers', {
  id: serial().primaryKey(),
  name: varchar({ length: 255 }).notNull(),
  location: varchar({ length: 255 }).notNull(),
  description: text(),
  cores: smallint().notNull(),
  ram: integer().notNull(),
});

export const sessions = table('sessions', {
  id: uuid().defaultRandom().primaryKey(),
  title: varchar({ length: 255 }).notNull(),
  adminId: integer('admin_id_fk')
    .notNull()
    .references(() => users.id), // REFERENCE
  gameId: integer('game_id_fk')
    .notNull()
    .references(() => games.id), // REFERENCE
  versionId: integer('version_id_fk')
    .notNull()
    .references(() => versions.id), // REFERENCE
  password: varchar({ length: 255 }).notNull(),
  link: varchar({ length: 255 }),
  createdTime: timestamp('created_time').defaultNow(),
  uptime: bigint({ mode: 'number' }).default(0),
  players: integer().default(0),
  status: varchar({ length: 255 }).default('creating'),
  serverId: integer('server_id_fk').references(() => servers.id), // REFERENCE
  toBeDeleted: boolean('to_be_deleted').notNull().default(false),
});

export const saves = table('saves', {
  id: bigserial({ mode: 'number' }).primaryKey(),
  sessionId: uuid('session_id_fk')
    .notNull()
    .references(() => sessions.id), // REFERENCE + ON DELETE CASCADE???
  filepath: varchar({ length: 255 }).notNull(),
  filename: varchar({ length: 255 }).notNull(),
  createdTime: timestamp('created_time').defaultNow(),
});

export const logs = table('logs', {
  id: bigserial({ mode: 'number' }).primaryKey(),
  sessionId: uuid('session_id_fk')
    .notNull()
    .references(() => sessions.id), // REFERENCE + ON DELETE CASCADE???
  level: varchar({ length: 255 }).notNull(),
  message: text().notNull(),
  createdTime: timestamp('created_time').defaultNow(),
});
