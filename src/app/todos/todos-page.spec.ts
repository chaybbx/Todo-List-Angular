import { TestBed } from '@angular/core/testing';
import { TodosPage } from './todos-page';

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

describe('TodosPage', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [TodosPage],
    }).compileComponents();
  });

  it('should create the TODO page', () => {
    const fixture = TestBed.createComponent(TodosPage);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render the task page heading', async () => {
    const fixture = TestBed.createComponent(TodosPage);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Your tasks');
  });

  it('adds and edits a task priority through the UI and persists each selection', async () => {
    const fixture = TestBed.createComponent(TodosPage);
    fixture.detectChanges();
    await fixture.whenStable();

    const page = fixture.nativeElement as HTMLElement;
    const titleInput = page.querySelector<HTMLInputElement>('#new-task');
    const prioritySelect = page.querySelector<HTMLSelectElement>('#new-task-priority');
    const addForm = page.querySelector<HTMLFormElement>('.add-task-form');
    expect(titleInput).not.toBeNull();
    expect(prioritySelect).not.toBeNull();
    expect(addForm).not.toBeNull();
    if (!titleInput || !prioritySelect || !addForm) return;

    titleInput.value = 'Prepare report';
    titleInput.dispatchEvent(new Event('input'));
    prioritySelect.value = 'low';
    prioritySelect.dispatchEvent(new Event('change'));
    await fixture.whenStable();
    fixture.detectChanges();
    addForm.requestSubmit();
    await fixture.whenStable();
    fixture.detectChanges();

    let taskRow = page.querySelector<HTMLElement>('.task-list li');
    expect(page.querySelector('.task-priority')?.textContent?.trim()).toBe('low priority');
    expect(taskRow?.classList.contains('priority-low')).toBe(true);
    expect(taskRow ? getComputedStyle(taskRow).backgroundColor : '').toBe('rgb(220, 252, 231)');
    const dataAfterAdd = JSON.parse(localStorage.getItem('todo-app.tasks') ?? '{}');
    expect(dataAfterAdd.tabs[0].tasks[0].priority).toBe('low');

    page.querySelector<HTMLButtonElement>('.task-actions button')?.click();
    fixture.detectChanges();
    await fixture.whenStable();
    const editPrioritySelect = page.querySelector<HTMLSelectElement>('.edit-task-form select');
    const editForm = page.querySelector<HTMLFormElement>('.edit-task-form');
    expect(editPrioritySelect).not.toBeNull();
    expect(editForm).not.toBeNull();
    if (!editPrioritySelect || !editForm) return;

    editPrioritySelect.value = 'medium';
    editPrioritySelect.dispatchEvent(new Event('change'));
    await fixture.whenStable();
    fixture.detectChanges();
    editForm.requestSubmit();
    await fixture.whenStable();
    fixture.detectChanges();

    taskRow = page.querySelector<HTMLElement>('.task-list li');
    expect(page.querySelector('.task-priority')?.textContent?.trim()).toBe('medium priority');
    expect(taskRow?.classList.contains('priority-medium')).toBe(true);
    expect(taskRow ? getComputedStyle(taskRow).backgroundColor : '').toBe('rgb(254, 243, 199)');

    page.querySelector<HTMLButtonElement>('.task-actions button')?.click();
    fixture.detectChanges();
    await fixture.whenStable();
    const highPrioritySelect = page.querySelector<HTMLSelectElement>('.edit-task-form select');
    const highPriorityForm = page.querySelector<HTMLFormElement>('.edit-task-form');
    expect(highPrioritySelect).not.toBeNull();
    expect(highPriorityForm).not.toBeNull();
    if (!highPrioritySelect || !highPriorityForm) return;

    highPrioritySelect.value = 'high';
    highPrioritySelect.dispatchEvent(new Event('change'));
    await fixture.whenStable();
    fixture.detectChanges();
    highPriorityForm.requestSubmit();
    await fixture.whenStable();
    fixture.detectChanges();

    taskRow = page.querySelector<HTMLElement>('.task-list li');
    expect(page.querySelector('.task-priority')?.textContent?.trim()).toBe('high priority');
    expect(taskRow?.classList.contains('priority-high')).toBe(true);
    expect(taskRow ? getComputedStyle(taskRow).backgroundColor : '').toBe('rgb(254, 226, 226)');
    const dataAfterEdit = JSON.parse(localStorage.getItem('todo-app.tasks') ?? '{}');
    expect(dataAfterEdit.tabs[0].tasks[0].priority).toBe('high');
  });
});
