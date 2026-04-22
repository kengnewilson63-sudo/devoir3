import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OutputSignal } from './output-signal';

describe('OutputSignal', () => {
  let component: OutputSignal;
  let fixture: ComponentFixture<OutputSignal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OutputSignal],
    }).compileComponents();

    fixture = TestBed.createComponent(OutputSignal);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
