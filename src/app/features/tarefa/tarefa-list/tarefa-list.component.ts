import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; // Necessário para *ngFor, *ngIf
import { FormsModule } from '@angular/forms'; // Necessário para [(ngModel)]

import { Tarefa } from '../../../core/models/tarefa.model';
import { TarefaService } from '../../../core/services/tarefa.service';

@Component({
  selector: 'app-tarefa-list',
  standalone: true, // É um componente Standalone
  imports: [CommonModule, FormsModule], // Importa módulos necessários
  templateUrl: './tarefa-list.component.html',
  styleUrls: ['./tarefa-list.component.scss']
})
export class TarefaListComponent implements OnInit {
  
  tarefas: Tarefa[] = [];
  novaTarefaTitulo: string = '';

  // Injeção de dependência do serviço no construtor
  constructor(private tarefaService: TarefaService) { }

  ngOnInit(): void {
    this.carregarTarefas();
  }

  carregarTarefas(): void {
    // Melhor Prática: Uso de .subscribe() para Observables
    this.tarefaService.listar().subscribe({
      next: (dados) => this.tarefas = dados, 
      error: (erro) => console.error('Erro ao carregar tarefas:', erro)
    });
  }

  adicionarTarefa(): void {
    if (this.novaTarefaTitulo.trim()) {
      const novaTarefa: Tarefa = {
        titulo: this.novaTarefaTitulo.trim(),
        concluida: false
      };

      this.tarefaService.criar(novaTarefa).subscribe({
        next: (tarefaCriada) => {
          this.tarefas = [...this.tarefas, tarefaCriada]; // Cria um novo array para imutabilidade
          this.novaTarefaTitulo = '';
        },
        error: (erro) => console.error('Erro ao criar tarefa:', erro)
      });
    }
  }

  alternarConclusao(tarefa: Tarefa): void {
    const tarefaAtualizada: Tarefa = {
      ...tarefa,
      concluida: !tarefa.concluida
    };

    this.tarefaService.atualizar(tarefaAtualizada).subscribe({
      next: (resposta) => {
        // Atualiza a lista localmente
        this.tarefas = this.tarefas.map(t => 
          t.id === resposta.id ? resposta : t
        );
      },
      error: (erro) => console.error('Erro ao atualizar tarefa:', erro)
    });
  }

  removerTarefa(id: number | undefined): void {
    if (id === undefined) return;

    this.tarefaService.deletar(id).subscribe({
      next: () => {
        // Remove o item da lista localmente
        this.tarefas = this.tarefas.filter(t => t.id !== id);
      },
      error: (erro) => console.error('Erro ao remover tarefa:', erro)
    });
  }
}