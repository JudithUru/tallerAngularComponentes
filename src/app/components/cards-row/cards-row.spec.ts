import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardsRow } from './cards-row';

describe('CardsRow', () => {
  let component: CardsRow;
  let fixture: ComponentFixture<CardsRow>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CardsRow]
    })
    .compileComponents();

    fixture = TestBed.createComponent(CardsRow);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
