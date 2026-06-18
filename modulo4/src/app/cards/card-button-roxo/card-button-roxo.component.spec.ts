import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CardButtonRoxoComponent } from './card-button-roxo.component';

describe('CardButtonRoxoComponent', () => {
  let component: CardButtonRoxoComponent;
  let fixture: ComponentFixture<CardButtonRoxoComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CardButtonRoxoComponent]
    });
    fixture = TestBed.createComponent(CardButtonRoxoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
