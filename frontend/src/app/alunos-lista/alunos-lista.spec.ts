import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlunosLista } from './alunos-lista';

describe('AlunosLista', () => {
  let component: AlunosLista;
  let fixture: ComponentFixture<AlunosLista>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [AlunosLista],
    }).compileComponents();

    fixture = TestBed.createComponent(AlunosLista);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
