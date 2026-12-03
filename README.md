# Musicboard

Centro de gestión para bandas independientes: agenda, disco, media, redes, perfil público y equipo en un solo lugar.

## Cómo correrlo

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # build de producción en dist/
```

Requiere Node 20 o superior.

## La idea, ordenada

El prototipo original tenía 15 páginas sueltas en un mismo menú. Ahora están agrupadas en tres áreas:

| Área | Sección | Qué hace | Venía de |
|---|---|---|---|
| **Mi banda** | Resumen | Próximo show, ensayos, seguidores, avance del disco, novedades y recursos | `index.html`, `dashboard.html` |
| | Agenda | Ensayos y shows en un mismo calendario, con alta de fechas | `ensayos.html`, `shows.html` |
| | Discografía | Temas × instrumentos con estado por pista, maquetas en MP3 | `discos.html`, `prueba excel.html` |
| | Fotos y videos | Galería con carga por arrastre | `fotos.html`, `videos.html` |
| | Redes | Spotify, YouTube, Instagram y Facebook, con gráfico de audiencia | `social.html` |
| | Perfil público | Editor con vista previa en vivo y página pública en `/b/jakks` | `publico.html` |
| **Escena** | Bandas, Salas y locales, Productores | Directorio con búsqueda y filtros | `usuarios.html`, `locales.html`, `productores.html` |
| **Cuenta** | Equipo y permisos | Roles y permisos por área para manager, prensa, etc. | `otros.html` |
| Público | Landing, precios, login y registro | | `pricing.html`, `login.html`, `signup.html` |

También hay un buscador global con <kbd>Ctrl</kbd>+<kbd>K</kbd> que encuentra páginas, fechas, temas y gente de la escena.

## Stack

React 19, TypeScript, Vite, Tailwind CSS 4, Motion (animaciones), lucide-react (íconos), React Router.

## Estructura

```
src/
  data/mock.ts       todos los datos de ejemplo, en un solo lugar
  nav.ts             la arquitectura de la app (menú y buscador)
  components/        shell, buscador, gráficos y componentes base
  pages/             una página por sección
legacy/              el prototipo original en HTML + Bootstrap, como referencia
```

## Próximos pasos

- **Backend y APIs.** Hoy todo sale de `src/data/mock.ts` y los cambios viven en memoria. Cada export de ese archivo es un recurso a servir desde una API.
- **Login real.** Cualquier email entra a la demo.
- **Sincronización de redes.** Las cifras de Redes son de ejemplo hasta conectar las APIs de cada plataforma.
- **Almacenamiento de archivos.** Las fotos, videos y MP3 que se suben se ven solo en ese navegador hasta tener dónde guardarlos.
