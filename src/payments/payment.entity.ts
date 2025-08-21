import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, ManyToOne } from 'typeorm';
import { Invoice } from '../invoices/invoice.entity';
import { User } from '../users/user.entity';

export enum PaymentType {
  EFT = 'EFT',
  CASH = 'Cash',
  CREDIT_CARD = 'Credit Card',
}

@Entity()
export class Payment {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  amount: number;

  @Column()
  paymentDate: Date;

  @Column({ type: 'enum', enum: PaymentType })
  paymentType: PaymentType;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @ManyToOne(() => Invoice)
  invoice: Invoice;

  @ManyToOne(() => User)
  user: User;
}
