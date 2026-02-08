import { defineConfig } from 'drizzle-kit';
import { POSTGRES_URL } from './src/config/index';

export default defineConfig({
  dialect: 'postgresql',
  schema: './src/database/schema.ts',
  out: './drizzle',
  dbCredentials: {
    url: POSTGRES_URL,
  },
});
