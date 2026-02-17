import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

export interface CustomerData {
  id: number;
  name: string;
  email: string;
  phone: string;
  vehicleNo: string;
  status: 'Active' | 'Inactive';
  address?: string;
  chassisNo?: string;
  engineNo?: string;
  modelName?: string;
  gstin?: string;
  dateOfSale?: string;
}

@Component({
  selector: 'app-customer',
  imports: [CommonModule, RouterModule],
  templateUrl: './customer.html',
  styleUrl: './customer.css',
})
export class Customer {
  customers = signal<CustomerData[]>([]); // Empty data as requested

  searchTerm = '';

  get filteredCustomers() {
    return this.customers().filter(c =>
      c.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      c.vehicleNo.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  deleteCustomer(id: number) {
    if (confirm('Are you sure you want to delete this customer?')) {
      this.customers.update(customers => customers.filter(c => c.id !== id));
    }
  }

  onSearch(event: Event) {
    this.searchTerm = (event.target as HTMLInputElement).value;
  }
}
