import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Quote } from './quote.entity';
import { CreateQuoteDto } from './dto/create-quote.dto';
import { User } from '../users/user.entity';
import { Customer } from '../customers/customer.entity';

@Injectable()
export class QuotesService {
  constructor(
    @InjectRepository(Quote)
    private readonly quotesRepository: Repository<Quote>,
  ) {}

  async create(createQuoteDto: CreateQuoteDto, user: User): Promise<Quote> {
    const customer = new Customer();
    customer.id = createQuoteDto.customerId;

    const quote = this.quotesRepository.create({
      ...createQuoteDto,
      user,
      customer,
    });
    return this.quotesRepository.save(quote);
  }

  async findAll(user: User): Promise<Quote[]> {
    return this.quotesRepository.find({
      where: { user },
      relations: ['customer', 'items'],
    });
  }

  async findOne(id: number, user: User): Promise<Quote> {
    const quote = await this.quotesRepository.findOne({
      where: { id, user },
      relations: ['customer', 'items'],
    });
    if (!quote) {
      throw new NotFoundException(`Quote with ID "${id}" not found.`);
    }
    return quote;
  }

  async update(
    id: number,
    createQuoteDto: CreateQuoteDto,
    user: User,
  ): Promise<Quote> {
    const quote = await this.findOne(id, user); // This will throw NotFoundException if not found
    const customer = new Customer();
    customer.id = createQuoteDto.customerId;

    Object.assign(quote, { ...createQuoteDto, customer });
    return this.quotesRepository.save(quote);
  }

  async remove(id: number, user: User): Promise<void> {
    const quote = await this.findOne(id, user); // This will throw NotFoundException if not found
    await this.quotesRepository.remove(quote);
  }
}
