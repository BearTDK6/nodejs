import { Service } from 'typedi';
import { Repository, type DeepPartial, type ObjectLiteral } from 'typeorm';

@Service()
export abstract class BaseRepository<T extends ObjectLiteral> {
  protected constructor(protected readonly repository: Repository<T>) {}

  create(payload: DeepPartial<T>): T {
    return this.repository.create(payload);
  }

  async save(entity: T): Promise<T> {
    return this.repository.save(entity);
  }

  async findAll(): Promise<T[]> {
    return this.repository.find();
  }
}
