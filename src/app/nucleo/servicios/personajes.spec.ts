import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting, HttpTestingController } from '@angular/common/http/testing';
import { PersonajesService } from './personajes';
import { RespuestaPersonajes } from '../modelos/respuesta-api.model';

describe('PersonajesService', () => {
  let servicio: PersonajesService;
  let httpMock: HttpTestingController;

  const URL_BASE = 'https://rickandmortyapi.com/api/character';

  const respuestaMock: RespuestaPersonajes = {
    info: { count: 826, pages: 42, next: 'url-siguiente', prev: null },
    results: []
  };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    servicio = TestBed.inject(PersonajesService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('debe crearse correctamente', () => {
    expect(servicio).toBeTruthy();
  });

  it('debe pedir la página 1 por defecto cuando no se pasa parámetro', () => {
    servicio.obtenerPersonajes().subscribe();

    const req = httpMock.expectOne(r => r.url === URL_BASE);
    expect(req.request.method).toBe('GET');
    expect(req.request.params.get('page')).toBe('1');
    expect(req.request.params.get('name')).toBeNull();

    req.flush(respuestaMock);
  });

  it('debe pedir una página específica cuando se pasa como parámetro', () => {
    servicio.obtenerPersonajes(3).subscribe();

    const req = httpMock.expectOne(r => r.url === URL_BASE);
    expect(req.request.params.get('page')).toBe('3');

    req.flush(respuestaMock);
  });

  it('debe incluir el parámetro name cuando se pasa texto de búsqueda', () => {
    servicio.obtenerPersonajes(1, 'rick').subscribe();

    const req = httpMock.expectOne(r => r.url === URL_BASE);
    expect(req.request.params.get('name')).toBe('rick');

    req.flush(respuestaMock);
  });

  it('NO debe incluir el parámetro name cuando se pasa texto vacío', () => {
    servicio.obtenerPersonajes(1, '').subscribe();

    const req = httpMock.expectOne(r => r.url === URL_BASE);
    expect(req.request.params.get('name')).toBeNull();

    req.flush(respuestaMock);
  });

  it('debe hacer trim al texto de búsqueda (ignorar espacios al inicio/fin)', () => {
    servicio.obtenerPersonajes(1, '  morty  ').subscribe();

    const req = httpMock.expectOne(r => r.url === URL_BASE);
    expect(req.request.params.get('name')).toBe('morty');

    req.flush(respuestaMock);
  });

  it('debe devolver la respuesta tipada correctamente', () => {
    servicio.obtenerPersonajes().subscribe(respuesta => {
      expect(respuesta.info.count).toBe(826);
      expect(respuesta.info.pages).toBe(42);
      expect(respuesta.results).toEqual([]);
    });

    const req = httpMock.expectOne(r => r.url === URL_BASE);
    req.flush(respuestaMock);
  });
});