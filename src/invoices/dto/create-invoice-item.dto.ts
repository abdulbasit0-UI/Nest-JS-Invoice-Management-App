import { IsNotEmpty, IsNumber, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateInvoiceItemDto {
  @ApiProperty({
    description: 'Description of the invoice item',
    example: 'Product A',
  })
  @IsString()
  @IsNotEmpty()
  description: string;

  @ApiProperty({ description: 'Quantity of the item', example: 2 })
  @IsNumber()
  @IsNotEmpty()
  quantity: number;

  @ApiProperty({ description: 'Unit price of the item', example: 25.0 })
  @IsNumber()
  @IsNotEmpty()
  unitPrice: number;

  @ApiProperty({
    description: 'Total price for the item (quantity * unitPrice)',
    example: 50.0,
  })
  @IsNumber()
  @IsNotEmpty()
  total: number;
}
