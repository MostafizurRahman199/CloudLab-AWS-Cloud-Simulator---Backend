import { Entity, Column, Index } from 'typeorm';
import { BaseResourceEntity } from '../../../common/entities/base-resource.entity';

@Entity('iam_users')
export class IamUserEntity extends BaseResourceEntity {
  @Column({ name: 'project_id' })
  @Index()
  projectId: string;

  @Column({ name: 'username' })
  @Index()
  username: string;

  @Column({ default: '/' })
  path: string;

  @Column({ name: 'user_id', unique: true })
  userId: string; // e.g. 'AIDA1234567890EXAMPLE'

  @Column({ name: 'attached_policies', type: 'jsonb', default: [] })
  attachedPolicies: string[]; // Policy ARNs

  @Column({ name: 'groups', type: 'jsonb', default: [] })
  groups: string[];
}
