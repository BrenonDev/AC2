import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Aluno, AlunoService } from '../services/aluno.service';

@Component({
  selector: 'app-aluno-editar',
  standalone: false,
  templateUrl: './aluno-editar.html',
  styleUrl: './aluno-editar.css',
})
export class AlunoEditar implements OnInit {
  aluno: Aluno = {
    ra: '',
    nome: '',
    disciplinas: [],
  };

  salvando = false;
  sucesso = '';
  erro = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private alunoService: AlunoService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.route.paramMap.subscribe((paramMap) => {
      const ra = paramMap.get('ra');
      if (ra) {
        this.carregarAluno(ra);
      }
    });
  }

  carregarAluno(ra: string) {
    this.erro = '';
    this.alunoService.getAluno(ra).subscribe({
      next: (data) => {
        this.aluno = data || this.aluno;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.erro = err?.error?.error || err.message || 'Erro desconhecido';
        this.cdr.detectChanges();
      },
    });
  }

  adicionarDisciplina() {
    this.aluno.disciplinas = this.aluno.disciplinas || [];
    this.aluno.disciplinas.push({ codigo: '', nome: '', professor: '' });
  }

  removerDisciplina(index: number) {
    if (!this.aluno.disciplinas) return;
    this.aluno.disciplinas.splice(index, 1);
  }

  salvarAluno() {
    if (!this.aluno?.ra) {
      this.erro = 'RA inválido';
      return;
    }

    this.salvando = true;
    this.sucesso = '';
    this.erro = '';

    this.alunoService.updateAluno(this.aluno.ra, this.aluno).subscribe({
      next: (data) => {
        this.sucesso = 'Dados atualizados com sucesso.';
        this.salvando = false;
        this.cdr.detectChanges();
        // navegar de volta para detalhes
        this.router.navigate(['/alunos', this.aluno.ra]);
      },
      error: (err) => {
        this.erro = err?.error?.error || err.message || 'Erro desconhecido';
        this.salvando = false;
        this.cdr.detectChanges();
      },
    });
  }
}
