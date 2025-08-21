import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Payment } from './payment.entity';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { User } from '../users/user.entity';
import { Invoice } from '../invoices/invoice.entity';

@Injectable()
export class PaymentsService {
  constructor(
    @InjectRepository(Payment)
    private readonly paymentsRepository: Repository<Payment>,
  ) {}

  async create(
    createPaymentDto: CreatePaymentDto,
    user: User,
  ): Promise<Payment> {
    const invoice = new Invoice();
    invoice.id = createPaymentDto.invoiceId;

    const payment = this.paymentsRepository.create({
      ...createPaymentDto,
      user,
      invoice,
    });
    return this.paymentsRepository.save(payment);
  }

  async findAll(user: User): Promise<Payment[]> {
    return this.paymentsRepository.find({
      where: { user },
      relations: ['invoice'],
    });
  }

  async findOne(id: number, user: User): Promise<Payment> {
    const payment = await this.paymentsRepository.findOne({
      where: { id, user },
      relations: ['invoice'],
    });
    if (!payment) {
      throw new NotFoundException(`Payment with ID "${id}" not found.`);
    }
    return payment;
  }

  async update(
    id: number,
    createPaymentDto: CreatePaymentDto,
    user: User,
  ): Promise<Payment> {
    const payment = await this.findOne(id, user); // This will throw NotFoundException if not found
    const invoice = new Invoice();
    invoice.id = createPaymentDto.invoiceId;

    Object.assign(payment, { ...createPaymentDto, invoice });
    return this.paymentsRepository.save(payment);
  }

  async remove(id: number, user: User): Promise<void> {
    const payment = await this.findOne(id, user); // This will throw NotFoundException if not found
    await this.paymentsRepository.remove(payment);
  }
}
