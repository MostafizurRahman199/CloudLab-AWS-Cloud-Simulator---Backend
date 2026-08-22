import { Entity, Column, Index } from 'typeorm';
import { BaseResourceEntity } from '../../../common/entities/base-resource.entity';

@Entity('vpcs')
export class VpcEntity extends BaseResourceEntity {
  @Column({ name: 'project_id' })
  @Index()
  projectId: string;

  @Column({ name: 'vpc_id', unique: true })
  @Index()
  vpcId: string; // e.g. 'vpc-0abc1234'

  @Column({ name: 'cidr_block' })
  cidrBlock: string; // e.g. '10.0.0.0/16'

  @Column({ name: 'is_default', default: false })
  isDefault: boolean;

  @Column({ name: 'enable_dns_hostnames', default: true })
  enableDnsHostnames: boolean;

  @Column({ name: 'enable_dns_support', default: true })
  enableDnsSupport: boolean;
}
