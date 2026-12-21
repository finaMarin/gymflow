import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Classe } from '../../models/classe';
import { TargetaClasse } from './targeta-classe';

const spinning: Classe = { id: '1', nom: 'Spinning', dia: 'Dimarts', hora: '19:00', sala: 'Sala 2', places: 20, ocupades: 17 };

describe('TargetaClasse', () => {
  let fixture: ComponentFixture<TargetaClasse>;
  let html: HTMLElement;

  beforeEach(async () => {
    await TestBed.configureTestingModule({ imports: [TargetaClasse] }).compileComponents();
    fixture = TestBed.createComponent(TargetaClasse);
    fixture.componentRef.setInput('classe', spinning); // l'input és obligatori
    await fixture.whenStable();
    html = fixture.nativeElement as HTMLElement;
  });

  it('mostra el nom i les places lliures', () => {
    expect(html.textContent).toContain('Spinning');
    expect(html.textContent).toContain('3 places lliures');
  });

  it('mostra «Classe plena» i desactiva el botó quan no queden places', async () => {
    fixture.componentRef.setInput('classe', { ...spinning, ocupades: 20 });
    await fixture.whenStable();
    expect(html.textContent).toContain('Classe plena');
    expect(html.querySelector('button')?.disabled).toBe(true);
  });
});
