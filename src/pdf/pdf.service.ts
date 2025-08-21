import { Injectable } from '@nestjs/common';
import PDFDocument from 'pdfkit';
import { Invoice } from '../invoices/invoice.entity';

@Injectable()
export class PdfService {
  async generateInvoicePdf(invoice: Invoice): Promise<Buffer> {
    const pdfBuffer: Buffer = await new Promise((resolve) => {
      const doc = new PDFDocument({ size: 'A4', margin: 50 });

      this.generateHeader(doc);
      this.generateCustomerInformation(doc, invoice);
      this.generateInvoiceTable(doc, invoice);
      this.generateFooter(doc);

      doc.end();

      const buffer = [];
      doc.on('data', buffer.push.bind(buffer));
      doc.on('end', () => {
        const data = Buffer.concat(buffer);
        resolve(data);
      });
    });

    return pdfBuffer;
  }

  private generateHeader(doc: PDFKit.PDFDocument) {
    doc
      .image('logo.png', 50, 45, { width: 50 })
      .fillColor('#444444')
      .fontSize(20)
      .text('ACME Inc.', 110, 57)
      .fontSize(10)
      .text('123 Main Street', 200, 65, { align: 'right' })
      .text('New York, NY, 10025', 200, 80, { align: 'right' })
      .moveDown();
  }

  private generateCustomerInformation(
    doc: PDFKit.PDFDocument,
    invoice: Invoice,
  ) {
    doc.fillColor('#444444').fontSize(20).text('Invoice', 50, 160);

    this.generateHr(doc, 185);

    const customerInformationTop = 200;

    doc
      .fontSize(10)
      .text('Invoice Number:', 50, customerInformationTop)
      .font('Helvetica-Bold')
      .text(invoice.invoiceNumber, 150, customerInformationTop)
      .font('Helvetica')
      .text('Issue Date:', 50, customerInformationTop + 15)
      .text(invoice.issueDate.toDateString(), 150, customerInformationTop + 15)
      .text('Due Date:', 50, customerInformationTop + 30)
      .text(invoice.dueDate.toDateString(), 150, customerInformationTop + 30)

      .font('Helvetica-Bold')
      .text(invoice.customer.name, 300, customerInformationTop)
      .font('Helvetica')
      .text(invoice.customer.address, 300, customerInformationTop + 15)
      .text(
        `${invoice.customer.email}, ${invoice.customer.phone}`,
        300,
        customerInformationTop + 30,
      )
      .moveDown();

    this.generateHr(doc, 252);
  }

  private generateInvoiceTable(doc: PDFKit.PDFDocument, invoice: Invoice) {
    let i;
    const invoiceTableTop = 330;

    doc.font('Helvetica-Bold');
    this.generateTableRow(
      doc,
      invoiceTableTop,
      'Item',
      'Unit Cost',
      'Quantity',
      'Line Total',
    );
    this.generateHr(doc, invoiceTableTop + 20);
    doc.font('Helvetica');

    for (i = 0; i < invoice.items.length; i++) {
      const item = invoice.items[i];
      const position = invoiceTableTop + (i + 1) * 30;
      this.generateTableRow(
        doc,
        position,
        item.description,
        item.unitPrice.toString(),
        item.quantity.toString(),
        item.total.toString(),
      );

      this.generateHr(doc, position + 20);
    }

    const subtotalPosition = invoiceTableTop + (i + 1) * 30;
    this.generateTableRow(
      doc,
      subtotalPosition,
      '',
      '',
      'Subtotal',
      invoice.totalAmount.toString(),
    );
  }

  private generateFooter(doc: PDFKit.PDFDocument) {
    doc
      .fontSize(10)
      .text(
        'Payment is due within 15 days. Thank you for your business.',
        50,
        780,
        { align: 'center', width: 500 },
      );
  }

  private generateTableRow(
    doc: PDFKit.PDFDocument,
    y: number,
    item: string,
    unitCost: string,
    quantity: string,
    lineTotal: string,
  ) {
    doc
      .fontSize(10)
      .text(item, 50, y)
      .text(unitCost, 280, y, { width: 90, align: 'right' })
      .text(quantity, 370, y, { width: 90, align: 'right' })
      .text(lineTotal, 0, y, { align: 'right' });
  }

  private generateHr(doc: PDFKit.PDFDocument, y: number) {
    doc
      .strokeColor('#aaaaaa')
      .lineWidth(1)
      .moveTo(50, y)
      .lineTo(550, y)
      .stroke();
  }
}
