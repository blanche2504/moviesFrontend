import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  readonly API_URL: string = 'http://localhost:8000/api/v1/dj-rest-auth';

  private http: HttpClient = inject(HttpClient);

  login(username: string, password: string): Observable<object> {
    return this.http.post<object>(`${this.API_URL}/login/`, {
      username: username,
      password: password,
    });
  }

  logout(): Observable<object> {
    return this.http.post(`${this.API_URL}/logout/`, {});
  }
}
