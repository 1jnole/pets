import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { map, Observable } from 'rxjs';
import { Pet } from '../../domain/interfaces/pet.interface';
import { ListOptions, ListResult } from '../../domain/types/query-params.type';
import {
  createHttpParamsFromListOptions,
  extractListResult,
} from '../../../../shared/utils/json-server-utils';

@Injectable({ providedIn: 'root' })
export class PetsService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = 'https://my-json-server.typicode.com/Feverup/fever_pets_data/pets';

  list(options: ListOptions = {}): Observable<ListResult<Pet>> {
    const params = createHttpParamsFromListOptions(options);

    return this.http
      .get<Pet[]>(this.baseUrl, { params, observe: 'response' })
      .pipe(map((res): ListResult<Pet> => extractListResult(res)));
  }

  getPetById(id: number): Observable<Pet> {
    return this.http.get<Pet>(`${this.baseUrl}/${id}`);
  }
}
