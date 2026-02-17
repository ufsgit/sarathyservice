import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InvoiceLabour } from './invoice-labour';

describe('InvoiceLabour', () => {
  let component: InvoiceLabour;
  let fixture: ComponentFixture<InvoiceLabour>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InvoiceLabour]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InvoiceLabour);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
