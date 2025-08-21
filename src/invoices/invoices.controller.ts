import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards, Req, Res } from '@nestjs/common';
import { InvoicesService } from './invoices.service';
import { CreateInvoiceDto } from './dto/create-invoice.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import type { Request, Response } from 'express';
import { PdfService } from '../pdf/pdf.service';
import { ApiTags, ApiOperation, ApiResponse, ApiBody, ApiParam, ApiBearerAuth } from '@nestjs/swagger';

@ApiTags('Invoices')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('invoices')
export class InvoicesController {
  constructor(
    private readonly invoicesService: InvoicesService,
    private readonly pdfService: PdfService,
  ) {}

  @Post()
  @ApiOperation({ summary: 'Create a new invoice' })
  @ApiResponse({ status: 201, description: 'Invoice successfully created.' })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiBody({ type: CreateInvoiceDto })
  create(@Body() createInvoiceDto: CreateInvoiceDto, @Req() req: Request) {
    return this.invoicesService.create(createInvoiceDto, req.user as any);
  }

  @Get()
  @ApiOperation({ summary: 'Get all invoices for the authenticated user' })
  @ApiResponse({ status: 200, description: 'Returns an array of invoices.' })
  findAll(@Req() req: Request) {
    return this.invoicesService.findAll(req.user as any);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get an invoice by ID for the authenticated user' })
  @ApiParam({ name: 'id', description: 'ID of the invoice to retrieve' })
  @ApiResponse({ status: 200, description: 'Returns the invoice.' })
  @ApiResponse({ status: 404, description: 'Invoice not found.' })
  findOne(@Param('id') id: string, @Req() req: Request) {
    return this.invoicesService.findOne(+id, req.user as any);
  }

  @Get(':id/pdf')
  @ApiOperation({ summary: 'Generate PDF for an invoice by ID' })
  @ApiParam({ name: 'id', description: 'ID of the invoice to generate PDF for' })
  @ApiResponse({ status: 200, description: 'Returns the invoice PDF.' })
  @ApiResponse({ status: 404, description: 'Invoice not found.' })
  async generatePdf(
    @Param('id') id: string,
    @Req() req: Request,
    @Res() res: Response,
  ) {
    const invoice = await this.invoicesService.findOne(+id, req.user as any);
    if (!invoice) {
      return res.status(404).send('Invoice not found');
    }
    const pdfBuffer = await this.pdfService.generateInvoicePdf(invoice);

    res.set({
      'Content-Type': 'application/pdf',
      'Content-Disposition': `attachment; filename=invoice-${invoice.invoiceNumber}.pdf`,
      'Content-Length': pdfBuffer.length,
    });

    res.end(pdfBuffer);
  }

  @Patch(':id')
  @ApiOperation({ summary: 'Update an invoice by ID for the authenticated user' })
  @ApiParam({ name: 'id', description: 'ID of the invoice to update' })
  @ApiBody({ type: CreateInvoiceDto })
  @ApiResponse({ status: 200, description: 'Invoice successfully updated.' })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 404, description: 'Invoice not found.' })
  update(
    @Param('id') id: string,
    @Body() createInvoiceDto: CreateInvoiceDto,
    @Req() req: Request,
  ) {
    return this.invoicesService.update(+id, createInvoiceDto, req.user as any);
  }

  @Delete(':id')
  @ApiOperation({ summary: 'Delete an invoice by ID for the authenticated user' })
  @ApiParam({ name: 'id', description: 'ID of the invoice to delete' })
  @ApiResponse({ status: 200, description: 'Invoice successfully deleted.' })
  @ApiResponse({ status: 404, description: 'Invoice not found.' })
  remove(@Param('id') id: string, @Req() req: Request) {
    return this.invoicesService.remove(+id, req.user as any);
  }
}
