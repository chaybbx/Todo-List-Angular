import { Component, ElementRef, inject, signal, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TodoService, type TodoFilter } from './todo.service';
import type { TodoPriority } from './todo.model';
import { ListOverview } from './list-overview';

@Component({
  selector: 'app-todos-page',
  imports: [FormsModule, ListOverview],
  templateUrl: './todos-page.html',
  styleUrl: './todos-page.scss',
})
export class TodosPage {
  @ViewChild('listOverview', { read: ElementRef })
  private listOverviewElement?: ElementRef<HTMLElement>;
  @ViewChild('listPanel', { read: ElementRef })
  private listPanelElement?: ElementRef<HTMLElement>;

  protected readonly todoService = inject(TodoService);
  protected readonly newTaskTitle = signal('');
  protected readonly newTabName = signal('');
  protected readonly isListOpen = signal(false);
  protected readonly editingTaskId = signal<string | null>(null);
  protected readonly editingTitle = signal('');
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
    if (this.todoService.addTask(this.newTaskTitle())) {
      this.newTaskTitle.set('');
    }
  }

  protected addTab(): void {
    if (this.todoService.addTab(this.newTabName())) {
      this.newTabName.set('');
    }
  }

  protected openList(id: string): void {
    this.todoService.selectTab(id);
    this.isListOpen.set(true);
    if (typeof requestAnimationFrame !== 'undefined') {
      requestAnimationFrame(() =>
        this.listPanelElement?.nativeElement
          .querySelector<HTMLButtonElement>('.back-to-lists')
          ?.focus(),
      );
    }
  }

  protected closeList(): void {
    this.isListOpen.set(false);
    if (typeof requestAnimationFrame !== 'undefined') {
      requestAnimationFrame(() =>
        this.listOverviewElement?.nativeElement
          .querySelector<HTMLButtonElement>('[aria-current="page"]')
          ?.focus(),
      );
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
