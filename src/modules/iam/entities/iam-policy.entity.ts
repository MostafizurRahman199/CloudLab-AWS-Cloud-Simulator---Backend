import { Entity, Column, Index } from 'typeorm';
import { BaseResourceEntity } from '../../../common/entities/base-resource.entity';

@Entity('iam_policies')
export class IamPolicyEntity extends BaseResourceEntity {
  @Column({ name: 'project_id' })
  @Index()
  projectId: string;

  @Column({ name: 'policy_name' })
  @Index()
  policyName: string;

  @Column({ name: 'policy_id', unique: true })
  policyId: string; // e.g. 'ANPA1234567890EXAMPLE'

  @Column({ nullable: true })
  description?: string;

  @Column({ type: 'jsonb', name: 'policy_document' })
  policyDocument: Record<string, any>;

  @Column({ name: 'is_aws_managed', default: false })
  isAwsManaged: boolean;
}
