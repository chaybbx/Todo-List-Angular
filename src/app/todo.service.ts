import { computed, inject, Injectable, signal } from '@angular/core';
import { StoredTodo, StoredTodoData, TodoStorageService } from './todo-storage.service';

export type TodoFilter = 'all' | 'active' | 'completed';

@Injectable({ providedIn: 'root' })
export class TodoService {
  private readonly todoStorage = inject(TodoStorageService);
  private readonly todoDataState = signal<StoredTodoData>(this.todoStorage.load());
  private readonly filterState = signal<TodoFilter>('all');

  readonly tabs = computed(() => this.todoDataState().tabs);
  readonly activeTab = computed(() =>
    this.todoDataState().tabs.find((tab) => tab.id === this.todoDataState().activeTabId),
  );
  readonly tasks = computed(() => this.activeTab()?.tasks ?? []);
  readonly filter = this.filterState.asReadonly();
  readonly filteredTasks = computed(() => {
    const currentFilter = this.filterState();
    const tasks = this.tasks();

    if (currentFilter === 'active') {
      return tasks.filter((task) => !task.completed);
    }

    if (currentFilter === 'completed') {
      return tasks.filter((task) => task.completed);
    }

    return tasks;
  });

  addTask(title: string): boolean {
    const trimmedTitle = title.trim();

    if (!trimmedTitle) {
      return false;
    }

    this.updateActiveTab((tasks) => [
      ...tasks,
      { id: crypto.randomUUID(), title: trimmedTitle, completed: false },
    ]);
    return true;
  }

  toggleTask(id: string): void {
    this.updateActiveTab((tasks) =>
      tasks.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  }

  editTask(id: string, title: string): boolean {
    const trimmedTitle = title.trim();

    if (!trimmedTitle || !this.tasks().some((task) => task.id === id)) {
      return false;
    }

    this.updateActiveTab((tasks) =>
      tasks.map((task) =>
        task.id === id ? { ...task, title: trimmedTitle } : task,
      ),
    );
    return true;
  }

  deleteTask(id: string): void {
    this.updateActiveTab((tasks) => tasks.filter((task) => task.id !== id));
  }

  setFilter(filter: TodoFilter): void {
    this.filterState.set(filter);
  }

  addTab(name: string): boolean {
    const trimmedName = name.trim();

    if (!trimmedName) {
      return false;
    }

    const newTab = { id: crypto.randomUUID(), name: trimmedName, tasks: [] };
    this.updateTodoData({
      tabs: [...this.tabs(), newTab],
      activeTabId: newTab.id,
    });
    return true;
  }

  renameActiveTab(name: string): boolean {
    const trimmedName = name.trim();
    const activeTabId = this.todoDataState().activeTabId;

    if (!trimmedName) {
      return false;
    }

    this.updateTodoData({
      ...this.todoDataState(),
      tabs: this.tabs().map((tab) =>
        tab.id === activeTabId ? { ...tab, name: trimmedName } : tab,
      ),
    });
    return true;
  }

  deleteActiveTab(): boolean {
    const data = this.todoDataState();

    if (data.tabs.length === 1) {
      return false;
    }

    const activeTabIndex = data.tabs.findIndex((tab) => tab.id === data.activeTabId);
    const remainingTabs = data.tabs.filter((tab) => tab.id !== data.activeTabId);
    const nextActiveTab = remainingTabs[Math.min(activeTabIndex, remainingTabs.length - 1)];

    this.updateTodoData({ tabs: remainingTabs, activeTabId: nextActiveTab.id });
    return true;
  }

  selectTab(id: string): void {
    if (this.tabs().some((tab) => tab.id === id)) {
      this.updateTodoData({ ...this.todoDataState(), activeTabId: id });
    }
  }

  private updateActiveTab(changeTasks: (tasks: StoredTodo[]) => StoredTodo[]): void {
    const data = this.todoDataState();
    this.updateTodoData({
      ...data,
      tabs: data.tabs.map((tab) =>
        tab.id === data.activeTabId ? { ...tab, tasks: changeTasks(tab.tasks) } : tab,
      ),
    });
  }

  private updateTodoData(data: StoredTodoData): void {
    this.todoDataState.set(data);
    this.todoStorage.save(data);
  }
}
