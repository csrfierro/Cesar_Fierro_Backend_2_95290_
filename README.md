# DeportesEventos API

Base arquitectónica de una **API REST** para una plataforma de **eventos e inscripciones deportivas**, desarrollada como parte del curso **Programación Backend II: Diseño y Arquitectura Backend** — Comisión **95290** (Coder House).

El objetivo de esta entrega es dejar armado un **punto de partida sólido**: un servidor Express organizado por capas, listo para escalar en las próximas entregas (autenticación con JWT, roles, gestión de eventos, inscripciones, control de cupos y notificaciones).

---

## Temática

Plataforma de **eventos e inscripciones deportivas**: registro de partidos, torneos, carreras y otras competiciones, con gestión de usuarios y sus inscripciones.

---

## Tecnologías

- **Node.js** + **Express** (con módulos ES: `import` / `export`)
- **Mongoose** (esquemas base para MongoDB)
- **dotenv** (variables de entorno)
- **nodemon** (recarga automática durante el desarrollo)

---

## Instalación

1. Clonar el repositorio:

```bash
git clone <url-del-repositorio>
deporteseventos-api
```

2. Instalar las dependencias:

```bash
npm install
```

---

## Configuración de variables de entorno

1. Crear un archivo `.env` basado en `.env.example`:

```bash
cp .env.example .env
```

2. Editar el archivo `.env` con tus valores. Se usan las siguientes variables:

| Variable    | Descripción                                              |
| ----------- | -------------------------------------------------------- |
| `PORT`      | Puerto en el que escucha el servidor (ej. `4000`)        |
| `NODE_ENV`  | Entorno de ejecución: `development` o `production`       |
| `MONGO_URL` | URL de conexión a MongoDB (ej. `mongodb://127.0.0.1:27017/deporteseventos`) |
| `JWT_SECRET`| Clave secreta para firmar tokens JWT (entregas futuras)  |

> ⚠️ El archivo `.env` **no** se sube al repositorio (está en `.gitignore`).

---

## Cómo ejecutar

- **Modo desarrollo** (con recarga automática):

```bash
npm run dev
```

- **Modo producción**:

```bash
npm start
```

El servidor arranca en el puerto indicado por `PORT` (por defecto `4000`).

---

## Estructura de carpetas

```
deporteseventos-api/
├── .env.example              # PORT, NODE_ENV, MONGO_URL, JWT_SECRET
├── .gitignore                # excluye .env, node_modules, logs
├── package.json
└── README.md
│
└── 📁 src/
    │
    ├── app.js                # ⚙️ Configura Express (NO levanta el server)
    ├── server.js             # 🚀 Levanta el servidor (app.listen)
    │
    ├── config/
    │   ├── env.js            # Valida y expone variables de entorno
    │   └── logger.js         # Registro simple de mensajes (info/error/http)
    │
    ├── routes/
    │   ├── Event.router.js   # GET /api/events
    │   └── Users.router.js    # GET /api/users (lista), POST /api/users (crear)
    │
    ├── controllers/
    │   ├── Event.controller.js   # getEvents
    │   └── UsersController.js    # getUsers, createUser
    │
    ├── services/
    │   └── Event.service.js      # Lógica de negocio
    │
    ├── repositories/
    │   └── Event.repository.js   # Acceso y mapeo de datos
    │
    ├── dao/
    │   └── Event.dao.js          # Acceso a base de datos (Mongoose)
    │
    ├── models/
    │   ├── User.js               # Campos mínimos del usuario
    │   └── Event.js              # Campos mínimos del evento
    │
    ├── middlewares/
    │   ├── notFound.js           # 404 – ruta no encontrada
    │   └── errorHandler.js       # Manejo centralizado de errores
    │
    └── utils/
        ├── ApiResponse.js        # Estandariza respuestas JSON
        └── AppError.js           # Errores personalizados
```

---

## Rutas disponibles

| Método | Ruta              | Respuesta                                             |
| ------ | ----------------- | ----------------------------------------------------- |
| `GET`  | `/api/health`     | `200 { "status": "ok", "message": "Servicio activo" }`|
| `GET`  | `/api/events`     | `200 { "status": "success", "payload": [] }` (lista vacía, sin lógica todavía) |
| `GET`  | `/api/users`    | `200 { "status": "success", "payload": [...] }` (lista de usuarios) |
| `POST` | `/api/users`    | `201 { "status": "success", "payload": { ...usuario } }` (crear usuario) |

---

## Cómo funciona una petición (arquitectura por capas)

```
Petición HTTP
      │
      ▼
routes  ──►  controller  ──►  service  ──►  repository  ──►  dao  ──►  model (Mongoose)
      │
      ▼
ApiResponse ──►  Respuesta JSON
```

- **routes/**: definen las rutas y métodos HTTP.
- **controllers/**: reciben la petición, llaman al servicio y devuelven la respuesta.
- **services/**: lógica de negocio.
- **repositories/**: capa intermedia entre el servicio y el acceso a datos.
- **dao/**: consulta directa a la base de datos.
- **models/**: esquemas Mongoose (User, Event).

---

## Notas

- El proyecto usa **módulos ES** (`import` / `export`), por eso `package.json` tiene `"type": "module"`.
- El logger (`src/config/logger.js`) es simple y se usa en `app.js` (para registrar peticiones) y en `errorHandler.js` (para registrar errores).
- En entregas futuras se agregarán autenticación, roles, gestión de eventos, inscripciones y notificaciones.
