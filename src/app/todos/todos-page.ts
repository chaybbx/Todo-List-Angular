import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodoService, type TodoFilter } from './todo.service';
import type { TodoPriority } from './todo.model';

@Component({
  selector: 'app-todos-page',
  imports: [FormsModule],
  templateUrl: './todos-page.html',
  styleUrl: './todos-page.scss',
})
export class TodosPage {
  protected readonly todoService = inject(TodoService);
  protected readonly newTaskTitle = signal('');
  protected readonly newTaskPriority = signal<TodoPriority>('medium');
  protected readonly newTabName = signal('');
  protected readonly editingTaskId = signal<string | null>(null);
  protected readonly editingTitle = signal('');
  protected readonly editingPriority = signal<TodoPriority>('medium');
  protected readonly priorities: ReadonlyArray<{ label: string; value: TodoPriority }> = [
    { label: 'Low', value: 'low' },
    { label: 'Medium', value: 'medium' },
    { label: 'High', value: 'high' },
  ];
  protected readonly isRenamingTab = signal(false);
  protected readonly renamedTabName = signal('');
  protected readonly filters: ReadonlyArray<{ label: string; value: TodoFilter }> = [
    { label: 'All', value: 'all' },
    { label: 'Active', value: 'active' },
    { label: 'Completed', value: 'completed' },
  ];

  protected addTask(): void {
    if (this.todoService.addTask(this.newTaskTitle(), this.newTaskPriority())) {
      this.newTaskTitle.set('');
      this.newTaskPriority.set('medium');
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

  protected startEditing(id: string, title: string, priority: TodoPriority): void {
    this.editingTaskId.set(id);
    this.editingTitle.set(title);
    this.editingPriority.set(priority);
  }

  protected saveEdit(id: string): void {
    if (this.todoService.editTask(id, this.editingTitle(), this.editingPriority())) {
      this.cancelEditing();
    }
  }

  protected cancelEditing(): void {
    this.editingTaskId.set(null);
    this.editingTitle.set('');
    this.editingPriority.set('medium');
  }
}
