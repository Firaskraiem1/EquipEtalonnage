import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CercleChartsComponent } from './cercle-charts.component';

describe('CercleChartsComponent', () => {
  let component: CercleChartsComponent;
  let fixture: ComponentFixture<CercleChartsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CercleChartsComponent]
    });
    fixture = TestBed.createComponent(CercleChartsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
