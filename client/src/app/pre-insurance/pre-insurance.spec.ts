import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreInsurance } from './pre-insurance';

describe('PreInsurance', () => {
  let component: PreInsurance;
  let fixture: ComponentFixture<PreInsurance>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PreInsurance]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PreInsurance);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
