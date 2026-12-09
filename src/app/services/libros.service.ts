import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API_URL } from '../config/api.config';

export interface Libro {
  id: number;
  titulo: string;
  autor: string;
  descripcion: string;
}

@Injectable({
  providedIn: 'root'
})
export class LibrosService {

  constructor(private http: HttpClient) {}

  buscarLibros(termino: string = ''): Observable<Libro[]> {
    const url = `${API_URL}?q=${encodeURIComponent(termino)}`;
    return this.http.get<Libro[]>(url);
  }
}