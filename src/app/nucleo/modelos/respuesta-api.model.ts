import { Personaje } from './personaje.model';

export interface RespuestaPersonajes {
  info: InfoPaginacion;
  results: Personaje[];
}


export interface InfoPaginacion {
  count: number;        
  pages: number;        
  next: string | null;  
  prev: string | null;  
}