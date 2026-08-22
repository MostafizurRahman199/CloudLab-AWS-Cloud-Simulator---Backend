import { Entity, Column, Index } from 'typeorm';
import { BaseResourceEntity } from '../../../common/entities/base-resource.entity';

@Entity('internet_gateways')
export class InternetGatewayEntity extends BaseResourceEntity {
  @Column({ name: 'project_id' })
  @Index()
  projectId: string;

  @Column({ name: 'internet_gateway_id', unique: true })
  @Index()
  internetGatewayId: string; // e.g. 'igw-0abc1234'

  @Column({ name: 'vpc_id', nullable: true })
  @Index()
  vpcId?: string;
}
