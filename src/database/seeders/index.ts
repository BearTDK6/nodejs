import { appDataSource } from '@database/data-source.js';
import { HealthCheckEntity } from '@database/entities/health-check.entity.js';

const run = async () => {
  await appDataSource.initialize();

  const repository = appDataSource.getRepository(HealthCheckEntity);
  const exists = await repository.findOne({ where: { status: 'ok' } });

  if (!exists) {
    const record = repository.create({ status: 'ok' });
    await repository.save(record);
  }

  await appDataSource.destroy();
};

void run();
