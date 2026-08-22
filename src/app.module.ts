import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';

// Core Entities
import { UserEntity } from './modules/users/entities/user.entity';
import { ProjectEntity } from './modules/projects/entities/project.entity';
import { AuditLogEntity } from './modules/audit-logs/entities/audit-log.entity';

// Networking Entities
import { VpcEntity } from './modules/vpc/entities/vpc.entity';
import { SubnetEntity } from './modules/vpc/entities/subnet.entity';
import { RouteTableEntity } from './modules/vpc/entities/route-table.entity';
import { InternetGatewayEntity } from './modules/vpc/entities/internet-gateway.entity';

// Compute Entities
import { Ec2InstanceEntity } from './modules/ec2/entities/ec2-instance.entity';
import { SecurityGroupEntity } from './modules/ec2/entities/security-group.entity';
import { KeyPairEntity } from './modules/ec2/entities/key-pair.entity';
import { LambdaFunctionEntity } from './modules/lambda/entities/lambda-function.entity';

// Storage & DB Entities
import { S3BucketEntity } from './modules/s3/entities/s3-bucket.entity';
import { S3ObjectEntity } from './modules/s3/entities/s3-object.entity';
import { RdsInstanceEntity } from './modules/rds/entities/rds-instance.entity';

// Security Entities
import { IamUserEntity } from './modules/iam/entities/iam-user.entity';
import { IamRoleEntity } from './modules/iam/entities/iam-role.entity';
import { IamPolicyEntity } from './modules/iam/entities/iam-policy.entity';

// Messaging Entities
import { SqsQueueEntity } from './modules/sqs/entities/sqs-queue.entity';
import { SnsTopicEntity } from './modules/sns/entities/sns-topic.entity';

// Learning Entities
import { LearningLabEntity } from './modules/learning/entities/learning-lab.entity';
import { LabProgressEntity } from './modules/learning/entities/lab-progress.entity';

const ALL_ENTITIES = [
  UserEntity,
  ProjectEntity,
  AuditLogEntity,
  VpcEntity,
  SubnetEntity,
  RouteTableEntity,
  InternetGatewayEntity,
  Ec2InstanceEntity,
  SecurityGroupEntity,
  KeyPairEntity,
  LambdaFunctionEntity,
  S3BucketEntity,
  S3ObjectEntity,
  RdsInstanceEntity,
  IamUserEntity,
  IamRoleEntity,
  IamPolicyEntity,
  SqsQueueEntity,
  SnsTopicEntity,
  LearningLabEntity,
  LabProgressEntity,
];

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    TypeOrmModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => {
        const dbUrl = configService.get<string>('DATABASE_URL') || '';
        const isSupabase = dbUrl.includes('supabase.com');
        return {
          type: 'postgres',
          url: dbUrl,
          entities: ALL_ENTITIES,
          synchronize: configService.get<string>('NODE_ENV') !== 'production',
          logging: configService.get<string>('NODE_ENV') === 'development',
          ssl: isSupabase || configService.get<string>('NODE_ENV') === 'production'
            ? { rejectUnauthorized: false }
            : false,
        };
      },
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
