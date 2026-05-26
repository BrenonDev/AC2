import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AlunosLista } from './alunos-lista/alunos-lista';
import { AlunoDetalhes } from './aluno-detalhes/aluno-detalhes';
import { AlunoDisciplinas } from './aluno-disciplinas/aluno-disciplinas';
import { AlunoEditar } from './aluno-editar/aluno-editar';
import { PaginaNaoEncontrada } from './pagina-nao-encontrada/pagina-nao-encontrada';

const routes: Routes = [
  { path: '', component: AlunosLista },
  { path: 'alunos', component: AlunosLista },
  { path: 'alunos/:ra', component: AlunoDetalhes },
  { path: 'alunos/:ra/disciplinas', component: AlunoDisciplinas },
  { path: 'alunos/:ra/editar', component: AlunoEditar },
  { path: '**', component: PaginaNaoEncontrada }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
