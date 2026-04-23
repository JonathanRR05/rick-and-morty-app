import { Component, input, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';
import { PersonajesStore } from '../../nucleo/servicios/personajes-store';


@Component({
  selector: 'app-encabezado',
  standalone: true,
  imports: [RouterLink, MatIconModule],
  templateUrl: './encabezado.html',
  styleUrl: './encabezado.scss'
})
export class Encabezado {
  protected readonly store = inject(PersonajesStore);
  private readonly router = inject(Router);

  readonly enFavoritos = input<boolean>(false);

  readonly mostrarVolver = input<boolean>(false);
}