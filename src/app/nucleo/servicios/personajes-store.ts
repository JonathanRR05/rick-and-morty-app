import { Injectable, signal, computed, inject, effect } from '@angular/core';
import { PersonajesService } from './personajes';
import { Personaje } from '../modelos/personaje.model';

/**
 * Store global de la aplicación usando Signals (Angular 20)
 *
 * Centraliza el estado de:
 * - Lista de personajes de la página actual
 * - Paginación (página actual, total de páginas)
 * - Búsqueda (texto actual)
 * - Favoritos (persistidos en localStorage)
 * - Estado de carga y errores
 */
@Injectable({
  providedIn: 'root'
})
export class PersonajesStore {
  private readonly personajesService = inject(PersonajesService);

  /** Clave para guardar favoritos en localStorage */
  private readonly CLAVE_FAVORITOS = 'rick-morty-favoritos';

  // ============================================
  // ESTADO (signals privados de solo lectura al exterior)
  // ============================================

  /** Lista de personajes de la página actual */
  private readonly _personajes = signal<Personaje[]>([]);

  /** Página actual de la paginación */
  private readonly _paginaActual = signal<number>(1);

  /** Total de páginas disponibles en la API */
  private readonly _totalPaginas = signal<number>(0);

  /** Texto de búsqueda actual */
  private readonly _textoBusqueda = signal<string>('');

  /** Lista de personajes favoritos (se carga desde localStorage al iniciar) */
  private readonly _favoritos = signal<Personaje[]>(this.cargarFavoritosDeStorage());

  /** Indica si hay una petición HTTP en curso */
  private readonly _cargando = signal<boolean>(false);

  /** Mensaje de error (null si no hay error) */
  private readonly _error = signal<string | null>(null);

  
  readonly personajes = this._personajes.asReadonly();
  readonly paginaActual = this._paginaActual.asReadonly();
  readonly totalPaginas = this._totalPaginas.asReadonly();
  readonly textoBusqueda = this._textoBusqueda.asReadonly();
  readonly favoritos = this._favoritos.asReadonly();
  readonly cargando = this._cargando.asReadonly();
  readonly error = this._error.asReadonly();


  /** Total de favoritos (se actualiza automáticamente al cambiar favoritos) */
  readonly cantidadFavoritos = computed(() => this._favoritos().length);



  constructor() {
  
    effect(() => {
      const favoritos = this._favoritos();
      localStorage.setItem(this.CLAVE_FAVORITOS, JSON.stringify(favoritos));
    });
  }


  /**
   * Carga los personajes de una página específica, con búsqueda opcional
   */
  cargarPersonajes(pagina: number = 1, nombre?: string): void {
    this._cargando.set(true);
    this._error.set(null);

    this.personajesService.obtenerPersonajes(pagina, nombre).subscribe({
      next: (respuesta) => {
        this._personajes.set(respuesta.results);
        this._paginaActual.set(pagina);
        this._totalPaginas.set(respuesta.info.pages);
        this._cargando.set(false);
      },
      error: (err) => {
        // La API devuelve 404 cuando no hay resultados de búsqueda
        if (err.status === 404) {
          this._personajes.set([]);
          this._totalPaginas.set(0);
          this._error.set('No se encontraron personajes');
        } else {
          this._error.set('Error al cargar los personajes');
        }
        this._cargando.set(false);
      }
    });
  }

  buscar(texto: string): void {
    this._textoBusqueda.set(texto);
    this.cargarPersonajes(1, texto);
  }


  cambiarPagina(pagina: number): void {
    this.cargarPersonajes(pagina, this._textoBusqueda());
  }

 
  alternarFavorito(personaje: Personaje): void {
    const favoritosActuales = this._favoritos();
    const yaEsFavorito = favoritosActuales.some(f => f.id === personaje.id);

    if (yaEsFavorito) {
      // Quitar de favoritos
      this._favoritos.set(favoritosActuales.filter(f => f.id !== personaje.id));
    } else {
      // Agregar a favoritos
      this._favoritos.set([...favoritosActuales, personaje]);
    }
  }

  /**
   * Verifica si un personaje está en favoritos
   */
  esFavorito(idPersonaje: number): boolean {
    return this._favoritos().some(f => f.id === idPersonaje);
  }

  /**
   * Elimina un personaje de favoritos (usado desde la vista de favoritos)
   */
  eliminarFavorito(idPersonaje: number): void {
    this._favoritos.set(this._favoritos().filter(f => f.id !== idPersonaje));
  }


  /**
   * Carga los favoritos guardados en localStorage al iniciar la app
   */
  private cargarFavoritosDeStorage(): Personaje[] {
    try {
      const data = localStorage.getItem(this.CLAVE_FAVORITOS);
      return data ? JSON.parse(data) : [];
    } catch {
      // Si hay error al parsear (JSON corrupto), arrancamos con lista vacía
      return [];
    }
  }
}