import { IsDateString, IsNotEmpty, IsNumber, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateExpenseDto {
  @ApiProperty({ description: 'The name of the expense', example: 'Office Supplies' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ description: 'The amount of the expense', example: 100.50 })
  @IsNumber()
  @IsNotEmpty()
  amount: number;

  @ApiProperty({ description: 'The date of the expense (ISO 8601 format)', example: '2023-10-27T10:00:00Z' })
  @IsDateString()
  @IsNotEmpty()
  date: string;
}
