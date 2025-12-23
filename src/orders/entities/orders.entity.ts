import { ApiProperty } from '@nestjs/swagger';
import { User } from 'src/user/entities/user.entity';
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn, CreateDateColumn } from 'typeorm';

@Entity('orders')
export class Order {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User)
  @Column({ name: 'user_id' })
  userId: number;

  @Column('simple-array')
  items: number[]; // array of product ids

  @Column('decimal')
  totalAmount: number;

  @Column()
  status: string;

  @CreateDateColumn()
  createdAt: Date;
}