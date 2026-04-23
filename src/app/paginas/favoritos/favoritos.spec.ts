import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideAnimations } from '@angular/platform-browser/animations';
import { provideRouter } from '@angular/router';
import { Favoritos } from './favoritos';

describe('Favoritos', () => {
  beforeEach(async () => {
    localStorage.clear();
    await TestBed.configureTestingModule({
      imports: [Favoritos],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        provideAnimations(),
        provideRouter([])
      ]
    }).compileComponents();
  });

  it('debe crearse', () => {
    const fixture = TestBed.createComponent(Favoritos);
    expect(fixture.componentInstance).toBeTruthy();
  });
});