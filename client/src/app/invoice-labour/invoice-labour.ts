import { Component } from '@angular/core';
import { Footer } from "../footer/footer";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


interface LabourItem {
  labourCode: string;
  labourName: string;
  sacCode: string;
  jobType: string;
  rate: number;
  disPercent: number;
  disAmount: number;
  taxableAmt: number;
  sgstPercent: number;
  sgstAmount: number;
  cgstPercent: number;
  cgstAmount: number;
  totalAmount: number;
}

@Component({
  selector: 'app-invoice-labour',
  imports: [Footer, CommonModule, FormsModule],
  templateUrl: './invoice-labour.html',
  styleUrl: './invoice-labour.css',
})

export class InvoiceLabour {
  labourItems: LabourItem[] = [
    {
      labourCode: '',
      labourName: '',
      sacCode: '998729', // Default SAC for repair services
      jobType: '',
      rate: 0,
      disPercent: 0,
      disAmount: 0,
      taxableAmt: 0,
      sgstPercent: 9,
      sgstAmount: 0,
      cgstPercent: 9,
      cgstAmount: 0,
      totalAmount: 0,
    }
  ];

  addRow() {
    this.labourItems.push({
      labourCode: '',
      labourName: '',
      sacCode: '998729',
      jobType: '',
      rate: 0,
      disPercent: 0,
      disAmount: 0,
      taxableAmt: 0,
      sgstPercent: 9,
      sgstAmount: 0,
      cgstPercent: 9,
      cgstAmount: 0,
      totalAmount: 0,
    });
  }

  removeRow(index: number) {
    if (this.labourItems.length > 1) {
      this.labourItems.splice(index, 1);
    } else {
      // Reset the single row
      this.labourItems[0] = {
        labourCode: '',
        labourName: '',
        sacCode: '998729',
        jobType: '',
        rate: 0,
        disPercent: 0,
        disAmount: 0,
        taxableAmt: 0,
        sgstPercent: 9,
        sgstAmount: 0,
        cgstPercent: 9,
        cgstAmount: 0,
        totalAmount: 0,
      };
    }
  }

  calculateItem(item: LabourItem) {
    // Discount Calculation
    item.disAmount = (item.rate * item.disPercent) / 100;

    // Taxable Amount
    item.taxableAmt = item.rate - item.disAmount;

    // GST Calculation (Default 9% SGST + 9% CGST for labour)
    // If tax percent is editable, use item.sgstPercent, else default is 9
    item.sgstAmount = (item.taxableAmt * item.sgstPercent) / 100;
    item.cgstAmount = (item.taxableAmt * item.cgstPercent) / 100;

    // Total Amount
    item.totalAmount = item.taxableAmt + item.sgstAmount + item.cgstAmount;
  }

  get totalPayable(): number {
    return this.labourItems.reduce((sum, item) => sum + item.totalAmount, 0);
  }

  get totalTaxable(): number {
    return this.labourItems.reduce((sum, item) => sum + item.taxableAmt, 0);
  }

  get totalSGST(): number {
    return this.labourItems.reduce((sum, item) => sum + item.sgstAmount, 0);
  }

  get totalCGST(): number {
    return this.labourItems.reduce((sum, item) => sum + item.cgstAmount, 0);
  }

  get totalDisAmount(): number {
    return this.labourItems.reduce((sum, item) => sum + item.disAmount, 0);
  }
}
