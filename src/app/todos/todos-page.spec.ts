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
    expect(compiled.querySelector('h1')?.textContent).toContain('Task Tracker');
    expect(compiled.querySelector('.app-footer')?.textContent).toContain('please include attribution');
  });

  it('opens a list from its overview card and returns to the overview', async () => {
    const fixture = TestBed.createComponent(TodosPage);
    fixture.detectChanges();
    await fixture.whenStable();

    const page = fixture.nativeElement as HTMLElement;
    const listCard = page.querySelector<HTMLButtonElement>('.list-card');
    const workspace = page.querySelector<HTMLElement>('.todo-workspace');
    expect(listCard?.textContent).toContain('My Tasks');
    expect(listCard?.textContent).toContain('Nothing here yet');
    expect(workspace?.classList.contains('is-list-open')).toBe(false);

    listCard?.click();
    fixture.detectChanges();
    expect(workspace?.classList.contains('is-list-open')).toBe(true);
    expect(page.querySelector<HTMLButtonElement>('.back-to-lists')).not.toBeNull();

    page.querySelector<HTMLButtonElement>('.back-to-lists')?.click();
    fixture.detectChanges();
    expect(workspace?.classList.contains('is-list-open')).toBe(false);
  });

  it('sets priority on the list heading and adds tasks without individual priorities', async () => {
    const fixture = TestBed.createComponent(TodosPage);
    fixture.detectChanges();
    await fixture.whenStable();

    const page = fixture.nativeElement as HTMLElement;
    const titleInput = page.querySelector<HTMLInputElement>('#new-task');
    const prioritySelect = page.querySelector<HTMLSelectElement>('.priority-control select');
    const addForm = page.querySelector<HTMLFormElement>('.add-task-form');
    expect(titleInput).not.toBeNull();
    expect(prioritySelect).not.toBeNull();
    expect(addForm).not.toBeNull();
    if (!titleInput || !prioritySelect || !addForm) return;

    prioritySelect.value = 'high';
    prioritySelect.dispatchEvent(new Event('change'));
    await fixture.whenStable();
    fixture.detectChanges();

    titleInput.value = 'Prepare report';
    titleInput.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    fixture.detectChanges();
    addForm.requestSubmit();
    await fixture.whenStable();
    fixture.detectChanges();

    const taskRow = page.querySelector<HTMLElement>('.task-list li');
    expect(page.querySelector('.heading-priority')?.textContent?.trim()).toBe('high priority');
    expect(page.querySelector('.tab-heading')?.classList.contains('priority-high')).toBe(true);
    expect(taskRow?.querySelector('.task-priority')).toBeNull();
    const dataAfterAdd = JSON.parse(localStorage.getItem('todo-app.tasks') ?? '{}');
    expect(dataAfterAdd.tabs[0].priority).toBe('high');
    expect(dataAfterAdd.tabs[0].tasks[0].priority).toBeUndefined();

    page.querySelector<HTMLButtonElement>('.task-actions button')?.click();
    fixture.detectChanges();
    await fixture.whenStable();
    const editForm = page.querySelector<HTMLFormElement>('.edit-task-form');
    expect(page.querySelector('.edit-task-form select')).toBeNull();
    expect(editForm).not.toBeNull();
    if (!editForm) return;

    editForm.requestSubmit();
    await fixture.whenStable();
    fixture.detectChanges();
    const dataAfterEdit = JSON.parse(localStorage.getItem('todo-app.tasks') ?? '{}');
    expect(dataAfterEdit.tabs[0].tasks[0].title).toBe('Prepare report');
  });

  it('shows an undo action after deleting a task and restores the task', async () => {
    const fixture = TestBed.createComponent(TodosPage);
    fixture.detectChanges();
    await fixture.whenStable();

    const page = fixture.nativeElement as HTMLElement;
    const titleInput = page.querySelector<HTMLInputElement>('#new-task');
    const addForm = page.querySelector<HTMLFormElement>('.add-task-form');
    if (!titleInput || !addForm) return;

    titleInput.value = 'Review notes';
    titleInput.dispatchEvent(new Event('input'));
    await fixture.whenStable();
    addForm.requestSubmit();
    await fixture.whenStable();
    fixture.detectChanges();

    page.querySelector<HTMLButtonElement>('.task-actions .delete-button')?.click();
    fixture.detectChanges();
    await fixture.whenStable();
    expect(page.querySelector('.undo-notice')?.textContent).toContain('Task deleted.');

    page.querySelector<HTMLButtonElement>('.undo-notice button')?.click();
    fixture.detectChanges();
    await fixture.whenStable();
    expect(page.querySelector('.task-content label')?.textContent).toBe('Review notes');
    expect(page.querySelector('.undo-notice')).toBeNull();
  });
});
