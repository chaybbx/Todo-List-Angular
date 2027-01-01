/** A single task stored in the user's browser. */
export type TodoPriority = 'low' | 'medium' | 'high';

export interface Todo {
  id: string;
  title: string;
  completed: boolean;
}

/** A named collection of tasks shown as one selectable tab. */
export interface TodoTab {
  id: string;
  name: string;
  priority: TodoPriority;
  tasks: Todo[];
}

/** Version-one local persistence contract for the TODO application. */
export interface TodoData {
  tabs: TodoTab[];
  activeTabId: string;
}
