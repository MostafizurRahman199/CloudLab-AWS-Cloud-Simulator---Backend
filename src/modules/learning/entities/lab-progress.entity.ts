import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  Index,
} from 'typeorm';

@Entity('lab_progress')
export class LabProgressEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ name: 'user_id' })
  @Index()
  userId: string;

  @Column({ name: 'lab_id' })
  @Index()
  labId: string;

  @Column({ default: 'IN_PROGRESS' })
  status: string; // 'NOT_STARTED' | 'IN_PROGRESS' | 'COMPLETED'

  @Column({ name: 'current_step', default: 1 })
  currentStep: number;

  @Column({ nullable: true, name: 'completed_at' })
  completedAt?: Date;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt: Date;
}
