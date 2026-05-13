process.env.NODE_ENV = process.env.NODE_ENV ?? 'test';
process.env.DATABASE_URL = process.env.DATABASE_URL ?? 'postgres://postgres:postgres@localhost:5432/app';
process.env.REDIS_URL = process.env.REDIS_URL ?? 'redis://localhost:6379';
