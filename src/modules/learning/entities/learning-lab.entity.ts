import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';

@Entity('learning_labs')
export class LearningLabEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ unique: true })
  @Index()
  slug: string; // e.g. 'deploy-ec2-in-custom-vpc'

  @Column()
  title: string;

  @Column({ type: 'text' })
  description: string;

  @Column({ default: 'BEGINNER' })
  difficulty: string; // 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED'

  @Column({ name: 'estimated_minutes', default: 30 })
  estimatedMinutes: number;

  @Column({ type: 'text', name: 'instructions_md' })
  instructionsMd: string; // Full markdown content for the guided step-by-step tutorial

  @Column({ type: 'jsonb', default: [] })
  targetServices: string[]; // e.g. ['EC2', 'VPC', 'Security Groups']

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
