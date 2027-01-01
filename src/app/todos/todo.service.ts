import { computed, inject, Injectable, signal } from '@angular/core';
import { TodoStorageService } from './todo-storage.service';
import type { Todo, TodoData, TodoPriority } from './todo.model';

export type TodoFilter = 'all' | 'active' | 'completed';

interface DeletedTaskSnapshot {
  tabId: string;
  task: Todo;
  index: number;
}

@Injectable({ providedIn: 'root' })
export class TodoService {
  private readonly todoStorage = inject(TodoStorageService);
  private readonly todoDataState = signal<TodoData>(this.todoStorage.load());
  private readonly filterState = signal<TodoFilter>('all');
  private readonly deletedTaskState = signal<DeletedTaskSnapshot | null>(null);

  readonly tabs = computed(() => this.todoDataState().tabs);
  readonly activeTab = computed(() =>
    this.todoDataState().tabs.find((tab) => tab.id === this.todoDataState().activeTabId),
  );
  readonly tasks = computed(() => this.activeTab()?.tasks ?? []);
  readonly filter = this.filterState.asReadonly();
  readonly canUndoDelete = computed(() => this.deletedTaskState() !== null);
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
      tasks.map((task) => (task.id === id ? { ...task, completed: !task.completed } : task)),
    );
  }

  editTask(id: string, title: string): boolean {
    const trimmedTitle = title.trim();

    if (!trimmedTitle || !this.tasks().some((task) => task.id === id)) {
      return false;
    }

    this.updateActiveTab((tasks) =>
      tasks.map((task) => (task.id === id ? { ...task, title: trimmedTitle } : task)),
    );
    return true;
  }

  deleteTask(id: string): void {
    const activeTab = this.activeTab();
    const taskIndex = activeTab?.tasks.findIndex((task) => task.id === id) ?? -1;
    const task = activeTab?.tasks[taskIndex];

    if (!activeTab || taskIndex < 0 || !task) {
      return;
    }

    this.deletedTaskState.set({ tabId: activeTab.id, task, index: taskIndex });
    this.updateActiveTab((tasks) => tasks.filter((task) => task.id !== id));
  }

  undoDeleteTask(): boolean {
    const deletedTask = this.deletedTaskState();
    if (!deletedTask) {
      return false;
    }

    const data = this.todoDataState();
    const tab = data.tabs.find((candidate) => candidate.id === deletedTask.tabId);
    if (!tab || tab.tasks.some((task) => task.id === deletedTask.task.id)) {
      this.deletedTaskState.set(null);
      return false;
    }

    const tasks = [...tab.tasks];
    tasks.splice(Math.min(deletedTask.index, tasks.length), 0, deletedTask.task);
    this.updateTodoData({
      ...data,
      tabs: data.tabs.map((candidate) =>
        candidate.id === deletedTask.tabId ? { ...candidate, tasks } : candidate,
      ),
    });
    this.deletedTaskState.set(null);
    return true;
  }

  setFilter(filter: TodoFilter): void {
    this.filterState.set(filter);
  }

  addTab(name: string): boolean {
    const trimmedName = name.trim();

    if (!trimmedName) {
      return false;
    }

    const newTab = {
      id: crypto.randomUUID(),
      name: trimmedName,
      priority: 'medium' as const,
      tasks: [],
    };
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

  setActiveTabPriority(priority: TodoPriority): void {
    const activeTabId = this.todoDataState().activeTabId;
    this.updateTodoData({
      ...this.todoDataState(),
      tabs: this.tabs().map((tab) => (tab.id === activeTabId ? { ...tab, priority } : tab)),
    });
  }

  deleteActiveTab(): boolean {
    const data = this.todoDataState();

    if (data.tabs.length === 1) {
      return false;
    }

    const activeTabIndex = data.tabs.findIndex((tab) => tab.id === data.activeTabId);
    const remainingTabs = data.tabs.filter((tab) => tab.id !== data.activeTabId);
    const nextActiveTab = remainingTabs[Math.min(activeTabIndex, remainingTabs.length - 1)];

    if (this.deletedTaskState()?.tabId === data.activeTabId) {
      this.deletedTaskState.set(null);
    }
    this.updateTodoData({ tabs: remainingTabs, activeTabId: nextActiveTab.id });
    return true;
  }

  selectTab(id: string): void {
    if (this.tabs().some((tab) => tab.id === id)) {
      this.updateTodoData({ ...this.todoDataState(), activeTabId: id });
    }
  }

  private updateActiveTab(changeTasks: (tasks: Todo[]) => Todo[]): void {
    const data = this.todoDataState();
    this.updateTodoData({
      ...data,
      tabs: data.tabs.map((tab) =>
        tab.id === data.activeTabId ? { ...tab, tasks: changeTasks(tab.tasks) } : tab,
      ),
    });
  }

  private updateTodoData(data: TodoData): void {
    this.todoDataState.set(data);
    this.todoStorage.save(data);
  }
}
