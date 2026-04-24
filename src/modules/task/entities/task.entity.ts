import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  Index,
} from 'typeorm';

@Entity('tasks')
export class Task {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  title: string;

  @Column({ length: 255 })
  @Index() //  fast lookup by email
  email: string;

  @Column({ type: 'text', nullable: true })
  description?: string;

  @Column({
    default: 'pending',
  })
  @Index() //  useful for filtering
  status: 'pending' | 'completed';

  @CreateDateColumn()
  @Index() // useful for sorting
  createdAt: Date;
}