import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Paginacion } from './paginacion';

describe('Paginacion', () => {
  let componente: Paginacion;
  let fixture: ComponentFixture<Paginacion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Paginacion]
    }).compileComponents();

    fixture = TestBed.createComponent(Paginacion);
    componente = fixture.componentInstance;

    fixture.componentRef.setInput('paginaActual', 1);
    fixture.componentRef.setInput('totalPaginas', 10);
    fixture.detectChanges();
  });

  it('debe crearse', () => {
    expect(componente).toBeTruthy();
  });

  it('debe deshabilitar "anterior" en la página 1', () => {
    expect(componente.deshabilitarAnterior()).toBe(true);
  });

  it('debe deshabilitar "siguiente" en la última página', () => {
    fixture.componentRef.setInput('paginaActual', 10);
    fixture.detectChanges();
    expect(componente.deshabilitarSiguiente()).toBe(true);
  });

  it('debe emitir cambio de página al ir a una válida', () => {
    spyOn(componente.cambioPagina, 'emit');
    componente.irAPagina(5);
    expect(componente.cambioPagina.emit).toHaveBeenCalledWith(5);
  });

  it('no debe emitir si la página es null (separador)', () => {
    spyOn(componente.cambioPagina, 'emit');
    componente.irAPagina(null);
    expect(componente.cambioPagina.emit).not.toHaveBeenCalled();
  });
});