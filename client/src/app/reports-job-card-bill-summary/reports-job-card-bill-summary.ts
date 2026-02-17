import { Component } from '@angular/core';
import { Footer } from "../footer/footer";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-reports-job-card-bill-summary',
  imports: [Footer, CommonModule, FormsModule],
  templateUrl: './reports-job-card-bill-summary.html',
  styleUrl: './reports-job-card-bill-summary.css',
})
export class ReportsJobCardBillSummary {

}
