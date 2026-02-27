import { HttpParams } from '@angular/common/http';
import {
  ListOptions,
  SortDir,
  SortKey,
} from '../../../features/pets/domain/types/query-params.type';

export function addPagination(params: HttpParams, page?: number, perPage?: number): HttpParams {
  let next: HttpParams = params;

  if (page != null) next = next.set('_page', String(page));
  if (perPage != null) next = next.set('_limit', String(perPage));

  return next;
}

export function addSorting(params: HttpParams, sort?: { key: SortKey; dir: SortDir }): HttpParams {
  if (!sort) return params;
  return params.set('_sort', sort.key).set('_order', sort.dir);
}

export function createHttpParamsFromListOptions(options: ListOptions): HttpParams {
  let params = new HttpParams();

  params = addPagination(params, options.page, options.perPage);
  params = addSorting(params, options.sort);

  return params;
}
