# Trabajo Práctico Final - Aplicaciones Híbridas

## Descripción

Aplicación Full Stack desarrollada con Node.js, Express, React y MongoDB.

El sistema permite administrar personajes y proyectos, incluyendo autenticación mediante JWT, carga de imágenes, asignación de proyectos favoritos y proyectos creados por cada personaje.

---

## Tecnologías utilizadas

### Frontend
- React
- React Router
- React Hook Form
- Bootstrap
- Socket.IO Client
- JWT Decode

### Backend
- Node.js
- Express
- MongoDB
- Multer
- Sharp
- JWT
- Bcrypt
- Socket.IO
- Swagger

---

## Funcionalidades

### Usuarios
- Registro
- Login
- Autenticación mediante JWT
- Roles (Usuario, Admin y SuperAdmin)

### Personajes
- Listado
- Alta
- Modificación
- Eliminación
- Carga y reemplazo de imágenes
- Detalle completo
- Asignación de proyectos favoritos
- Asignación de proyectos creados

### Proyectos
- Alta
- Baja lógica
- Modificación
- Detalle
- Relación con personajes

---

## API

La documentación de la API se encuentra disponible mediante Swagger.

```
http://localhost:3333/api-docs
```

---

## Instalación

### Clonar el repositorio

```bash
git clone <URL_DEL_REPOSITORIO>
```

### Backend

```bash
cd back
npm install
npm start
```

### Frontend

```bash
cd front
npm install
npm run dev
```

---

## Base de datos

La aplicación utiliza MongoDB Atlas.

Las credenciales de conexión se encuentran configuradas mediante variables de entorno.

---

## TP2 Aplicaciones híbridas
