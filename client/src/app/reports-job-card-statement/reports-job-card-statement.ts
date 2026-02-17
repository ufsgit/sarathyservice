import { Component } from '@angular/core';
import { Footer } from "../footer/footer";
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-reports-job-card-statement',
  imports: [Footer, CommonModule, FormsModule],
  templateUrl: './reports-job-card-statement.html',
  styleUrl: './reports-job-card-statement.css',
})
export class ReportsJobCardStatement {

}
