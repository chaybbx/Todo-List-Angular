import { TestBed } from '@angular/core/testing';
import { TodoStorageService } from './todo-storage.service';
import type { TodoData } from './todo.model';

const savedValues = new Map<string, string>();
const testStorage: Storage = {
  get length() {
    return savedValues.size;
  },
  clear: () => savedValues.clear(),
  getItem: (key) => savedValues.get(key) ?? null,
  key: (index) => [...savedValues.keys()][index] ?? null,
  removeItem: (key) => savedValues.delete(key),
  setItem: (key, value) => savedValues.set(key, value),
};

Object.defineProperty(globalThis, 'localStorage', { configurable: true, value: testStorage });

describe('TodoStorageService', () => {
  let service: TodoStorageService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(TodoStorageService);
  });

  it('saves and loads valid tab data', () => {
    const data: TodoData = {
      tabs: [
        {
          id: 'tab-1',
          name: 'Home',
          priority: 'high',
          tasks: [{ id: 'task-1', title: 'Buy milk', completed: false }],
        },
      ],
      activeTabId: 'tab-1',
    };

    service.save(data);

    expect(service.load()).toEqual(data);
  });

  it('moves existing saved tasks into the default tab', () => {
    localStorage.setItem(
      'todo-app.tasks',
      JSON.stringify([{ id: 'task-1', title: 'Buy milk', completed: false }]),
    );

    const data = service.load();

    expect(data.tabs).toHaveLength(1);
    expect(data.tabs[0].name).toBe('My Tasks');
    expect(data.tabs[0].priority).toBe('medium');
    expect(data.tabs[0].tasks).toEqual([{ id: 'task-1', title: 'Buy milk', completed: false }]);
    expect(data.activeTabId).toBe(data.tabs[0].id);
  });

  it('moves a shared existing task priority to the tab heading', () => {
    localStorage.setItem(
      'todo-app.tasks',
      JSON.stringify({
        tabs: [
          {
            id: 'tab-1',
            name: 'Home',
            tasks: [{ id: 'task-1', title: 'Buy milk', completed: false, priority: 'high' }],
          },
        ],
        activeTabId: 'tab-1',
      }),
    );

    const data = service.load();
    expect(data.tabs[0].priority).toBe('high');
    expect(data.tabs[0].tasks[0]).toEqual({ id: 'task-1', title: 'Buy milk', completed: false });
  });

  it('uses medium for old tabs with mixed task priorities', () => {
    localStorage.setItem(
      'todo-app.tasks',
      JSON.stringify({
        tabs: [
          {
            id: 'tab-1',
            name: 'Home',
            tasks: [
              { id: 'task-1', title: 'Buy milk', completed: false, priority: 'high' },
              { id: 'task-2', title: 'Walk dog', completed: false, priority: 'low' },
            ],
          },
        ],
        activeTabId: 'tab-1',
      }),
    );

    const tab = service.load().tabs[0];
    expect(tab.priority).toBe('medium');
    expect(tab.tasks.every((task) => !('priority' in task))).toBe(true);
  });

  it('returns an empty default tab when saved data is invalid', () => {
    localStorage.setItem('todo-app.tasks', '{not valid json');

    expect(service.load().tabs[0].tasks).toEqual([]);
  });
});
