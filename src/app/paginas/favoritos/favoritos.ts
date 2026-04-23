import { Component, inject, computed, signal } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { TarjetaPersonaje } from '../../componentes/tarjeta-personaje/tarjeta-personaje';
import { ModalDetalle } from '../../componentes/modal-detalle/modal-detalle';
import { Paginacion } from '../../componentes/paginacion/paginacion';
import { Encabezado } from '../../componentes/encabezado/encabezado';
import { PersonajesStore } from '../../nucleo/servicios/personajes-store';
import { Personaje } from '../../nucleo/modelos/personaje.model';

/**
 * Página de favoritos: muestra los personajes guardados por el usuario
 * Incluye paginación local (sin peticiones HTTP, todo está en memoria)
 */
@Component({
  selector: 'app-favoritos',
  standalone: true,
  imports: [TarjetaPersonaje, Paginacion, Encabezado],
  templateUrl: './favoritos.html',
  styleUrl: './favoritos.scss'
})
export class Favoritos {
  protected readonly store = inject(PersonajesStore);
  private readonly dialog = inject(MatDialog);

  /** Cantidad de favoritos a mostrar por página */
  private readonly FAVORITOS_POR_PAGINA = 8;

  /** Página actual (estado local, no afecta el store global) */
  protected readonly paginaActual = signal<number>(1);

  /** Total de páginas calculadas según la cantidad de favoritos */
  protected readonly totalPaginas = computed(() => {
    const total = this.store.favoritos().length;
    return Math.ceil(total / this.FAVORITOS_POR_PAGINA);
  });

  /** Favoritos de la página actual (paginación local) */
  protected readonly favoritosDePagina = computed(() => {
    const todos = this.store.favoritos();
    const pagina = this.paginaActual();
    const inicio = (pagina - 1) * this.FAVORITOS_POR_PAGINA;
    const fin = inicio + this.FAVORITOS_POR_PAGINA;
    return todos.slice(inicio, fin);
  });

  /**
   * Abre el modal de detalle
   */
  abrirDetalleDelPersonaje(personaje: Personaje): void {
    this.dialog.open(ModalDetalle, {
      data: personaje,
      panelClass: 'dialog-personalizado',
      autoFocus: false
    });
  }

  /**
   * Cambia de página (sólo visual, no hay petición HTTP)
   */
  cambiarDePagina(pagina: number): void {
    this.paginaActual.set(pagina);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}