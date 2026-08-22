import { Entity, Column, Index } from 'typeorm';
import { BaseResourceEntity } from '../../../common/entities/base-resource.entity';

@Entity('s3_objects')
export class S3ObjectEntity extends BaseResourceEntity {
  @Column({ name: 'project_id' })
  @Index()
  projectId: string;

  @Column({ name: 'bucket_id' })
  @Index()
  bucketId: string;

  @Column({ name: 'bucket_name' })
  @Index()
  bucketName: string;

  @Column({ name: 'object_key' })
  @Index()
  objectKey: string; // e.g. 'images/avatar.png'

  @Column({ name: 'size_bytes', type: 'bigint', default: 0 })
  sizeBytes: number;

  @Column({ name: 'content_type', default: 'binary/octet-stream' })
  contentType: string;

  @Column({ name: 'storage_class', default: 'STANDARD' })
  storageClass: string;

  @Column({ nullable: true })
  etag?: string;

  @Column({ name: 'version_id', nullable: true })
  versionId?: string;
}
