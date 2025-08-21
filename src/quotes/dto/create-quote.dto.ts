import { IsDateString, IsEnum, IsNotEmpty, IsNumber, IsOptional, IsString, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { QuoteStatus } from '../quote.entity';
import { CreateQuoteItemDto } from './create-quote-item.dto';
import { ApiProperty } from '@nestjs/swagger';

export class CreateQuoteDto {
  @ApiProperty({ description: 'The unique quote number', example: 'QTE-2023-001' })
  @IsString()
  @IsNotEmpty()
  quoteNumber: string;

  @ApiProperty({ description: 'The date the quote was issued (ISO 8601 format)', example: '2023-10-26T00:00:00Z' })
  @IsDateString()
  @IsNotEmpty()
  issueDate: string;

  @ApiProperty({ description: 'The date the quote expires (ISO 8601 format)', example: '2023-11-26T00:00:00Z' })
  @IsDateString()
  @IsNotEmpty()
  expiryDate: string;

  @ApiProperty({ description: 'The total amount of the quote', example: 750.25 })
  @IsNumber()
  @IsNotEmpty()
  totalAmount: number;

  @ApiProperty({ description: 'The status of the quote', enum: QuoteStatus, example: 'PENDING' })
  @IsEnum(QuoteStatus)
  @IsOptional()
  status: QuoteStatus;

  @ApiProperty({ description: 'The ID of the customer associated with the quote', example: 1 })
  @IsNumber()
  @IsNotEmpty()
  customerId: number;

  @ApiProperty({ description: 'List of quote items', type: [CreateQuoteItemDto] })
  @ValidateNested({ each: true })
  @Type(() => CreateQuoteItemDto)
  items: CreateQuoteItemDto[];
}
