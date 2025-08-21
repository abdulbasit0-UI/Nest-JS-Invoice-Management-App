import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { CreatePaymentDto } from './dto/create-payment.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import type { Request } from 'express';
import { ApiTags, ApiOperation, ApiResponse, ApiBody, ApiParam, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('Payments')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('payments')
export class PaymentsController {
  constructor(private readonly paymentsService: PaymentsService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new payment' })
  @ApiResponse({ status: 201, description: 'Payment successfully created.' })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiBody({ type: CreatePaymentDto })
  create(@Body() createPaymentDto: CreatePaymentDto, @Req() req: Request) {
    return this.paymentsService.create(createPaymentDto, req.user as any);
  }

  @Get()
  @ApiOperation({ summary: 'Get all payments for the authenticated user' })
  @ApiResponse({ status: 200, description: 'Returns an array of payments.' })
  findAll(@Req() req: Request) {
    return this.paymentsService.findAll(req.user as any);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a payment by ID for the authenticated user' })
  @ApiParam({ name: 'id', description: 'ID of the payment to retrieve' })
  @ApiResponse({ status: 200, description: 'Returns the payment.' })
  @ApiResponse({ status: 404, description: 'Payment not found.' })
  findOne(@Param('id') id: string, @Req() req: Request) {
    return this.paymentsService.findOne(+id, req.user as any);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a payment by ID for the authenticated user' })
  @ApiParam({ name: 'id', description: 'ID of the payment to update' })
  @ApiBody({ type: CreatePaymentDto })
  @ApiResponse({ status: 200, description: 'Payment successfully updated.' })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 404, description: 'Payment not found.' })
  update(@Param('id') id: string, @Body() createPaymentDto: CreatePaymentDto, @Req() req: Request) {
    return this.paymentsService.update(+id, createPaymentDto, req.user as any);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a payment by ID for the authenticated user' })
  @ApiParam({ name: 'id', description: 'ID of the payment to delete' })
  @ApiResponse({ status: 200, description: 'Payment successfully deleted.' })
  @ApiResponse({ status: 404, description: 'Payment not found.' })
  remove(@Param('id') id: string, @Req() req: Request) {
    return this.paymentsService.remove(+id, req.user as any);
  }
}
