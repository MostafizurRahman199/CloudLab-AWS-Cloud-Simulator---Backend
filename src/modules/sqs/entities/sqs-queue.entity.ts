import { Entity, Column, Index } from 'typeorm';
import { BaseResourceEntity } from '../../../common/entities/base-resource.entity';

@Entity('sqs_queues')
export class SqsQueueEntity extends BaseResourceEntity {
  @Column({ name: 'project_id' })
  @Index()
  projectId: string;

  @Column({ name: 'queue_name' })
  @Index()
  queueName: string;

  @Column({ name: 'queue_url', unique: true })
  queueUrl: string;

  @Column({ name: 'is_fifo', default: false })
  isFifo: boolean;

  @Column({ name: 'visibility_timeout_seconds', default: 30 })
  visibilityTimeoutSeconds: number;

  @Column({ name: 'message_retention_seconds', default: 345600 })
  messageRetentionSeconds: number; // 4 days
}
