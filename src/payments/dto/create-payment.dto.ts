import { IsDateString, IsEnum, IsNotEmpty, IsNumber } from 'class-validator';
import { PaymentType } from '../payment.entity';
import { ApiProperty } from '@nestjs/swagger';

export class CreatePaymentDto {
  @ApiProperty({ description: 'The amount of the payment', example: 150.00 })
  @IsNumber()
  @IsNotEmpty()
  amount: number;

  @ApiProperty({ description: 'The date of the payment (ISO 8601 format)', example: '2023-10-27T12:00:00Z' })
  @IsDateString()
  @IsNotEmpty()
  paymentDate: string;

  @ApiProperty({ description: 'The type of payment', enum: PaymentType, example: 'BANK_TRANSFER' })
  @IsEnum(PaymentType)
  @IsNotEmpty()
  paymentType: PaymentType;

  @ApiProperty({ description: 'The ID of the invoice this payment is for', example: 1 })
  @IsNumber()
  @IsNotEmpty()
  invoiceId: number;
}
