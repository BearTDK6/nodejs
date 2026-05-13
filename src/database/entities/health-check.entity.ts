import { Entity, Column } from 'typeorm';
import { BaseEntity } from './base.entity.js';

@Entity({ name: 'health_checks' })
export class HealthCheckEntity extends BaseEntity {
  @Column({ type: 'varchar', length: 32 })
  status!: string;
}
