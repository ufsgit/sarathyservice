import { Component } from '@angular/core';
import { Footer } from "../footer/footer";
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [Footer, CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  totalCustomers = 1250;
  totalInvoices = 45;
  insuranceCount = 12;

  recentInsuranceInvoices = [
    {
      id: 'INS-2024-001',
      customer: 'Rajesh Kumar',
      vehicle: 'KTM Duke 390',
      company: 'Bajaj Allianz',
      amount: 15400,
      status: 'Approved',
      date: '2024-02-14'
    },
    {
      id: 'INS-2024-002',
      customer: 'Amit Singh',
      vehicle: 'KTM RC 200',
      company: 'ICICI Lombard',
      amount: 8500,
      status: 'Processing',
      date: '2024-02-13'
    },
    {
      id: 'INS-2024-003',
      customer: 'Priya Sharma',
      vehicle: 'KTM Adventure 390',
      company: 'HDFC Ergo',
      amount: 22000,
      status: 'Pending',
      date: '2024-02-12'
    },
    {
      id: 'INS-2024-004',
      customer: 'Arun Vijay',
      vehicle: 'KTM Duke 250',
      company: 'TATA AIG',
      amount: 5600,
      status: 'Rejected',
      date: '2024-02-10'
    }
  ];
}
