import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Aluno, AlunoService } from '../services/aluno.service';

@Component({
  selector: 'app-aluno-detalhes',
  standalone: false,
  templateUrl: './aluno-detalhes.html',
  styleUrl: './aluno-detalhes.css',
})
export class AlunoDetalhes implements OnInit {
  aluno?: Aluno;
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
        this.carregarAluno(ra);
      }
    });
  }

  carregarAluno(ra: string) {
    this.carregando = true;
    this.erro = '';
    this.alunoService.getAluno(ra).subscribe({
      next: (data) => {
        this.aluno = data;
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
