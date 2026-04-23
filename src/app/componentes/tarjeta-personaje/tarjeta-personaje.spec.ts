import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { TarjetaPersonaje } from './tarjeta-personaje';
import { PersonajesStore } from '../../nucleo/servicios/personajes-store';
import { Personaje } from '../../nucleo/modelos/personaje.model';

describe('TarjetaPersonaje', () => {
  let componente: TarjetaPersonaje;
  let fixture: ComponentFixture<TarjetaPersonaje>;
  let store: PersonajesStore;

  const personajeMock: Personaje = {
    id: 1,
    name: 'Rick Sanchez',
    status: 'Alive',
    species: 'Human',
    type: '',
    gender: 'Male',
    origin: { name: 'Earth', url: '' },
    location: { name: 'Earth', url: '' },
    image: 'https://rickandmortyapi.com/api/character/avatar/1.jpeg',
    episode: [],
    url: '',
    created: ''
  };

  beforeEach(async () => {
    localStorage.clear();

    await TestBed.configureTestingModule({
      imports: [TarjetaPersonaje],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideAnimationsAsync()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(TarjetaPersonaje);
    componente = fixture.componentInstance;
    store = TestBed.inject(PersonajesStore);

    fixture.componentRef.setInput('personaje', personajeMock);
    fixture.detectChanges();
  });

  it('debe crearse correctamente', () => {
    expect(componente).toBeTruthy();
  });

  it('debe mostrar el nombre del personaje', () => {
    const elemento = fixture.nativeElement as HTMLElement;
    expect(elemento.textContent).toContain('Rick Sanchez');
  });

  it('debe mostrar la imagen del personaje', () => {
    const img = fixture.nativeElement.querySelector('img') as HTMLImageElement;
    expect(img).toBeTruthy();
    expect(img.src).toBe(personajeMock.image);
    expect(img.alt).toBe(personajeMock.name);
  });

  it('debe emitir evento al hacer click en la tarjeta', () => {
    spyOn(componente.abrirDetalle, 'emit');

    const tarjeta = fixture.nativeElement.querySelector('.tarjeta') as HTMLElement;
    tarjeta.click();

    expect(componente.abrirDetalle.emit).toHaveBeenCalledWith(personajeMock);
  });

  it('debe alternar el favorito al hacer click en la estrella', () => {
    spyOn(store, 'alternarFavorito');

    const boton = fixture.nativeElement.querySelector('.boton-favorito') as HTMLButtonElement;
    boton.click();

    expect(store.alternarFavorito).toHaveBeenCalledWith(personajeMock);
  });

  it('NO debe emitir el evento de abrirDetalle cuando se hace click en la estrella', () => {
    spyOn(componente.abrirDetalle, 'emit');

    const boton = fixture.nativeElement.querySelector('.boton-favorito') as HTMLButtonElement;
    boton.click();

    expect(componente.abrirDetalle.emit).not.toHaveBeenCalled();
  });

  it('debe reflejar correctamente si el personaje está en favoritos', () => {
    expect(componente.esFavorito()).toBe(false);

    store.alternarFavorito(personajeMock);
    fixture.detectChanges();

    expect(componente.esFavorito()).toBe(true);
  });
});