import { Injectable } from '@angular/core';

import type { Todo, TodoData, TodoPriority, TodoTab } from './todo.model';

@Injectable({ providedIn: 'root' })
export class TodoStorageService {
  private readonly storageKey = 'todo-app.tasks';

  load(): TodoData {
    try {
      const savedTasks = localStorage.getItem(this.storageKey);

      if (!savedTasks) {
        return this.createDefaultData();
      }

      const parsedTasks: unknown = JSON.parse(savedTasks);
      if (this.isTodoData(parsedTasks)) {
        return this.normalizeTodoData(parsedTasks);
      }

      // Older versions stored tasks as an array, before tabs were available.
      return this.isTodoList(parsedTasks)
        ? this.createDefaultData(this.normalizeTodoList(parsedTasks))
        : this.createDefaultData();
    } catch {
      return this.createDefaultData();
    }
  }

  save(data: TodoData): void {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(data));
    } catch {
      // The app still works in memory if browser storage is unavailable.
    }
  }

  private createDefaultData(tasks: Todo[] = []): TodoData {
    const defaultTab: TodoTab = {
      id: crypto.randomUUID(),
      name: 'My Tasks',
      tasks,
    };

    return { tabs: [defaultTab], activeTabId: defaultTab.id };
  }

  private isTodoData(value: unknown): value is TodoData {
    if (typeof value !== 'object' || value === null) {
      return false;
    }

    const candidate = value as { tabs?: unknown; activeTabId?: unknown };

    return (
      Array.isArray(candidate.tabs) &&
      candidate.tabs.length > 0 &&
      candidate.tabs.every(
        (tab) =>
          typeof tab === 'object' &&
          tab !== null &&
          typeof tab.id === 'string' &&
          typeof tab.name === 'string' &&
          tab.name.trim().length > 0 &&
          this.isTodoList(tab.tasks),
      ) &&
      typeof candidate.activeTabId === 'string' &&
      candidate.tabs.some((tab) => tab.id === candidate.activeTabId)
    );
  }

  private isTodoList(value: unknown): value is Todo[] {
    return (
      Array.isArray(value) &&
      value.every(
        (task) =>
          typeof task === 'object' &&
          task !== null &&
          typeof task.id === 'string' &&
          typeof task.title === 'string' &&
          task.title.trim().length > 0 &&
          typeof task.completed === 'boolean' &&
          (task.priority === undefined || this.isTodoPriority(task.priority)),
      )
    );
  }

  private isTodoPriority(value: unknown): value is TodoPriority {
    return value === 'low' || value === 'medium' || value === 'high';
  }

  private normalizeTodoList(tasks: Todo[]): Todo[] {
    return tasks.map((task) => ({ ...task, priority: task.priority ?? 'medium' }));
  }

  private normalizeTodoData(data: TodoData): TodoData {
    return {
      ...data,
      tabs: data.tabs.map((tab) => ({ ...tab, tasks: this.normalizeTodoList(tab.tasks) })),
    };
  }
}
