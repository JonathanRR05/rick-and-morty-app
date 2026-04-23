import { Component, input, output, computed } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';


@Component({
  selector: 'app-paginacion',
  standalone: true,
  imports: [MatButtonModule, MatIconModule],
  templateUrl: './paginacion.html',
  styleUrl: './paginacion.scss'
})
export class Paginacion {
  readonly paginaActual = input.required<number>();

  readonly totalPaginas = input.required<number>();

  readonly cambioPagina = output<number>();

 
  readonly paginasVisibles = computed<(number | null)[]>(() => {
    const total = this.totalPaginas();
    const actual = this.paginaActual();

    // Si hay 7 páginas o menos, mostramos todas sin puntos suspensivos
    if (total <= 7) {
      return Array.from({ length: total }, (_, i) => i + 1);
    }

    const paginas: (number | null)[] = [];

    // Siempre mostramos la página 1
    paginas.push(1);

    // Si estamos lejos del inicio, mostramos "..."
    if (actual > 3) {
      paginas.push(null);
    }

    const inicio = Math.max(2, actual - 1);
    const fin = Math.min(total - 1, actual + 1);

    for (let i = inicio; i <= fin; i++) {
      paginas.push(i);
    }

    // Si estamos lejos del final se  muestra "..."
    if (actual < total - 2) {
      paginas.push(null);
    }

    // Siempre mostramos la última página
    paginas.push(total);

    return paginas;
  });

  /** Indica si el botón "anterior" debe estar deshabilitado */
  readonly deshabilitarAnterior = computed(() => this.paginaActual() <= 1);

  /** Indica si el botón "siguiente" debe estar deshabilitado */
  readonly deshabilitarSiguiente = computed(() =>
    this.paginaActual() >= this.totalPaginas()
  );

  /**
   * Emite el cambio de página si es válida )
   */
  irAPagina(pagina: number | null): void {
    if (pagina === null) return;
    if (pagina === this.paginaActual()) return;
    if (pagina < 1 || pagina > this.totalPaginas()) return;

    this.cambioPagina.emit(pagina);
  }

  /**
   * Ir a la página anterior
   */
  paginaAnterior(): void {
    this.irAPagina(this.paginaActual() - 1);
  }

  /**
   * Ir a la página siguiente
   */
  paginaSiguiente(): void {
    this.irAPagina(this.paginaActual() + 1);
  }
}