import { Entity, Column, Index } from 'typeorm';
import { BaseResourceEntity } from '../../../common/entities/base-resource.entity';

export interface RouteEntry {
  destinationCidrBlock: string;
  targetType: 'local' | 'internet_gateway' | 'nat_gateway';
  targetId: string;
}

@Entity('route_tables')
export class RouteTableEntity extends BaseResourceEntity {
  @Column({ name: 'project_id' })
  @Index()
  projectId: string;

  @Column({ name: 'route_table_id', unique: true })
  @Index()
  routeTableId: string; // e.g. 'rtb-0abc1234'

  @Column({ name: 'vpc_id' })
  @Index()
  vpcId: string;

  @Column({ type: 'jsonb', default: [] })
  routes: RouteEntry[];
}
