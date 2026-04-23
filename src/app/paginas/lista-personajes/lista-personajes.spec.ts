import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideRouter } from '@angular/router';
import { ListaPersonajes } from './lista-personajes';

describe('ListaPersonajes', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [ListaPersonajes],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideAnimations(),
        provideRouter([])
      ]
    }).compileComponents();
  });

  it('debe crearse', () => {
    const fixture = TestBed.createComponent(ListaPersonajes);
    expect(fixture.componentInstance).toBeTruthy();
  });
});