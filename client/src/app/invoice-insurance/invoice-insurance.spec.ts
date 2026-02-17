import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InvoiceInsurance } from './invoice-insurance';

describe('InvoiceInsurance', () => {
  let component: InvoiceInsurance;
  let fixture: ComponentFixture<InvoiceInsurance>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InvoiceInsurance]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InvoiceInsurance);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
