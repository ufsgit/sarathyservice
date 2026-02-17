import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-add-customer',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './add-customer.html',
  styleUrl: './add-customer.css'
})
export class AddCustomer {
  addCustomerForm: FormGroup;
  submitted = false;

  constructor(private fb: FormBuilder, private router: Router) {
    this.addCustomerForm = this.fb.group({
      customerName: ['', Validators.required],
      address: ['', Validators.required],
      registrationNumber: ['', Validators.required],
      chassisNo: ['', Validators.required],
      modelName: ['', Validators.required], // Select dropdown
      gstinNumber: [''],
      engineNo: ['', Validators.required],
      contactNo: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      dateOfSale: ['', Validators.required],
      emailId: ['', [Validators.required, Validators.email]]
    });
  }

  get f() { return this.addCustomerForm.controls; }

  onSubmit() {
    this.submitted = true;

    if (this.addCustomerForm.invalid) {
      return;
    }

    console.log('Customer Data:', this.addCustomerForm.value);
    // Simulate API call and redirect
    alert('Customer Added Successfully!');
    this.router.navigate(['/customer']);
  }

  onCancel() {
    this.router.navigate(['/customer']);
  }
}
