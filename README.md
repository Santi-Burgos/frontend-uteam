# Prueba Técnica uTeam - React

Aplicación desarrollada con React y Vite que implementa un CRUD de publicaciones consumiendo la API pública JSONPlaceholder.

## Funcionalidades

- Listar publicaciones.
- Crear publicaciones.
- Editar publicaciones.
- Eliminar publicaciones.
- Ver el detalle de una publicación.
- Mostrar comentarios asociados a una publicación.

## Tecnologías utilizadas

- React 19
- Vite
- JavaScript
- CSS
- Fetch API

### Organización

- `actions.js`: funciones para consumir la API.
- `api.js`: configuración de la URL base.
- `Posts`: listado principal de publicaciones.
- `PostForm`: formulario de alta y edición.
- `PostItem`: representación individual de una publicación.
- `ShowPost`: detalle de una publicación y sus comentarios.

## Instalación

```bash
npm install
```

## Ejecución

```bash
npm run dev
```

La aplicación quedará disponible en la URL indicada por Vite (generalmente `http://localhost:5173`).

## API utilizada

- JSONPlaceholder: https://jsonplaceholder.typicode.com