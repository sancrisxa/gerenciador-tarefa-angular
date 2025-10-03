import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';

import { TarefaListComponent } from './features/tarefa/tarefa-list/tarefa-list.component'; // Importa o componente da feature


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, TarefaListComponent],
    template: `
    <app-tarefa-list></app-tarefa-list> 
  `,
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'gerenciador-tarefas-angular';
}
