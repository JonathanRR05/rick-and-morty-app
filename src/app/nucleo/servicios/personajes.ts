import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RespuestaPersonajes } from '../modelos/respuesta-api.model';


@Injectable({
  providedIn: 'root'
})
export class PersonajesService {
  /** URL base de la API */
  private readonly urlBase = 'https://rickandmortyapi.com/api/character';

  /** Inyección del HttpClient usando la función inject() (patrón moderno de Angular) */
  private readonly http = inject(HttpClient);

  /**
   * @param pagina Número de página (default: 1)
   * @param nombre Texto para filtrar por nombre (opcional)
   * @returns Observable con la respuesta paginada de la API
   */
  obtenerPersonajes(pagina: number = 1, nombre?: string): Observable<RespuestaPersonajes> {
    let params = new HttpParams().set('page', pagina.toString());

    // Si hay texto de búsqueda, lo agregamos como query param
    if (nombre && nombre.trim().length > 0) {
      params = params.set('name', nombre.trim());
    }

    return this.http.get<RespuestaPersonajes>(this.urlBase, { params });
  }
}