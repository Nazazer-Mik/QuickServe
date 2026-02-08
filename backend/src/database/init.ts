import { POSTGRES_URL } from '@/config';
import { drizzle } from 'drizzle-orm/node-postgres';

const db = drizzle({
  connection: POSTGRES_URL,
  casing: 'snake_case',
});

export default db;
