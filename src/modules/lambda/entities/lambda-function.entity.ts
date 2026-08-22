import { Entity, Column, Index } from 'typeorm';
import { BaseResourceEntity } from '../../../common/entities/base-resource.entity';

@Entity('lambda_functions')
export class LambdaFunctionEntity extends BaseResourceEntity {
  @Column({ name: 'project_id' })
  @Index()
  projectId: string;

  @Column({ name: 'function_name' })
  @Index()
  functionName: string;

  @Column({ default: 'nodejs18.x' })
  runtime: string; // 'nodejs18.x' | 'python3.11' | 'java17'

  @Column({ default: 'index.handler' })
  handler: string;

  @Column({ name: 'role_arn' })
  roleArn: string;

  @Column({ type: 'text', default: 'exports.handler = async (event) => {\n  return { statusCode: 200, body: JSON.stringify("Hello from CloudLab Lambda!") };\n};' })
  code: string;

  @Column({ name: 'timeout_seconds', default: 3 })
  timeoutSeconds: number;

  @Column({ name: 'memory_size_mb', default: 128 })
  memorySizeMb: number;

  @Column({ type: 'jsonb', nullable: true, name: 'environment_variables' })
  environmentVariables?: Record<string, string>;
}
