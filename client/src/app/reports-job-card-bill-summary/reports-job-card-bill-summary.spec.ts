import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportsJobCardBillSummary } from './reports-job-card-bill-summary';

describe('ReportsJobCardBillSummary', () => {
  let component: ReportsJobCardBillSummary;
  let fixture: ComponentFixture<ReportsJobCardBillSummary>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReportsJobCardBillSummary]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReportsJobCardBillSummary);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
