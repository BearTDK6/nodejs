import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { appEnv } from '@config/env.js';
import { HealthCheckEntity } from './entities/health-check.entity.js';

export const appDataSource = new DataSource({
  type: 'postgres',
  url: appEnv.databaseUrl,
  entities: [HealthCheckEntity],
  migrations: ['dist/database/migrations/*.js'],
  synchronize: false,
  logging: appEnv.nodeEnv === 'development'
});
