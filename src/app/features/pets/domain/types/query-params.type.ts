export type SortKey = 'weight' | 'length' | 'height' | 'name' | 'kind';
export type SortDir = 'asc' | 'desc';

export interface ListOptions {
  sort?: { key: SortKey; dir: SortDir };
  page?: number;
  perPage?: number;
}

export interface ListResult<T> {
  items: T[];
  total: number;
}
