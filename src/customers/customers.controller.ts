import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req } from '@nestjs/common';
import { CustomersService } from './customers.service';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import type { Request } from 'express';
import { ApiTags, ApiOperation, ApiResponse, ApiBody, ApiParam, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('Customers')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('customers')
export class CustomersController {
  constructor(private readonly customersService: CustomersService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new customer' })
  @ApiResponse({ status: 201, description: 'Customer successfully created.' })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiBody({ type: CreateCustomerDto })
  create(@Body() createCustomerDto: CreateCustomerDto, @Req() req: Request) {
    return this.customersService.create(createCustomerDto, req.user as any);
  }

  @Get()
  @ApiOperation({ summary: 'Get all customers for the authenticated user' })
  @ApiResponse({ status: 200, description: 'Returns an array of customers.' })
  findAll(@Req() req: Request) {
    return this.customersService.findAll(req.user as any);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a customer by ID for the authenticated user' })
  @ApiParam({ name: 'id', description: 'ID of the customer to retrieve' })
  @ApiResponse({ status: 200, description: 'Returns the customer.' })
  @ApiResponse({ status: 404, description: 'Customer not found.' })
  findOne(@Param('id') id: string, @Req() req: Request) {
    return this.customersService.findOne(+id, req.user as any);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a customer by ID for the authenticated user' })
  @ApiParam({ name: 'id', description: 'ID of the customer to update' })
  @ApiBody({ type: CreateCustomerDto })
  @ApiResponse({ status: 200, description: 'Customer successfully updated.' })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 404, description: 'Customer not found.' })
  update(@Param('id') id: string, @Body() createCustomerDto: CreateCustomerDto, @Req() req: Request) {
    return this.customersService.update(+id, createCustomerDto, req.user as any);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a customer by ID for the authenticated user' })
  @ApiParam({ name: 'id', description: 'ID of the customer to delete' })
  @ApiResponse({ status: 200, description: 'Customer successfully deleted.' })
  @ApiResponse({ status: 404, description: 'Customer not found.' })
  remove(@Param('id') id: string, @Req() req: Request) {
    return this.customersService.remove(+id, req.user as any);
  }
}
