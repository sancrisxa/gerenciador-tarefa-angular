import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Tarefa } from '../models/tarefa.model'; // Importa a interface tipada

@Injectable({
  providedIn: 'root' // Disponível globalmente na aplicação Standalone
})
export class TarefaService {

  // URL base da API do Spring Boot
  private apiUrl = 'http://localhost:3000/tarefas'; 

  constructor(private http: HttpClient) { }

  // 1. GET: Retorna todas as tarefas (Observable com array de Tarefa)
  listar(): Observable<Tarefa[]> {
    return this.http.get<Tarefa[]>(this.apiUrl);
  }

  // 2. POST: Cria uma nova tarefa (retorna a tarefa criada com ID)
  criar(tarefa: Tarefa): Observable<Tarefa> {
    return this.http.post<Tarefa>(this.apiUrl, tarefa);
  }

  // 3. PUT: Atualiza uma tarefa (recebe a tarefa completa para atualização)
  atualizar(tarefa: Tarefa): Observable<Tarefa> {
    const url = `${this.apiUrl}/${tarefa.id}`;
    return this.http.put<Tarefa>(url, tarefa);
  }

  // 4. DELETE: Remove uma tarefa
  deletar(id: number): Observable<void> {
    const url = `${this.apiUrl}/${id}`;
    return this.http.delete<void>(url);
  }
}