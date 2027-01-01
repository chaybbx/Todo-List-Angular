import { TestBed } from '@angular/core/testing';
import { TodoService } from './todo.service';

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

describe('TodoService', () => {
  let service: TodoService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(TodoService);
  });

  it('adds a trimmed task and saves it in browser storage', () => {
    expect(service.addTask('  Buy milk  ')).toBe(true);

    expect(service.tasks()).toHaveLength(1);
    expect(service.tasks()[0]).toMatchObject({ title: 'Buy milk', completed: false });
    const savedData = JSON.parse(localStorage.getItem('todo-app.tasks') ?? '{}');
    expect(savedData.tabs[0].tasks).toHaveLength(1);
  });

  it('does not add an empty task', () => {
    expect(service.addTask('   ')).toBe(false);

    expect(service.tasks()).toEqual([]);
  });

  it('toggles, edits, and deletes a task', () => {
    service.addTask('Buy milk');
    const taskId = service.tasks()[0].id;

    service.toggleTask(taskId);
    expect(service.tasks()[0].completed).toBe(true);

    expect(service.editTask(taskId, 'Buy oat milk')).toBe(true);
    expect(service.tasks()[0].title).toBe('Buy oat milk');

    service.deleteTask(taskId);
    expect(service.tasks()).toEqual([]);
  });

  it('filters active and completed tasks', () => {
    service.addTask('Active task');
    service.addTask('Completed task');
    service.toggleTask(service.tasks()[1].id);

    service.setFilter('active');
    expect(service.filteredTasks().map((task) => task.title)).toEqual(['Active task']);

    service.setFilter('completed');
    expect(service.filteredTasks().map((task) => task.title)).toEqual(['Completed task']);
  });

  it('keeps tasks separate in each tab', () => {
    const firstTabId = service.activeTab()?.id;
    service.addTask('Home task');

    expect(service.addTab('Work')).toBe(true);
    service.addTask('Work task');

    expect(service.tabs()).toHaveLength(2);
    expect(service.tasks().map((task) => task.title)).toEqual(['Work task']);

    service.selectTab(firstTabId ?? '');
    expect(service.tasks().map((task) => task.title)).toEqual(['Home task']);
  });

  it('renames and deletes tabs while keeping one tab', () => {
    service.addTab('Work');

    expect(service.renameActiveTab('Office')).toBe(true);
    expect(service.activeTab()?.name).toBe('Office');
    expect(service.deleteActiveTab()).toBe(true);
    expect(service.tabs()).toHaveLength(1);
    expect(service.deleteActiveTab()).toBe(false);
  });

  it('sets priority on the active tab and applies it to the whole task list', () => {
    service.addTask('Buy milk');
    service.setActiveTabPriority('high');

    expect(service.activeTab()?.priority).toBe('high');
    expect(service.tasks()).toMatchObject([{ title: 'Buy milk', completed: false }]);
    expect(JSON.parse(localStorage.getItem('todo-app.tasks') ?? '{}').tabs[0].priority).toBe(
      'high',
    );
  });

  it('undoes the most recent task deletion in its original position', () => {
    service.addTask('First task');
    service.addTask('Second task');
    service.addTask('Third task');
    service.deleteTask(service.tasks()[1].id);

    expect(service.tasks().map((task) => task.title)).toEqual(['First task', 'Third task']);
    expect(service.canUndoDelete()).toBe(true);
    expect(service.undoDeleteTask()).toBe(true);
    expect(service.tasks().map((task) => task.title)).toEqual([
      'First task',
      'Second task',
      'Third task',
    ]);
    expect(service.canUndoDelete()).toBe(false);
  });
});
