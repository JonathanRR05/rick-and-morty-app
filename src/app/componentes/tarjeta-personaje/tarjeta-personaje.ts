import { Component, input, output, inject, computed } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Personaje } from '../../nucleo/modelos/personaje.model';
import { PersonajesStore } from '../../nucleo/servicios/personajes-store';


@Component({
  selector: 'app-tarjeta-personaje',
  standalone: true,
  imports: [MatCardModule, MatIconModule, MatButtonModule],
  templateUrl: './tarjeta-personaje.html',
  styleUrl: './tarjeta-personaje.scss'
})
export class TarjetaPersonaje {
  private readonly store = inject(PersonajesStore);

  readonly personaje = input.required<Personaje>();

  readonly abrirDetalle = output<Personaje>();

  readonly esFavorito = computed(() =>
    this.store.favoritos().some(f => f.id === this.personaje().id)
  );

  /**
   * Maneja el click en la tarjeta (abre el modal de detalle)
   */
  alHacerClickEnTarjeta(): void {
    this.abrirDetalle.emit(this.personaje());
  }

  /**
   * Maneja el click en la estrella de favorito
   * stopPropagation evita que se abra el modal al mismo tiempo
   */
  alHacerClickEnFavorito(evento: Event): void {
    evento.stopPropagation();
    this.store.alternarFavorito(this.personaje());
  }
}