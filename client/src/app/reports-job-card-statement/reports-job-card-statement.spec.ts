import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportsJobCardStatement } from './reports-job-card-statement';

describe('ReportsJobCardStatement', () => {
  let component: ReportsJobCardStatement;
  let fixture: ComponentFixture<ReportsJobCardStatement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReportsJobCardStatement]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReportsJobCardStatement);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
