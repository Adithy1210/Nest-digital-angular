import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Cyb } from './cyb';

describe('Cyb', () => {
  let component: Cyb;
  let fixture: ComponentFixture<Cyb>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Cyb]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Cyb);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
