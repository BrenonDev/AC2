import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Disciplina {
  codigo: string;
  nome: string;
  professor: string;
}

export interface Aluno {
  _id?: string;
  ra: string;
  nome: string;
  disciplinas: Disciplina[];
}

@Injectable({ providedIn: 'root' })
export class AlunoService {
  private baseUrl = 'http://localhost:3000/alunos';

  constructor(private http: HttpClient) {}

  getAlunos(): Observable<Aluno[]> {
    return this.http.get<Aluno[]>(this.baseUrl);
  }

  getAluno(ra: string): Observable<Aluno> {
    return this.http.get<Aluno>(`${this.baseUrl}/${ra}`);
  }

  getDisciplinas(ra: string): Observable<Disciplina[]> {
    return this.http.get<Disciplina[]>(`${this.baseUrl}/${ra}/disciplinas`);
  }

  updateAluno(ra: string, aluno: Aluno): Observable<Aluno> {
    return this.http.put<Aluno>(`${this.baseUrl}/${ra}`, aluno);
  }
}
