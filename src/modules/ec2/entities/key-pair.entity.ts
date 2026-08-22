import { Entity, Column, Index } from 'typeorm';
import { BaseResourceEntity } from '../../../common/entities/base-resource.entity';

@Entity('ec2_key_pairs')
export class KeyPairEntity extends BaseResourceEntity {
  @Column({ name: 'project_id' })
  @Index()
  projectId: string;

  @Column({ name: 'key_pair_id', unique: true })
  @Index()
  keyPairId: string; // e.g. 'key-0abc1234'

  @Column({ name: 'key_name' })
  keyName: string;

  @Column({ name: 'key_fingerprint' })
  keyFingerprint: string;

  @Column({ name: 'key_type', default: 'rsa' })
  keyType: string;
}
