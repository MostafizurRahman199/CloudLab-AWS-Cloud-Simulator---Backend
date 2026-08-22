import {
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
  Index,
} from 'typeorm';
import { AwsRegion } from '../enums/aws-region.enum';
import { ResourceStatus } from '../enums/resource-status.enum';

export abstract class BaseResourceEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  @Index()
  arn: string;

  @Column()
  name: string;

  @Column({
    type: 'varchar',
    default: AwsRegion.US_EAST_1,
  })
  @Index()
  region: AwsRegion;

  @Column({
    type: 'varchar',
    default: ResourceStatus.AVAILABLE,
  })
  @Index()
  status: ResourceStatus;

  @Column({ type: 'jsonb', nullable: true, default: {} })
  tags: Record<string, string>;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;

  @DeleteDateColumn({ name: 'deleted_at', nullable: true })
  deletedAt?: Date;
}
