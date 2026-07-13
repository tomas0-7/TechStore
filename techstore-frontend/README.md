# TechStore Chile - Proyecto Front-End

## Integrantes
- tomas parra

## Objetivo
Desarrollar una aplicación web responsiva que represente el sitio principal de TechStore utilizando React, HTML, CSS y JavaScript, aplicando buenas prácticas de programación y organización del código.

## Tecnologías Utilizadas
- **Frontend:** React, Vite, CSS3, JavaScript ES6, Lucide-react (íconos).
- **Backend:** Node.js, Express.js.
- **Base de Datos:** MongoDB, Mongoose.

## Estructura del Proyecto
El proyecto está dividido en un backend (`server.js`) y un frontend en React (`/src/components`), manteniendo una arquitectura MERN.

## Instrucciones de Instalación
1. Clonar el repositorio.
2. Iniciar MongoDB localmente .
3. En la terminal del backend (`techstore-backend`): ejecutar `npm install` y luego `node server.js`.
4. En la terminal del frontend (`techstore-frontend`): ejecutar `npm install` y luego `npm run dev`.

## Dificultades Encontradas
La principal dificultad fue la integración entre el estado del frontend en React y el consumo de la API local del backend con MongoDB, además de lograr el diseño responsivo sin romper la grilla.

## Conclusiones
Se implementó un sistema modular en React con gestión de estados locales mediante `useState`, consumiendo exitosamente una API propia conectada a MongoDB. Se cumplieron todos los requerimientos de diseño y funcionalidad.