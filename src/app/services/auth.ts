
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

export interface LoginResponse {
  token: string;
  nom: string;
  email: string;
  role: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:5144/api/Auth';

  constructor(private http: HttpClient) {}

  login(email: string, motDePasse: string): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, {
      email,
      motDePasse
    }).pipe(
      tap(response => {
        localStorage.setItem('token', response.token);
        localStorage.setItem('admin', JSON.stringify({
          nom: response.nom,
          email: response.email,
          role: response.role
        }));
      })
    );
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('admin');
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('token');
  }
}
