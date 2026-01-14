import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AppconfigurationComponent } from './appconfiguration.component';

describe('AppconfigurationComponent', () => {
  let component: AppconfigurationComponent;
  let fixture: ComponentFixture<AppconfigurationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppconfigurationComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(AppconfigurationComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
