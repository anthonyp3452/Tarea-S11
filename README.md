# REST Authentication App

Una aplicación completa de autenticación con API REST backend y frontend React.

## Características

### Backend
- ✅ API REST con Express.js y TypeScript
- ✅ Ruta POST /login con validación de credenciales
- ✅ Generación de JWT tokens
- ✅ Manejo de errores y respuestas claras
- ✅ CORS configurado para comunicación con frontend
- ✅ Usuarios hardcoded para pruebas

### Frontend
- ✅ Formulario de login con campos email y contraseña
- ✅ Interfaz moderna y responsive
- ✅ Manejo de estados de carga y errores
- ✅ Almacenamiento de token en localStorage
- ✅ Rutas protegidas
- ✅ Dashboard con información del usuario
- ✅ Funcionalidad de logout

## Credenciales de Prueba

```
Email: test@example.com
Password: password123

Email: admin@example.com
Password: admin123
```

## Instalación y Ejecución

### Backend

1. Navegar al directorio del backend:
```bash
cd rest-auth-app/backend
```

2. Instalar dependencias:
```bash
npm install
```

3. Ejecutar en modo desarrollo:
```bash
npm run dev
```

El backend se ejecutará en `http://localhost:5000`

### Frontend

1. Navegar al directorio del frontend:
```bash
cd rest-auth-app/frontend
```

2. Instalar dependencias:
```bash
npm install
```

3. Ejecutar en modo desarrollo:
```bash
npm start
```

El frontend se ejecutará en `http://localhost:3000`

## Estructura del Proyecto

```
rest-auth-app/
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   │   └── auth.controller.ts
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   │   └── auth.service.ts
│   │   ├── app.ts
│   │   └── server.ts
│   ├── package.json
│   └── tsconfig.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── LoginForm.tsx
│   │   │   └── ProtectedRoute.tsx
│   │   ├── hooks/
│   │   │   └── useAuth.ts
│   │   ├── pages/
│   │   │   ├── LoginPage.tsx
│   │   │   └── Dashboard.tsx
│   │   ├── services/
│   │   │   └── api.ts
│   │   ├── App.tsx
│   │   └── index.tsx
│   ├── package.json
│   └── tsconfig.json
└── README.md
```

## API Endpoints

### POST /login
Autentica un usuario y devuelve un token JWT.

**Request:**
```json
{
  "email": "test@example.com",
  "password": "password123"
}
```

**Response (Success):**
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "1",
    "email": "test@example.com"
  }
}
```

**Response (Error):**
```json
{
  "message": "Invalid credentials"
}
```

## Tecnologías Utilizadas

### Backend
- Node.js
- Express.js
- TypeScript
- JWT (jsonwebtoken)
- CORS

### Frontend
- React
- TypeScript
- React Router
- Axios
- CSS-in-JS (estilos inline)

## Funcionalidades Implementadas

1. **Autenticación Básica**: Validación de credenciales con usuarios hardcoded
2. **JWT Tokens**: Generación y validación de tokens de acceso
3. **Frontend Reactivo**: Interfaz de usuario moderna y responsive
4. **Rutas Protegidas**: Protección de rutas que requieren autenticación
5. **Manejo de Estado**: Gestión del estado de autenticación con localStorage
6. **Manejo de Errores**: Respuestas claras de éxito y error
7. **CORS**: Configuración para comunicación entre frontend y backend

## Próximos Pasos (Opcionales)

- [ ] Integración con base de datos real
- [ ] Hash de contraseñas con bcrypt
- [ ] Refresh tokens
- [ ] Registro de usuarios
- [ ] Validación más robusta de inputs
- [ ] Tests unitarios y de integración
- [ ] Dockerización
- [ ] Variables de entorno para configuración

## Entrega

Para la entrega del proyecto, incluir:

1. **PDF con:**
   - Enlace al video en Google Drive (máximo 3 minutos)
   - Enlace al repositorio en GitHub

2. **Video debe mostrar:**
   - Ejecución del backend
   - Ejecución del frontend
   - Proceso de login exitoso
   - Navegación al dashboard
   - Funcionalidad de logout

3. **Repositorio GitHub debe incluir:**
   - Código fuente completo
   - README con instrucciones
   - package.json con todas las dependencias