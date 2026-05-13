import dotenv from 'dotenv';
import { cleanEnv, str, port } from 'envalid';

dotenv.config();

const env = cleanEnv(process.env, {
  NODE_ENV: str({ choices: ['development', 'test', 'production'], default: 'development' }),
  PORT: port({ default: 3000 }),
  LOG_LEVEL: str({ default: 'info' }),
  DATABASE_URL: str(),
  REDIS_URL: str(),
  CORS_ORIGIN: str({ default: '*' }),
  SWAGGER_PATH: str({ default: '/docs' })
});

export const appEnv = {
  nodeEnv: env.NODE_ENV,
  port: env.PORT,
  logLevel: env.LOG_LEVEL,
  databaseUrl: env.DATABASE_URL,
  redisUrl: env.REDIS_URL,
  corsOrigin: env.CORS_ORIGIN,
  swaggerPath: env.SWAGGER_PATH
} as const;

export type AppEnv = typeof appEnv;
