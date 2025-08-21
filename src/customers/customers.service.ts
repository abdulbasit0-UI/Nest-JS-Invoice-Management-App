import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Customer } from './customer.entity';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { User } from '../users/user.entity';

@Injectable()
export class CustomersService {
  constructor(
    @InjectRepository(Customer)
    private readonly customersRepository: Repository<Customer>,
  ) {}

  async create(
    createCustomerDto: CreateCustomerDto,
    user: User,
  ): Promise<Customer> {
    const customer = this.customersRepository.create({
      ...createCustomerDto,
      user,
    });
    return this.customersRepository.save(customer);
  }

  async findAll(user: User): Promise<Customer[]> {
    console.log(user);
    return this.customersRepository.find({ where: { user: { id: user.id } } });
  }

  async findOne(id: number, user: User): Promise<Customer> {
    const customer = await this.customersRepository.findOne({
      where: { id, user: { id: user.id } },
    });
    if (!customer) {
      throw new NotFoundException(`Customer with ID "${id}" not found.`);
    }
    return customer;
  }

  async update(
    id: number,
    createCustomerDto: CreateCustomerDto,
    user: User,
  ): Promise<Customer> {
    const customer = await this.findOne(id, user); // This will throw NotFoundException if not found
    Object.assign(customer, createCustomerDto);
    return this.customersRepository.save(customer);
  }

  async remove(id: number, user: User): Promise<void> {
    const customer = await this.findOne(id, user); // This will throw NotFoundException if not found
    await this.customersRepository.remove(customer);
  }
}
