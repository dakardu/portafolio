# Portfolio DevOps & Cloud - Roadmap

## Objetivo

Construir un portfolio técnico moderno que muestre automáticamente mis proyectos de GitHub mediante una API desarrollada en Node.js, almacenando información en MongoDB y desplegado mediante Docker.

## Navegación

- Home
- Projects
- Stack
- Contact

---

## Fase 1 - Backend API

### Tecnologías

- Node.js
- Express
- MongoDB
- Mongoose

### Endpoints

```http
GET /projects
GET /projects/:id
POST /projects
PUT /projects/:id
DELETE /projects/:id
```

### Objetivo

Crear una API REST funcional conectada a MongoDB.

---

## Fase 2 - Integración con GitHub

### Objetivo

Sincronizar automáticamente los repositorios de GitHub con MongoDB.

### Endpoint

```http
POST /projects/sync
```

### Flujo

1. Leer repositorios desde GitHub API.
2. Extraer información relevante.
3. Guardar o actualizar documentos en MongoDB.

---

## Fase 3 - Dockerización

### Componentes

- Frontend
- Backend API
- MongoDB

### Arquitectura

```text
Frontend
   |
Backend API
   |
MongoDB
```

### Objetivo

Ejecutar toda la aplicación mediante Docker Compose.

---

## Fase 4 - Frontend

### Tecnologías

- React
- Vite
- TailwindCSS

### Secciones

- Home
- Projects
- Stack
- Contact

### Objetivo

Crear una interfaz moderna y responsive.

---

## Fase 5 - Portfolio Profesional

Cada proyecto deberá mostrar:

- Nombre
- Descripción
- Tecnologías
- Captura
- Arquitectura
- Enlace GitHub
- Estado

### Ejemplo de Arquitectura

```text
Client
  |
Nginx
  |
Node.js API
  |
MongoDB
```

---

## Fase 6 - CI/CD

### Herramientas

- GitHub Actions
- Docker

### Pipeline

```text
Git Push
   |
GitHub Actions
   |
Build Docker Image
   |
Deploy
```

### Objetivo

Automatizar pruebas, construcción y despliegue.

---

## Mejoras Futuras

- Dashboard de administración
- GitHub Webhooks
- Sistema de etiquetas
- Búsquedas avanzadas
- Redis Cache
- Analytics

---

## Objetivo Final

Crear una plataforma que demuestre conocimientos reales en:

- Cloud Computing
- Docker
- DevOps
- Node.js
- MongoDB
- APIs REST
- CI/CD
- Arquitecturas Multi-Cloud

## Comprobaciones pendientes y rura a seguir

1. Sincronización y datos

Revisar portafolioProjectSyncService.js, comprobar la integridad de los datos y evitar que GitHub sobrescriba el contenido editorial.

2. Automatización horaria
   Verificar que node-cron ejecuta realmente la sincronización cada hora y mantener el botón manual SYNC.

3. Panel de administración
   Completar y mejorar las operaciones CRUD y la gestión de proyectos.

4. Portfolio público
   Mejorar la presentación de los proyectos, tecnologías, arquitecturas y enlaces.

5. Seguridad y calidad
   Revisar autenticación, autorización, validaciones y tratamiento de errores.

## Plan de evolución del editor

Lo organizaremos por etapas para no mezclar problemas ni romper lo que ya funciona.

Etapa 1. Corregir el formulario actual
Ajustar los nombres de los campos al esquema de Mongoose, corregir los booleanos y resolver el error de guardado.
Prioridad actual

Etapa 2. Contenido editorial
Título, slug, subtítulo, resumen, descripción, estado, dificultad, publicación, destacado y orden de visualización.

Etapa 3. Tecnologías y arquitectura
Tecnologías con categoría y nivel, patrón arquitectónico, descripción y lista de aspectos destacados.

Etapa 4. Recursos multimedia
Imagen de portada, galería de imágenes, diagramas y vídeos, respetando la estructura definida en el esquema.

Etapa 5. Validación y seguridad
Validaciones de formularios, errores claros, protección de campos y comprobación del guardado y la sincronización.
