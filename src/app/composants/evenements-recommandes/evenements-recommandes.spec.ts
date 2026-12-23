import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EvenementsRecommandes } from './evenements-recommandes';

describe('EvenementsRecommandes', () => {
  let component: EvenementsRecommandes;
  let fixture: ComponentFixture<EvenementsRecommandes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EvenementsRecommandes],
    }).compileComponents();

    fixture = TestBed.createComponent(EvenementsRecommandes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
