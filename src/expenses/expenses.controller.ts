import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req } from '@nestjs/common';
import { ExpensesService } from './expenses.service';
import { CreateExpenseDto } from './dto/create-expense.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import type { Request } from 'express';
import { ApiTags, ApiOperation, ApiResponse, ApiBody, ApiParam, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('Expenses')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('expenses')
export class ExpensesController {
  constructor(private readonly expensesService: ExpensesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new expense' })
  @ApiResponse({ status: 201, description: 'Expense successfully created.' })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiBody({ type: CreateExpenseDto })
  create(@Body() createExpenseDto: CreateExpenseDto, @Req() req: Request) {
    return this.expensesService.create(createExpenseDto, req.user as any);
  }

  @Get()
  @ApiOperation({ summary: 'Get all expenses for the authenticated user' })
  @ApiResponse({ status: 200, description: 'Returns an array of expenses.' })
  findAll(@Req() req: Request) {
    return this.expensesService.findAll(req.user as any);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get an expense by ID for the authenticated user' })
  @ApiParam({ name: 'id', description: 'ID of the expense to retrieve' })
  @ApiResponse({ status: 200, description: 'Returns the expense.' })
  @ApiResponse({ status: 404, description: 'Expense not found.' })
  findOne(@Param('id') id: string, @Req() req: Request) {
    return this.expensesService.findOne(+id, req.user as any);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update an expense by ID for the authenticated user' })
  @ApiParam({ name: 'id', description: 'ID of the expense to update' })
  @ApiBody({ type: CreateExpenseDto })
  @ApiResponse({ status: 200, description: 'Expense successfully updated.' })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 404, description: 'Expense not found.' })
  update(@Param('id') id: string, @Body() createExpenseDto: CreateExpenseDto, @Req() req: Request) {
    return this.expensesService.update(+id, createExpenseDto, req.user as any);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete an expense by ID for the authenticated user' })
  @ApiParam({ name: 'id', description: 'ID of the expense to delete' })
  @ApiResponse({ status: 200, description: 'Expense successfully deleted.' })
  @ApiResponse({ status: 404, description: 'Expense not found.' })
  remove(@Param('id') id: string, @Req() req: Request) {
    return this.expensesService.remove(+id, req.user as any);
  }
}
