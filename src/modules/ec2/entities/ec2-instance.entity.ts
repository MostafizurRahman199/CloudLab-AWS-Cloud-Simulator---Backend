import { Entity, Column, Index } from 'typeorm';
import { BaseResourceEntity } from '../../../common/entities/base-resource.entity';
import { Ec2InstanceType, Ec2InstanceState } from '../../../common/enums/ec2.enum';

@Entity('ec2_instances')
export class Ec2InstanceEntity extends BaseResourceEntity {
  @Column({ name: 'project_id' })
  @Index()
  projectId: string;

  @Column({ name: 'instance_id', unique: true })
  @Index()
  instanceId: string; // e.g. 'i-0abc123456789def0'

  @Column({
    type: 'varchar',
    name: 'instance_type',
    default: Ec2InstanceType.T3_MICRO,
  })
  instanceType: Ec2InstanceType;

  @Column({ name: 'ami_id' })
  amiId: string; // e.g. 'ami-0c55b159cbfafe1f0' (Amazon Linux 2023)

  @Column({
    type: 'varchar',
    name: 'state',
    default: Ec2InstanceState.RUNNING,
  })
  state: Ec2InstanceState;

  @Column({ name: 'public_ip', nullable: true })
  publicIp?: string;

  @Column({ name: 'private_ip', nullable: true })
  privateIp?: string;

  @Column({ name: 'vpc_id', nullable: true })
  @Index()
  vpcId?: string;

  @Column({ name: 'subnet_id', nullable: true })
  @Index()
  subnetId?: string;

  @Column({ name: 'security_group_ids', type: 'jsonb', default: [] })
  securityGroupIds: string[];

  @Column({ name: 'key_name', nullable: true })
  keyName?: string;

  @Column({ name: 'ebs_optimized', default: false })
  ebsOptimized: boolean;
}
