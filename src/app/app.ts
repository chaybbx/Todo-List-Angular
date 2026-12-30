import { Component } from '@angular/core';
import { TodosPage } from './todos/todos-page';

@Component({
  selector: 'app-root',
  imports: [TodosPage],
  templateUrl: './app.html',
})
export class App {}
