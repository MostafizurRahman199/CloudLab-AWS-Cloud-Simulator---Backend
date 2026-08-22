import { Entity, Column, Index } from 'typeorm';
import { BaseResourceEntity } from '../../../common/entities/base-resource.entity';

@Entity('sns_topics')
export class SnsTopicEntity extends BaseResourceEntity {
  @Column({ name: 'project_id' })
  @Index()
  projectId: string;

  @Column({ name: 'topic_name' })
  @Index()
  topicName: string;

  @Column({ name: 'display_name', nullable: true })
  displayName?: string;

  @Column({ name: 'subscriptions_count', default: 0 })
  subscriptionsCount: number;
}
