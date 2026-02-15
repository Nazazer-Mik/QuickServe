import { POSTGRES_URL } from '@/config';
import { drizzle } from 'drizzle-orm/node-postgres';
import * as schema from '@/database/schema';

const db = drizzle({
  connection: POSTGRES_URL,
  casing: 'snake_case',
  schema,
});

export default db;
