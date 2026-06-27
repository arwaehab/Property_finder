import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, shareReplay, catchError, map } from 'rxjs';
import { Property } from '../models/property.model';

@Injectable({ providedIn: 'root' })
export class PropertyService {
  private http = inject(HttpClient);
  private url = 'assets/mock/properties.json';

  private cache$ = this.http.get<Property[]>(this.url).pipe(
    shareReplay(1),
    catchError(err => {
      console.error('Failed to load properties.json', err);
      return of([] as Property[]);
    })
  );

  getAll(): Observable<Property[]> {
    return this.cache$;
  }

  byId(id: number): Observable<Property | undefined> {
    return this.getAll().pipe(map(list => list.find(p => p.id === id)));
  }
}
