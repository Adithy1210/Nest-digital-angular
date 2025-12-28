import { ComponentFixture, TestBed } from '@angular/core/testing';

import { De } from './de';

describe('De', () => {
  let component: De;
  let fixture: ComponentFixture<De>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [De]
    })
    .compileComponents();

    fixture = TestBed.createComponent(De);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
