import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';
import { User } from '../users/user.entity';
import type { TaskPriority } from './dto/create-task.dto';

@Entity('tasks')
export class Task {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'user_id' })
  userId: number;

  @ManyToOne(() => User, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'user_id' })
  user?: User;

  @Column({ length: 200 })
  title: string;

  @Column({ length: 500, default: '' })
  description: string;

  @Column({ type: 'varchar', length: 10, default: 'medium' })
  priority: TaskPriority;

  @Column({ default: false })
  done: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
