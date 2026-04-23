import { Component, inject, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { TarjetaPersonaje } from '../../componentes/tarjeta-personaje/tarjeta-personaje';
import { ModalDetalle } from '../../componentes/modal-detalle/modal-detalle';
import { Paginacion } from '../../componentes/paginacion/paginacion';
import { Buscador } from '../../componentes/buscador/buscador';
import { Encabezado } from '../../componentes/encabezado/encabezado';
import { PersonajesStore } from '../../nucleo/servicios/personajes-store';
import { Personaje } from '../../nucleo/modelos/personaje.model';

@Component({
  selector: 'app-lista-personajes',
  standalone: true,
  imports: [TarjetaPersonaje, Paginacion, Buscador, Encabezado],
  templateUrl: './lista-personajes.html',
  styleUrl: './lista-personajes.scss'
})
export class ListaPersonajes implements OnInit {
  protected readonly store = inject(PersonajesStore);
  private readonly dialog = inject(MatDialog);

  ngOnInit(): void {
    this.store.cargarPersonajes(1);
  }

  abrirDetalleDelPersonaje(personaje: Personaje): void {
    this.dialog.open(ModalDetalle, {
      data: personaje,
      panelClass: 'dialog-personalizado',
      autoFocus: false
    });
  }

  cambiarDePagina(pagina: number): void {
    this.store.cambiarPagina(pagina);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  buscarPersonajes(texto: string): void {
    this.store.buscar(texto);
  }
}