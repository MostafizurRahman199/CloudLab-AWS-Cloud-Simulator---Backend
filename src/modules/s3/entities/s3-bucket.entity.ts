import { Entity, Column, Index } from 'typeorm';
import { BaseResourceEntity } from '../../../common/entities/base-resource.entity';

@Entity('s3_buckets')
export class S3BucketEntity extends BaseResourceEntity {
  @Column({ name: 'project_id' })
  @Index()
  projectId: string;

  @Column({ name: 'bucket_name', unique: true })
  @Index()
  bucketName: string;

  @Column({ name: 'is_public', default: false })
  isPublic: boolean;

  @Column({ name: 'versioning_enabled', default: false })
  versioningEnabled: boolean;

  @Column({ name: 'encryption_type', default: 'AES256' })
  encryptionType: string;

  @Column({ name: 'block_public_acls', default: true })
  blockPublicAcls: boolean;

  @Column({ name: 'block_public_policy', default: true })
  blockPublicPolicy: boolean;
}
