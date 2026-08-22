import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  Index,
} from 'typeorm';

@Entity('audit_logs')
export class AuditLogEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'project_id' })
  @Index()
  projectId: string;

  @Column({ name: 'user_id' })
  @Index()
  userId: string;

  @Column({ name: 'event_name' })
  eventName: string; // e.g. 'RunInstances', 'CreateBucket', 'DeleteVpc'

  @Column({ name: 'event_source' })
  eventSource: string; // e.g. 'ec2.cloudlab.internal'

  @Column({ name: 'resource_arn', nullable: true })
  resourceArn?: string;

  @Column({ default: 'SUCCESS' })
  status: string; // 'SUCCESS' | 'FAILED'

  @Column({ type: 'jsonb', nullable: true, name: 'request_parameters' })
  requestParameters?: Record<string, any>;

  @Column({ type: 'jsonb', nullable: true, name: 'response_elements' })
  responseElements?: Record<string, any>;

  @Column({ nullable: true, name: 'error_code' })
  errorCode?: string;

  @Column({ nullable: true, name: 'error_message' })
  errorMessage?: string;

  @CreateDateColumn({ name: 'event_time' })
  eventTime: Date;
}
