import { Component, output, OnInit, OnDestroy } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { debounceTime, distinctUntilChanged, Subject, takeUntil } from 'rxjs';


@Component({
  selector: 'app-buscador',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule
  ],
  templateUrl: './buscador.html',
  styleUrl: './buscador.scss'
})
export class Buscador implements OnInit, OnDestroy {
  readonly cambioBusqueda = output<string>();

  readonly controlBusqueda = new FormControl<string>('', { nonNullable: true });

  private readonly destruir$ = new Subject<void>();

  ngOnInit(): void {
 
    this.controlBusqueda.valueChanges
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        takeUntil(this.destruir$)
      )
      .subscribe(valor => {
        this.cambioBusqueda.emit(valor.trim());
      });
  }

  ngOnDestroy(): void {
    this.destruir$.next();
    this.destruir$.complete();
  }
}