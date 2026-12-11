import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Poubelles } from './poubelles';

describe('Poubelles', () => {
  let component: Poubelles;
  let fixture: ComponentFixture<Poubelles>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Poubelles]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Poubelles);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
