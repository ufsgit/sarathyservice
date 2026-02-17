import { Component } from '@angular/core';
import { Footer } from "../footer/footer";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


interface InsuranceItem {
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
  selector: 'app-invoice-insurance',
  imports: [Footer, CommonModule, FormsModule],
  templateUrl: './invoice-insurance.html',
  styleUrl: './invoice-insurance.css',
})

export class InvoiceInsurance {
  insuranceItems: InsuranceItem[] = [
    {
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
    }
  ];

  addRow() {
    this.insuranceItems.push({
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
    if (this.insuranceItems.length > 1) {
      this.insuranceItems.splice(index, 1);
    } else {
      this.insuranceItems[0] = {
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

  calculateItem(item: InsuranceItem) {
    item.disAmount = (item.rate * item.disPercent) / 100;
    item.taxableAmt = item.rate - item.disAmount;
    item.sgstAmount = (item.taxableAmt * item.sgstPercent) / 100;
    item.cgstAmount = (item.taxableAmt * item.cgstPercent) / 100;
    item.totalAmount = item.taxableAmt + item.sgstAmount + item.cgstAmount;
  }

  get totalPayable(): number {
    return this.insuranceItems.reduce((sum, item) => sum + item.totalAmount, 0);
  }

  get totalTaxable(): number {
    return this.insuranceItems.reduce((sum, item) => sum + item.taxableAmt, 0);
  }

  get totalSGST(): number {
    return this.insuranceItems.reduce((sum, item) => sum + item.sgstAmount, 0);
  }

  get totalCGST(): number {
    return this.insuranceItems.reduce((sum, item) => sum + item.cgstAmount, 0);
  }

  get totalDisAmount(): number {
    return this.insuranceItems.reduce((sum, item) => sum + item.disAmount, 0);
  }
}
