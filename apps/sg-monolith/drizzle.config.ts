import { config } from 'dotenv';
import {Config, defineConfig} from 'drizzle-kit';

config();

const isLocalDev = process.env.DB_FILE_NAME && !process.env.TURSO_DATABASE_URL;

export default defineConfig(
  isLocalDev
    ? {
        schema: './src/db/schemas/*',
        out: './migrations',
        dialect: 'sqlite',
        dbCredentials: {
          url: process.env.DB_FILE_NAME || 'file:local.db',
        },
      }
    : {
        schema: './src/db/schemas/*',
        out: './migrations',
        dialect: 'turso',
        dbCredentials: {
          url: process.env.TURSO_DATABASE_URL || '',
          authToken: process.env.TURSO_AUTH_TOKEN || '',
        },
      }
) satisfies Config;