import { config } from 'dotenv';
config({ path: `.env.${process.env.NODE_ENV || 'development'}.local` });

export const CREDENTIALS = process.env.CREDENTIALS === 'true';
export const { NODE_ENV, PORT, LOG_FORMAT, LOG_DIR, ORIGIN } = process.env;
export const { POSTGRES_USER, POSTGRES_PASSWORD, POSTGRES_HOST, POSTGRES_PORT, POSTGRES_DB } = process.env;
export const { JWT_ACCESS_KEY, JWT_REFRESH_KEY } = process.env as { JWT_ACCESS_KEY: string; JWT_REFRESH_KEY: string };
export const { WS_PORT, WS_ADDRESS } = process.env;
export const { REDIS_HOST, REDIS_PORT } = process.env;

export const POSTGRES_URL = `postgres://${POSTGRES_USER}:${POSTGRES_PASSWORD}@${POSTGRES_HOST}:${POSTGRES_PORT}/${POSTGRES_DB}`;
