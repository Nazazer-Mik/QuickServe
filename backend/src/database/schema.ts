import { relations } from 'drizzle-orm';
import { pgTable as table, serial, varchar, timestamp, boolean, integer, text, smallint, uuid, bigint, bigserial } from 'drizzle-orm/pg-core';

// ================
//   TABLE [users]
// ================

export const users = table('users', {
  id: serial().primaryKey(),
  username: varchar({ length: 64 }).notNull(),
  email: varchar({ length: 64 }).unique().notNull(),
  password: varchar({ length: 255 }).notNull(),
  createdTime: timestamp('created_time').defaultNow(),
  refreshToken: varchar('refresh_token', { length: 255 }),
  isActive: boolean('is_active').default(true),
  avatar: text(),
});

export const usersRelations = relations(users, ({ many }) => ({
  sessions: many(sessions),
}));

// ================
//   TABLE [games]
// ================

export const games = table('games', {
  id: serial().primaryKey(),
  name: varchar({ length: 64 }).notNull(),
  maxPlayers: integer('max_players'),
});

export const gamesRelations = relations(games, ({ many }) => ({
  versions: many(versions),
  sessions: many(sessions),
}));

// ===================
//   TABLE [versions]
// ===================

export const versions = table('versions', {
  id: serial().primaryKey(),
  gameId: integer('game_id_fk').references(() => games.id),
  version: varchar({ length: 64 }).notNull(),
});

export const versionsRelations = relations(versions, ({ one, many }) => ({
  game: one(games, {
    fields: [versions.gameId],
    references: [games.id],
  }),
  sessions: many(sessions),
}));

// ===================
//   TABLE [servers]
// ===================

export const servers = table('servers', {
  id: serial().primaryKey(),
  name: varchar({ length: 255 }).notNull(),
  location: varchar({ length: 255 }).notNull(),
  description: text(),
  cores: smallint().notNull(),
  ram: integer().notNull(),
});

export const serversRelations = relations(servers, ({ many }) => ({
  sessions: many(sessions),
}));

// ===================
//   TABLE [sessions]
// ===================

export const sessions = table('sessions', {
  id: uuid().defaultRandom().primaryKey(),
  title: varchar({ length: 255 }).notNull(),
  adminId: integer('admin_id_fk')
    .notNull()
    .references(() => users.id),
  gameId: integer('game_id_fk')
    .notNull()
    .references(() => games.id),
  versionId: integer('version_id_fk')
    .notNull()
    .references(() => versions.id),
  password: varchar({ length: 255 }).notNull(),
  link: varchar({ length: 255 }),
  createdTime: timestamp('created_time').defaultNow().notNull(),
  uptime: bigint({ mode: 'number' }).default(0).notNull(),
  players: integer().default(0).notNull(),
  status: varchar({ length: 255 }).default('creating').notNull(),
  serverId: integer('server_id_fk').references(() => servers.id),
  toBeDeleted: boolean('to_be_deleted').notNull().default(false),
});

export const sessionsRelations = relations(sessions, ({ one, many }) => ({
  saves: many(saves),
  logs: many(logs),
  game: one(games, {
    fields: [sessions.gameId],
    references: [games.id],
  }),
  version: one(versions, {
    fields: [sessions.versionId],
    references: [versions.id],
  }),
  server: one(servers, {
    fields: [sessions.serverId],
    references: [servers.id],
  }),
  user: one(users, {
    fields: [sessions.adminId],
    references: [users.id],
  }),
}));

// ===================
//   TABLE [saves]
// ===================

export const saves = table('saves', {
  id: bigserial({ mode: 'number' }).primaryKey(),
  sessionId: uuid('session_id_fk')
    .notNull()
    .references(() => sessions.id, { onDelete: 'cascade' }),
  filepath: varchar({ length: 255 }).notNull(),
  filename: varchar({ length: 255 }).notNull(),
  createdTime: timestamp('created_time').defaultNow(),
});

export const savesRelations = relations(saves, ({ one }) => ({
  session: one(sessions, {
    fields: [saves.sessionId],
    references: [sessions.id],
  }),
}));

// ===================
//   TABLE [logs]
// ===================

export const logs = table('logs', {
  id: bigserial({ mode: 'number' }).primaryKey(),
  sessionId: uuid('session_id_fk')
    .notNull()
    .references(() => sessions.id, { onDelete: 'cascade' }),
  level: varchar({ length: 255 }).notNull(),
  message: text().notNull(),
  createdTime: timestamp('created_time').defaultNow().notNull(),
});

export const logsRelations = relations(logs, ({ one }) => ({
  session: one(sessions, {
    fields: [logs.sessionId],
    references: [sessions.id],
  }),
}));
