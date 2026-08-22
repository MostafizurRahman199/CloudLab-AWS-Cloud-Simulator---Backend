import { Entity, Column, Index } from 'typeorm';
import { BaseResourceEntity } from '../../../common/entities/base-resource.entity';

@Entity('rds_instances')
export class RdsInstanceEntity extends BaseResourceEntity {
  @Column({ name: 'project_id' })
  @Index()
  projectId: string;

  @Column({ name: 'db_instance_identifier', unique: true })
  @Index()
  dbInstanceIdentifier: string;

  @Column({ default: 'postgres' })
  engine: string; // 'postgres' | 'mysql' | 'mariadb'

  @Column({ name: 'engine_version', default: '15.3' })
  engineVersion: string;

  @Column({ name: 'db_instance_class', default: 'db.t3.micro' })
  dbInstanceClass: string;

  @Column({ name: 'allocated_storage', default: 20 })
  allocatedStorage: number; // GB

  @Column({ name: 'master_username', default: 'postgres' })
  masterUsername: string;

  @Column({ name: 'endpoint_address', nullable: true })
  endpointAddress?: string;

  @Column({ name: 'port', default: 5432 })
  port: number;

  @Column({ name: 'vpc_id', nullable: true })
  vpcId?: string;
}
