import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from 'typeorm';
import { WorkType } from './WorkType';

@Entity('work_logs')
export class WorkLog {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ type: 'date' })
  date: Date;

  @Column({ type: 'varchar', length: 255 })
  workName: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  volume: number;

  @Column({ type: 'varchar', length: 50 })
  unit: string;

  @Column({ type: 'varchar', length: 255 })
  executor: string;

  @ManyToOne(() => WorkType)
  @JoinColumn({ name: 'workTypeId' })
  workType: WorkType;

  @Column({ type: 'int', nullable: true })
  workTypeId: number;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP', onUpdate: 'CURRENT_TIMESTAMP' })
  updatedAt: Date;
}