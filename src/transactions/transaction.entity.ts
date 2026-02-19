import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('transactions')
export class Transaction {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  orderId: string;

  @Column()
  customerName: string;

  @Column()
  productName: string;

  @Column()
  productType: string;

  @Column('decimal', { precision: 12, scale: 2 })
  amount: number;

  @Column()
  status: string;

  @Column()
  paymentMethod: string;

  @CreateDateColumn()
  createdAt: Date;
}
