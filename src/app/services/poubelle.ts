
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Poubelle } from '../models/poubelle';

@Injectable({
  providedIn: 'root'
})
export class PoubelleService {

  private apiUrl = 'http://localhost:5144/api/Poubelles';

  constructor(private http: HttpClient) {}

  getAll(): Observable<Poubelle[]> {
    return this.http.get<Poubelle[]>(this.apiUrl);
  }

  getById(id: number): Observable<Poubelle> {
    return this.http.get<Poubelle>(`${this.apiUrl}/${id}`);
  }

  create(poubelle: {
    nom: string;
    emplacement: string;
    niveauRemplissage: number;
    actif: boolean;
  }): Observable<Poubelle> {
    return this.http.post<Poubelle>(this.apiUrl, poubelle);
  }

  update(id: number, poubelle: Poubelle): Observable<Poubelle> {
    return this.http.put<Poubelle>(`${this.apiUrl}/${id}`, poubelle);
  }

  delete(id: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
}
