import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PreLabour } from './pre-labour';

describe('PreLabour', () => {
  let component: PreLabour;
  let fixture: ComponentFixture<PreLabour>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PreLabour]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PreLabour);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
