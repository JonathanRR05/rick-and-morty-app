import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { PersonajesStore } from './personajes-store';
import { Personaje } from '../modelos/personaje.model';

describe('PersonajesStore', () => {
  let store: PersonajesStore;

  const crearPersonaje = (id: number, name: string = `Personaje ${id}`): Personaje => ({
    id,
    name,
    status: 'Alive',
    species: 'Human',
    type: '',
    gender: 'Male',
    origin: { name: 'Earth', url: '' },
    location: { name: 'Earth', url: '' },
    image: 'imagen.jpg',
    episode: [],
    url: '',
    created: ''
  });

  beforeEach(() => {
    localStorage.clear();

    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    });
    store = TestBed.inject(PersonajesStore);
  });

  it('debe crearse correctamente', () => {
    expect(store).toBeTruthy();
  });

  it('debe iniciar con lista de personajes vacía', () => {
    expect(store.personajes()).toEqual([]);
  });

  it('debe iniciar con lista de favoritos vacía si no hay nada en localStorage', () => {
    expect(store.favoritos()).toEqual([]);
    expect(store.cantidadFavoritos()).toBe(0);
  });

  it('debe iniciar en página 1', () => {
    expect(store.paginaActual()).toBe(1);
  });


  describe('Gestión de favoritos', () => {
    it('debe agregar un personaje a favoritos', () => {
      const rick = crearPersonaje(1, 'Rick Sanchez');

      store.alternarFavorito(rick);

      expect(store.favoritos().length).toBe(1);
      expect(store.favoritos()[0].id).toBe(1);
      expect(store.cantidadFavoritos()).toBe(1);
    });

    it('debe quitar un personaje si ya estaba en favoritos (toggle)', () => {
      const rick = crearPersonaje(1, 'Rick Sanchez');

      store.alternarFavorito(rick);  
      store.alternarFavorito(rick);  

      expect(store.favoritos().length).toBe(0);
    });

    it('debe identificar correctamente si un personaje es favorito', () => {
      const rick = crearPersonaje(1);

      expect(store.esFavorito(1)).toBe(false);

      store.alternarFavorito(rick);

      expect(store.esFavorito(1)).toBe(true);
      expect(store.esFavorito(999)).toBe(false);
    });

    it('debe eliminar un favorito específico por id', () => {
      store.alternarFavorito(crearPersonaje(1));
      store.alternarFavorito(crearPersonaje(2));
      store.alternarFavorito(crearPersonaje(3));

      store.eliminarFavorito(2);

      expect(store.favoritos().length).toBe(2);
      expect(store.esFavorito(2)).toBe(false);
      expect(store.esFavorito(1)).toBe(true);
      expect(store.esFavorito(3)).toBe(true);
    });

    it('debe manejar varios favoritos sin duplicados', () => {
      const rick = crearPersonaje(1);
      const morty = crearPersonaje(2);

      store.alternarFavorito(rick);
      store.alternarFavorito(morty);
      store.alternarFavorito(rick);  

      expect(store.favoritos().length).toBe(1);
      expect(store.favoritos()[0].id).toBe(2);
    });
  });


  describe('Persistencia en localStorage', () => {
    it('debe guardar los favoritos en localStorage cuando se agregan', (done) => {
      const rick = crearPersonaje(1, 'Rick Sanchez');
      store.alternarFavorito(rick);

      setTimeout(() => {
        const guardado = localStorage.getItem('rick-morty-favoritos');
        expect(guardado).toBeTruthy();
        const parseado = JSON.parse(guardado!);
        expect(parseado.length).toBe(1);
        expect(parseado[0].id).toBe(1);
        done();
      }, 0);
    });

    it('debe cargar favoritos desde localStorage al iniciar', () => {
      const favoritosPrevios = [crearPersonaje(1), crearPersonaje(2)];
      localStorage.setItem('rick-morty-favoritos', JSON.stringify(favoritosPrevios));

      TestBed.resetTestingModule();
      TestBed.configureTestingModule({
        providers: [provideHttpClient(), provideHttpClientTesting()]
      });
      const nuevoStore = TestBed.inject(PersonajesStore);

      expect(nuevoStore.favoritos().length).toBe(2);
    });
  });
});