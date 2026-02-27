import { Component, input, output } from '@angular/core';
import { TranslatePipe } from '@ngx-translate/core';
import { SortDir, SortKey } from '../../domain/types/query-params.type';
import { SortChangeEvent } from '../../domain/interfaces/sort-controls.interface';

@Component({
  selector: 'app-sort-controls',
  imports: [TranslatePipe],
  templateUrl: './sort-controls.html',
  styleUrl: './sort-controls.scss',
})
export class SortControls {
  currentField = input<SortKey | null>(null);
  currentDirection = input<SortDir>('asc');

  sortChange = output<SortChangeEvent>();

  readonly SortKeys: SortKey[] = ['name', 'weight', 'height', 'length', 'kind'];

  onSortChange(field: SortKey): void {
    const current = this.currentField();
    const currentDir = this.currentDirection();

    let newDirection: SortDir;

    if (current === field) {
      newDirection = currentDir === 'asc' ? 'desc' : 'asc';
    } else {
      newDirection = 'asc';
    }

    this.sortChange.emit({ field, direction: newDirection });
  }
}
