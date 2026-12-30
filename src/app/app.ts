import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodoService } from './todo.service';
import type { TodoFilter } from './todo.service';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly todoService = inject(TodoService);
  protected readonly newTaskTitle = signal('');
  protected readonly newTabName = signal('');
  protected readonly editingTaskId = signal<string | null>(null);
  protected readonly editingTitle = signal('');
  protected readonly isRenamingTab = signal(false);
  protected readonly renamedTabName = signal('');
  protected readonly filters: ReadonlyArray<{ label: string; value: TodoFilter }> = [
    { label: 'All', value: 'all' },
    { label: 'Active', value: 'active' },
    { label: 'Completed', value: 'completed' },
  ];

  protected addTask(): void {
    if (this.todoService.addTask(this.newTaskTitle())) {
      this.newTaskTitle.set('');
    }
  }

  protected addTab(): void {
    if (this.todoService.addTab(this.newTabName())) {
      this.newTabName.set('');
    }
  }

  protected startRenamingTab(name: string): void {
    this.isRenamingTab.set(true);
    this.renamedTabName.set(name);
  }

  protected saveTabName(): void {
    if (this.todoService.renameActiveTab(this.renamedTabName())) {
      this.cancelRenamingTab();
    }
  }

  protected cancelRenamingTab(): void {
    this.isRenamingTab.set(false);
    this.renamedTabName.set('');
  }

  protected deleteTab(): void {
    if (this.todoService.deleteActiveTab()) {
      this.cancelRenamingTab();
    }
  }

  protected startEditing(id: string, title: string): void {
    this.editingTaskId.set(id);
    this.editingTitle.set(title);
  }

  protected saveEdit(id: string): void {
    if (this.todoService.editTask(id, this.editingTitle())) {
      this.cancelEditing();
    }
  }

  protected cancelEditing(): void {
    this.editingTaskId.set(null);
    this.editingTitle.set('');
  }
}
