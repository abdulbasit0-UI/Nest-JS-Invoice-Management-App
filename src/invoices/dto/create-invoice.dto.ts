import {
  IsDateString,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';
import { Type } from 'class-transformer';
import { InvoiceStatus } from '../invoice.entity';
import { CreateInvoiceItemDto } from './create-invoice-item.dto';
import { ApiProperty } from '@nestjs/swagger';

export class CreateInvoiceDto {
  @ApiProperty({
    description: 'The unique invoice number',
    example: 'INV-2023-001',
  })
  @IsString()
  @IsNotEmpty()
  invoiceNumber: string;

  @ApiProperty({
    description: 'The date the invoice was issued (ISO 8601 format)',
    example: '2023-10-26T00:00:00Z',
  })
  @IsDateString()
  @IsNotEmpty()
  issueDate: string;

  @ApiProperty({
    description: 'The date the invoice is due (ISO 8601 format)',
    example: '2023-11-26T00:00:00Z',
  })
  @IsDateString()
  @IsNotEmpty()
  dueDate: string;

  @ApiProperty({
    description: 'The total amount of the invoice',
    example: 500.75,
  })
  @IsNumber()
  @IsNotEmpty()
  totalAmount: number;

  @ApiProperty({
    description: 'The status of the invoice',
    enum: InvoiceStatus,
    example: 'PENDING',
  })
  @IsEnum(InvoiceStatus)
  @IsOptional()
  status: InvoiceStatus;

  @ApiProperty({
    description: 'The ID of the customer associated with the invoice',
    example: 1,
  })
  @IsNumber()
  @IsNotEmpty()
  customerId: number;

  @ApiProperty({
    description: 'List of invoice items',
    type: [CreateInvoiceItemDto],
  })
  @ValidateNested({ each: true })
  @Type(() => CreateInvoiceItemDto)
  items: CreateInvoiceItemDto[];
}
