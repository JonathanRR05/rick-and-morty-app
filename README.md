#  Rick and Morty - Base de datos de personajes

Aplicación web desarrollada con **Angular 20** que consume la [Rick and Morty API](https://rickandmortyapi.com/) para mostrar, buscar y gestionar favoritos de personajes.

Prueba técnica frontend para **Singular**.

##  Demo en vivo

🔗 **[https://rick-morty-jonathan-reyes-rea.netlify.app](https://rick-morty-jonathan-reyes-rea.netlify.app)**

## ✨ Funcionalidades

### Obligatorias 
- Consumo de la Rick and Morty API
- Lista con los primeros 20 personajes
- Modal con información detallada de cada personaje
- Agregar/eliminar personajes de favoritos
- Sección aparte con lista de favoritos
- Modal de detalles también en favoritos
- Eliminar personajes de la lista de favoritos

### Deseables 
- **Paginación** con navegación entre las 42 páginas disponibles (826 personajes)
- **Buscador en tiempo real** con debounce de 300ms (filtra mediante el endpoint de la API)
- **Arquitectura modular** basada en componentes reutilizables
- **Estado global** con Signals de Angular 20
- **Pruebas unitarias** con Karma + Jasmine (37 tests)

### Extras 
- **Persistencia de favoritos** en `localStorage` mediante `effect()` de Signals
- **Lazy loading** de rutas
- **Control Flow moderno** (`@if`, `@for`, `@else`) de Angular 17+
- **Signal Inputs/Outputs** (`input.required()`, `output()`)
- Paginación local en la vista de favoritos (sin peticiones HTTP innecesarias)
- Diseño responsive (mobile, tablet, desktop)
- Accesibilidad con `aria-label` y `aria-current`

##  Stack técnico

- **Framework:** Angular 20.3.x
- **Estilos:** Angular Material + SCSS
- **Estado:** Signals (API nativa de Angular, sin librerías externas)
- **HTTP:** `HttpClient` + RxJS
- **Testing:** Karma + Jasmine
- **Arquitectura:** Standalone components (sin NgModules)
- **Deploy:** Netlify

##  Estructura del proyecto

src/app/
├── nucleo/                    # Lógica central
│   ├── modelos/               # Interfaces TypeScript
│   │   ├── personaje.model.ts
│   │   └── respuesta-api.model.ts
│   └── servicios/
│       ├── personajes.ts          # Servicio HTTP
│       └── personajes-store.ts    # Store global con Signals
│
├── componentes/               # Componentes reutilizables
│   ├── tarjeta-personaje/
│   ├── modal-detalle/
│   ├── buscador/
│   ├── paginacion/
│   └── encabezado/
│
├── paginas/                   # Vistas principales
│   ├── lista-personajes/      # Ruta /
│   └── favoritos/             # Ruta /favoritos
│
├── app.config.ts
├── app.routes.ts
└── app.ts

##  Cómo correr el proyecto

### Requisitos previos
- Node.js 18+
- npm 9+
- Angular CLI 20+

### Instalación

```bash
# Clonar el repositorio
git clone https://github.com/JonathanRR05/rick-and-morty-app.git
cd rick-and-morty-app

# Instalar dependencias
npm install

# Correr en modo desarrollo
ng serve -o
```

La aplicación estará disponible en `http://localhost:4200`.

### Correr las pruebas

```bash
ng test
```

Se abrirá Karma en el navegador con los 37 tests. Todos deben pasar en verde ✅.

### Build de producción

```bash
ng build
```

Los archivos compilados se generan en `dist/rick-and-morty-app/`.

##  Decisiones técnicas

### ¿Por qué Signals y no NgRx?
Para una app de este tamaño, Signals ofrece:
- Menor boilerplate
- API nativa de Angular, sin dependencias externas
- Reactividad granular y eficiente
- `effect()` permite sincronizar con `localStorage` de forma declarativa

### ¿Por qué búsqueda con debounce?
Sin debounce, escribir "Rick" haría 4 peticiones HTTP (una por cada letra). Con `debounceTime(300)`, solo se hace 1 petición tras 300ms de inactividad, reduciendo carga en la API y mejorando la UX.

### ¿Por qué paginación local en favoritos?
Los favoritos están en memoria (y en `localStorage`). Paginar localmente evita peticiones HTTP innecesarias y es instantáneo.

### ¿Por qué lazy loading?
Cada ruta carga su componente sólo cuando se visita. Mejora el tiempo de carga inicial y el bundle splitting.

## Autor

**Jonathan Reyes Rea**
- GitHub: [@JonathanRR05](https://github.com/JonathanRR05)

---

*Prueba técnica frontend - Singular | 2026*