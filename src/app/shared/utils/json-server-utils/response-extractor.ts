import { HttpResponse } from '@angular/common/http';
import { ListResult } from '../../../features/pets/domain/types/query-params.type';

export function extractListResult<T>(res: HttpResponse<T[]>): ListResult<T> {
  const items: T[] = res.body ?? [];
  const header: string | null = res.headers.get('X-Total-Count');
  const total: number = header ? Number(header) : items.length;

  return { items, total };
}
