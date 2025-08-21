import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Expense } from './expense.entity';
import { CreateExpenseDto } from './dto/create-expense.dto';
import { User } from '../users/user.entity';

@Injectable()
export class ExpensesService {
  constructor(
    @InjectRepository(Expense)
    private readonly expensesRepository: Repository<Expense>,
  ) {}

  async create(
    createExpenseDto: CreateExpenseDto,
    user: User,
  ): Promise<Expense> {
    const expense = this.expensesRepository.create({
      ...createExpenseDto,
      user,
    });
    return this.expensesRepository.save(expense);
  }

  async findAll(user: User): Promise<Expense[]> {
    return this.expensesRepository.find({ where: { user } });
  }

  async findOne(id: number, user: User): Promise<Expense> {
    const expense = await this.expensesRepository.findOne({ where: { id, user } });
    if (!expense) {
      throw new NotFoundException(`Expense with ID "${id}" not found.`);
    }
    return expense;
  }

  async update(
    id: number,
    createExpenseDto: CreateExpenseDto,
    user: User,
  ): Promise<Expense> {
    const expense = await this.findOne(id, user); // This will throw NotFoundException if not found
    Object.assign(expense, createExpenseDto);
    return this.expensesRepository.save(expense);
  }

  async remove(id: number, user: User): Promise<void> {
    const expense = await this.findOne(id, user); // This will throw NotFoundException if not found
    await this.expensesRepository.remove(expense);
  }
}
