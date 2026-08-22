import { Entity, Column, Index } from 'typeorm';
import { BaseResourceEntity } from '../../../common/entities/base-resource.entity';

@Entity('subnets')
export class SubnetEntity extends BaseResourceEntity {
  @Column({ name: 'project_id' })
  @Index()
  projectId: string;

  @Column({ name: 'subnet_id', unique: true })
  @Index()
  subnetId: string; // e.g. 'subnet-0abc1234'

  @Column({ name: 'vpc_id' })
  @Index()
  vpcId: string;

  @Column({ name: 'cidr_block' })
  cidrBlock: string; // e.g. '10.0.1.0/24'

  @Column({ name: 'availability_zone' })
  availabilityZone: string; // e.g. 'us-east-1a'

  @Column({ name: 'map_public_ip_on_launch', default: true })
  mapPublicIpOnLaunch: boolean;

  @Column({ name: 'is_public', default: true })
  isPublic: boolean;
}
