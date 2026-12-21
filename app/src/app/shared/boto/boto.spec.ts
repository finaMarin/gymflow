import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Boto } from './boto';

describe('Boto', () => {
  let component: Boto;
  let fixture: ComponentFixture<Boto>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Boto],
    }).compileComponents();

    fixture = TestBed.createComponent(Boto);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
