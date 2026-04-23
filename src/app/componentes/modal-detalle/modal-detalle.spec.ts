import { TestBed } from '@angular/core/testing';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { provideAnimations } from '@angular/platform-browser/animations';
import { ModalDetalle } from './modal-detalle';
import { Personaje } from '../../nucleo/modelos/personaje.model';

describe('ModalDetalle', () => {
  const personajeMock: Personaje = {
    id: 1, name: 'Rick', status: 'Alive', species: 'Human',
    type: '', gender: 'Male',
    origin: { name: 'Earth', url: '' },
    location: { name: 'Earth', url: '' },
    image: '', episode: [], url: '', created: ''
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ModalDetalle],
      providers: [
        provideAnimations(),
        { provide: MAT_DIALOG_DATA, useValue: personajeMock },
        { provide: MatDialogRef, useValue: { close: jasmine.createSpy('close') } }
      ]
    }).compileComponents();
  });

  it('debe crearse', () => {
    const fixture = TestBed.createComponent(ModalDetalle);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('debe cerrar el modal al llamar cerrar()', () => {
    const fixture = TestBed.createComponent(ModalDetalle);
    const dialogRef = TestBed.inject(MatDialogRef);
    fixture.componentInstance.cerrar();
    expect(dialogRef.close).toHaveBeenCalled();
  });
});