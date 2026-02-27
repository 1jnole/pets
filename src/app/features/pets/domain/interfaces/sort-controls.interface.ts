import { SortDir, SortKey } from '../types/query-params.type';

export interface SortChangeEvent {
  field: SortKey;
  direction: SortDir;
}
