
export interface Personaje {
  id: number;
  name: string;
  status: EstadoPersonaje;
  species: string;
  type: string;
  gender: GeneroPersonaje;
  origin: ReferenciaUbicacion;
  location: ReferenciaUbicacion;
  image: string;
  episode: string[];
  url: string;
  created: string;
}


export interface ReferenciaUbicacion {
  name: string;
  url: string;
}


export type EstadoPersonaje = 'Alive' | 'Dead' | 'unknown';


export type GeneroPersonaje = 'Female' | 'Male' | 'Genderless' | 'unknown';