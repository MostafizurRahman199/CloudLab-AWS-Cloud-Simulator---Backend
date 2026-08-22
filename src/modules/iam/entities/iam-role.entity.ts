import { Entity, Column, Index } from 'typeorm';
import { BaseResourceEntity } from '../../../common/entities/base-resource.entity';

@Entity('iam_roles')
export class IamRoleEntity extends BaseResourceEntity {
  @Column({ name: 'project_id' })
  @Index()
  projectId: string;

  @Column({ name: 'role_name' })
  @Index()
  roleName: string;

  @Column({ name: 'role_id', unique: true })
  roleId: string; // e.g. 'AROA1234567890EXAMPLE'

  @Column({ nullable: true })
  description?: string;

  @Column({ type: 'jsonb', name: 'assume_role_policy_document' })
  assumeRolePolicyDocument: Record<string, any>;

  @Column({ name: 'attached_policies', type: 'jsonb', default: [] })
  attachedPolicies: string[];
}
