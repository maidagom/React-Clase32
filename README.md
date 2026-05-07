# Clase React - Dragon Ball App

Este proyecto es una aplicación de React creada con Vite que permite explorar personajes del universo de Dragon Ball utilizando la [Dragon Ball API](https://dragonball-api.com/).

## 🚀 Características

- **Explorador de Personajes:** Listado de personajes con imágenes y detalles básicos.
- **Paginación:** Navegación fluida a través de las diferentes páginas de la API.
- **Detalle de Personaje:** Información extendida de cada guerrero.
- **Formulario de Contacto:** Sección para enviar mensajes (integrado con el servidor local).
- **Backend Simple:** Un servidor Node.js básico para gestionar datos de contacto.

## 🛠️ Tecnologías

- **Frontend:**
  - React 19
  - Vite
  - React Router DOM v5
  - SweetAlert2 (para notificaciones)
  - CSS3 (Diseño responsivo)
- **Backend:**
  - Node.js (Servidor HTTP nativo)

## 📦 Instalación y Configuración

### Requisitos previos
- Node.js instalado (versión recomendada LTS).

### Pasos

1. **Clonar el repositorio o descargar los archivos.**
2. **Instalar las dependencias del frontend:**
   ```bash
   npm install
   ```

## 🏃 Ejecución

### 1. Iniciar el Frontend (Vite)
```bash
npm run dev
```
La aplicación estará disponible en `http://localhost:5173`.

### 2. Iniciar el Servidor Backend
En una terminal aparte, navega a la carpeta `servidor` y ejecuta:
```bash
node servidor/server.js
```
El servidor escuchará en `http://localhost:3001`.

## 📂 Estructura del Proyecto

- `src/`: Contiene el código fuente de React.
  - `componentes/`: Componentes reutilizables como Tarjeta, Menú y Paginación.
  - `páginas/`: Componentes de página (Inicio, Contacto, Blog, Detalle).
  - `data/`: Archivos de datos locales.
  - `utils/`: Utilidades de almacenamiento y llamadas API.
- `servidor/`: Backend simple en Node.js.
- `public/`: Activos estáticos.

---
Proyecto desarrollado como parte de la Clase de React.
