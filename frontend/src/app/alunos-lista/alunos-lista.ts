import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Aluno, AlunoService } from '../services/aluno.service';

@Component({
  selector: 'app-alunos-lista',
  standalone: false,
  templateUrl: './alunos-lista.html',
  styleUrl: './alunos-lista.css',
})
export class AlunosLista implements OnInit {
  alunos: Aluno[] = [];
  carregando = false;
  erro = '';

  constructor(
    private alunoService: AlunoService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.carregarAlunos();
  }

  carregarAlunos() {
    this.carregando = true;
    this.erro = '';
    this.alunoService.getAlunos().subscribe({
      next: (data) => {
        this.alunos = data || [];
        this.carregando = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.erro = err?.error?.error || err.message || 'Erro desconhecido';
        this.carregando = false;
        this.cdr.detectChanges();
      },
    });
  }
}
