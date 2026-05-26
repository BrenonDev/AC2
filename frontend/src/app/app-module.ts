import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { HttpClientModule } from '@angular/common/http';
import { FormsModule } from '@angular/forms';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Menu } from './menu/menu';
import { AlunosLista } from './alunos-lista/alunos-lista';
import { AlunoDetalhes } from './aluno-detalhes/aluno-detalhes';
import { AlunoDisciplinas } from './aluno-disciplinas/aluno-disciplinas';
import { AlunoEditar } from './aluno-editar/aluno-editar';
import { PaginaNaoEncontrada } from './pagina-nao-encontrada/pagina-nao-encontrada';

@NgModule({
  declarations: [
    App,
    Menu,
    AlunosLista,
    AlunoDetalhes,
    AlunoDisciplinas,
    AlunoEditar,
    PaginaNaoEncontrada,
  ],
  imports: [BrowserModule, AppRoutingModule, HttpClientModule, FormsModule],
  providers: [provideBrowserGlobalErrorListeners()],
  bootstrap: [App],
})
export class AppModule {}
