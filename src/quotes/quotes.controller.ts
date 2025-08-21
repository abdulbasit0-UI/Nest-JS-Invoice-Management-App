import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req } from '@nestjs/common';
import { QuotesService } from './quotes.service';
import { CreateQuoteDto } from './dto/create-quote.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import type { Request } from 'express';
import { ApiTags, ApiOperation, ApiResponse, ApiBody, ApiParam, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('Quotes')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('quotes')
export class QuotesController {
  constructor(private readonly quotesService: QuotesService) {}

  @Post()
  @ApiOperation({ summary: 'Create a new quote' })
  @ApiResponse({ status: 201, description: 'Quote successfully created.' })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiBody({ type: CreateQuoteDto })
  create(@Body() createQuoteDto: CreateQuoteDto, @Req() req: Request) {
    return this.quotesService.create(createQuoteDto, req.user as any);
  }

  @Get()
  @ApiOperation({ summary: 'Get all quotes for the authenticated user' })
  @ApiResponse({ status: 200, description: 'Returns an array of quotes.' })
  findAll(@Req() req: Request) {
    return this.quotesService.findAll(req.user as any);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get a quote by ID for the authenticated user' })
  @ApiParam({ name: 'id', description: 'ID of the quote to retrieve' })
  @ApiResponse({ status: 200, description: 'Returns the quote.' })
  @ApiResponse({ status: 404, description: 'Quote not found.' })
  findOne(@Param('id') id: string, @Req() req: Request) {
    return this.quotesService.findOne(+id, req.user as any);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update a quote by ID for the authenticated user' })
  @ApiParam({ name: 'id', description: 'ID of the quote to update' })
  @ApiBody({ type: CreateQuoteDto })
  @ApiResponse({ status: 200, description: 'Quote successfully updated.' })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 404, description: 'Quote not found.' })
  update(@Param('id') id: string, @Body() createQuoteDto: CreateQuoteDto, @Req() req: Request) {
    return this.quotesService.update(+id, createQuoteDto, req.user as any);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete a quote by ID for the authenticated user' })
  @ApiParam({ name: 'id', description: 'ID of the quote to delete' })
  @ApiResponse({ status: 200, description: 'Quote successfully deleted.' })
  @ApiResponse({ status: 404, description: 'Quote not found.' })
  remove(@Param('id') id: string, @Req() req: Request) {
    return this.quotesService.remove(+id, req.user as any);
  }
}
