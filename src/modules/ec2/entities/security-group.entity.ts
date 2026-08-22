import { Entity, Column, Index } from 'typeorm';
import { BaseResourceEntity } from '../../../common/entities/base-resource.entity';

export interface SecurityGroupRule {
  id: string;
  type: 'ingress' | 'egress';
  ipProtocol: 'tcp' | 'udp' | 'icmp' | '-1';
  fromPort?: number;
  toPort?: number;
  cidrIp?: string;
  description?: string;
}

@Entity('ec2_security_groups')
export class SecurityGroupEntity extends BaseResourceEntity {
  @Column({ name: 'project_id' })
  @Index()
  projectId: string;

  @Column({ name: 'group_id', unique: true })
  @Index()
  groupId: string; // e.g. 'sg-0abc1234'

  @Column({ name: 'group_name' })
  groupName: string;

  @Column({ nullable: true })
  description?: string;

  @Column({ name: 'vpc_id', nullable: true })
  @Index()
  vpcId?: string;

  @Column({ type: 'jsonb', default: [] })
  rules: SecurityGroupRule[];
}
