import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, catchError, of, throwError } from 'rxjs';

const API = 'https://rickandmortyapi.com/api';

export interface ApiInfo { count: number; pages: number; next: string | null; prev: string | null; }
export interface ApiPage<T> { info: ApiInfo; results: T[]; }
export interface Character {
  id: number; name: string; status: 'Alive' | 'Dead' | 'unknown'; species: string;
  type: string; gender: string; origin: { name: string; url: string };
  location: { name: string; url: string }; image: string;
}
export interface Episode {
  id: number; name: string; air_date: string; episode: string;
}

@Injectable({ providedIn: 'root' })
export class RickAndMortyService {
  private http = inject(HttpClient);

  getCharacters(page: number, name: string, status: string): Observable<ApiPage<Character>> {
    let params = new HttpParams().set('page', page);
    if (name) params = params.set('name', name);
    if (status) params = params.set('status', status);
    return this.http.get<ApiPage<Character>>(`${API}/character`, { params }).pipe(
      catchError((error) => error.status === 404
        ? of({ info: { count: 0, pages: 0, next: null, prev: null }, results: [] })
        : throwError(() => this.apiError(error)))
    );
  }

  getEpisodes(page: number, search: string): Observable<ApiPage<Episode>> {
    let params = new HttpParams().set('page', page);
    if (search) {
      if (/^S\d{2}E\d{2}$/i.test(search)) params = params.set('episode', search.toUpperCase());
      else params = params.set('name', search);
    }
    return this.http.get<ApiPage<Episode>>(`${API}/episode`, { params }).pipe(
      catchError((error) => error.status === 404
        ? of({ info: { count: 0, pages: 0, next: null, prev: null }, results: [] })
        : throwError(() => this.apiError(error)))
    );
  }

  private apiError(error: { status?: number }): Error {
    if (error.status === 404) return new Error('Nenhum resultado corresponde à busca informada.');
    if (error.status === 0) return new Error('Verifique sua conexão com a internet e tente novamente.');
    return new Error('O serviço está temporariamente indisponível. Tente novamente em instantes.');
  }
}
