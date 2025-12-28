import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Ipex } from './ipex';

describe('Ipex', () => {
  let component: Ipex;
  let fixture: ComponentFixture<Ipex>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Ipex]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Ipex);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
