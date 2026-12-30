import { Injectable } from '@angular/core';

export interface StoredTodo {
  id: string;
  title: string;
  completed: boolean;
}

export interface StoredTodoTab {
  id: string;
  name: string;
  tasks: StoredTodo[];
}

export interface StoredTodoData {
  tabs: StoredTodoTab[];
  activeTabId: string;
}

@Injectable({ providedIn: 'root' })
export class TodoStorageService {
  private readonly storageKey = 'todo-app.tasks';

  load(): StoredTodoData {
    try {
      const savedTasks = localStorage.getItem(this.storageKey);

      if (!savedTasks) {
        return this.createDefaultData();
      }

      const parsedTasks: unknown = JSON.parse(savedTasks);
      if (this.isTodoData(parsedTasks)) {
        return parsedTasks;
      }

      // Older versions stored tasks as an array, before tabs were available.
      return this.isTodoList(parsedTasks)
        ? this.createDefaultData(parsedTasks)
        : this.createDefaultData();
    } catch {
      return this.createDefaultData();
    }
  }

  save(data: StoredTodoData): void {
    try {
      localStorage.setItem(this.storageKey, JSON.stringify(data));
    } catch {
      // The app still works in memory if browser storage is unavailable.
    }
  }

  private createDefaultData(tasks: StoredTodo[] = []): StoredTodoData {
    const defaultTab: StoredTodoTab = {
      id: crypto.randomUUID(),
      name: 'My Tasks',
      tasks,
    };

    return { tabs: [defaultTab], activeTabId: defaultTab.id };
  }

  private isTodoData(value: unknown): value is StoredTodoData {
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

  private isTodoList(value: unknown): value is StoredTodo[] {
    return (
      Array.isArray(value) &&
      value.every(
        (task) =>
          typeof task === 'object' &&
          task !== null &&
          typeof task.id === 'string' &&
          typeof task.title === 'string' &&
          task.title.trim().length > 0 &&
          typeof task.completed === 'boolean',
      )
    );
  }
}
