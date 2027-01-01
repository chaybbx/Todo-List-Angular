import { Component, EventEmitter, Input, Output } from '@angular/core';
import type { TodoTab } from './todo.model';

@Component({
  selector: 'app-list-overview',
  templateUrl: './list-overview.html',
  styleUrl: './list-overview.scss',
})
export class ListOverview {
  @Input({ required: true }) tabs: readonly TodoTab[] = [];
  @Input({ required: true }) activeTabId: string | null = null;
  @Output() readonly listSelected = new EventEmitter<string>();

  protected previewTasks(tab: TodoTab) {
    return tab.tasks.slice(0, 2);
  }

  protected remainingTaskCount(tab: TodoTab): number {
    return Math.max(0, tab.tasks.length - 2);
  }
}
