import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Aluno, AlunoService, Disciplina } from '../services/aluno.service';

@Component({
  selector: 'app-aluno-disciplinas',
  standalone: false,
  templateUrl: './aluno-disciplinas.html',
  styleUrl: './aluno-disciplinas.css',
})
export class AlunoDisciplinas implements OnInit {
  aluno?: Aluno;
  disciplinas: Disciplina[] = [];
  carregando = false;
  erro = '';

  constructor(
    private route: ActivatedRoute,
    private alunoService: AlunoService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe((paramMap) => {
      const ra = paramMap.get('ra');
      if (ra) {
        this.carregarDisciplinas(ra);
      }
    });
  }

  carregarDisciplinas(ra: string) {
    this.carregando = true;
    this.erro = '';

    this.alunoService.getDisciplinas(ra).subscribe({
      next: (data) => {
        this.disciplinas = data || [];
        this.carregando = false;
        this.cdr.detectChanges();

        this.alunoService.getAluno(ra).subscribe({
          next: (a) => {
            this.aluno = a;
            this.cdr.detectChanges();
          },
          error: () => {
            this.cdr.detectChanges();
          },
        });
      },
      error: (err) => {
        this.erro = err?.error?.error || err.message || 'Erro desconhecido';
        this.carregando = false;
        this.cdr.detectChanges();
      },
    });
  }
}
