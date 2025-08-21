import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Invoice } from './invoice.entity';
import { CreateInvoiceDto } from './dto/create-invoice.dto';
import { User } from '../users/user.entity';
import { Customer } from '../customers/customer.entity';

@Injectable()
export class InvoicesService {
  constructor(
    @InjectRepository(Invoice)
    private readonly invoicesRepository: Repository<Invoice>,
  ) {}

  async create(
    createInvoiceDto: CreateInvoiceDto,
    user: User,
  ): Promise<Invoice> {
    const customer = new Customer();
    customer.id = createInvoiceDto.customerId;

    const invoice = this.invoicesRepository.create({
      ...createInvoiceDto,
      user,
      customer,
    });
    return this.invoicesRepository.save(invoice);
  }

  async findAll(user: User): Promise<Invoice[]> {
    return this.invoicesRepository.find({
      where: { user: { id: user.id } },
      relations: ['customer', 'items'],
    });
  }

  async findOne(id: number, user: User): Promise<Invoice> {
    const invoice = await this.invoicesRepository.findOne({
      where: { id, user },
      relations: ['customer', 'items'],
    });
    if (!invoice) {
      throw new NotFoundException(`Invoice with ID "${id}" not found.`);
    }
    return invoice;
  }

  async update(
    id: number,
    createInvoiceDto: CreateInvoiceDto,
    user: User,
  ): Promise<Invoice> {
    const invoice = await this.findOne(id, user); // This will throw NotFoundException if not found
    const customer = new Customer();
    customer.id = createInvoiceDto.customerId;

    Object.assign(invoice, { ...createInvoiceDto, customer });
    return this.invoicesRepository.save(invoice);
  }

  async remove(id: number, user: User): Promise<void> {
    const invoice = await this.findOne(id, user); // This will throw NotFoundException if not found
    await this.invoicesRepository.remove(invoice);
  }
}
