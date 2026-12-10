import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

import { Movie } from '../../../models/Movie';

@Injectable({
  providedIn: 'root'
})
export class MovieApi {
  readonly API_URL: string = 'http://localhost:8000/api/v1';

  private http: HttpClient = inject(HttpClient);

  getMovieList(): Observable<Movie[]> {
    return this.http.get<Movie[]>(`${this.API_URL}/movies/`);
  }
}
