import { Component, inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Personaje } from '../../nucleo/modelos/personaje.model';

@Component({
  selector: 'app-modal-detalle',
  standalone: true,
  imports: [MatDialogModule, MatButtonModule, MatIconModule],
  templateUrl: './modal-detalle.html',
  styleUrl: './modal-detalle.scss'
})
export class ModalDetalle {

  readonly personaje = inject<Personaje>(MAT_DIALOG_DATA);

  private readonly dialogRef = inject(MatDialogRef<ModalDetalle>);


  cerrar(): void {
    this.dialogRef.close();
  }
}