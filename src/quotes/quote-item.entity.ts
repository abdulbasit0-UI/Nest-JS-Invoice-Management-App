import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Quote } from './quote.entity';

@Entity()
export class QuoteItem {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  description: string;

  @Column()
  quantity: number;

  @Column()
  unitPrice: number;

  @Column()
  total: number;

  @ManyToOne(() => Quote, (quote) => quote.items)
  quote: Quote;
}
