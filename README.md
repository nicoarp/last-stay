# Last-Stay - MVP

Plataforma que conecta viajeros con alojamientos que tienen habitaciones de última hora disponibles.

## 🚀 Inicio Rápido

### Prerrequisitos

- Node.js 18+
- npm 9+
- Cuenta en Supabase

### Instalación

1. **Clonar el repositorio**
```bash
git clone [tu-repo]
cd last-stay
```

2. **Instalar dependencias**
```bash
npm install
```

3. **Configurar Supabase**

Ve a [supabase.com](https://supabase.com) y crea un proyecto. Luego ejecuta el SQL del esquema en el SQL Editor.

4. **Configurar variables de entorno**

Crea los archivos `.env` en cada package:

**packages/api/.env**
```env
SUPABASE_URL=https://tu-proyecto.supabase.co
SUPABASE_SERVICE_KEY=tu-service-key
PORT=3001
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

**packages/web/.env.local**
```env
NEXT_PUBLIC_SUPABASE_URL=https://tu-proyecto.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=tu-anon-key
NEXT_PUBLIC_API_URL=http://localhost:3001/api
```

5. **Iniciar el desarrollo**
```bash
npm run dev
```

Esto iniciará:
- API en http://localhost:3001
- Web en http://localhost:3000

## 📁 Estructura del Proyecto

```
last-stay/
├── packages/
│   ├── api/          # Backend Express + Supabase
│   ├── web/          # Frontend Next.js 14
│   ├── shared/       # Tipos compartidos
│   └── api-schema/   # Esquemas de validación
├── turbo.json        # Configuración Turborepo
└── package.json      # Dependencias root
```

## 🔧 Comandos Disponibles

- `npm run dev` - Inicia todos los servicios en modo desarrollo
- `npm run build` - Construye todos los packages
- `npm run test` - Ejecuta todos los tests
- `npm run lint` - Ejecuta el linter
- `npm run format` - Formatea el código con Prettier

## 🌟 Funcionalidades del MVP

### Para Proveedores:
- ✅ Registro y login
- ✅ Dashboard con estadísticas
- ✅ Crear ofertas de última hora
- ✅ Gestionar ofertas activas
- ✅ Sistema de expiración automática

### Para Viajeros:
- 🚧 Explorar ofertas activas
- 🚧 Filtrar por ciudad, fecha, precio
- 🚧 Ver detalles de ofertas
- 🚧 Simulación de reservas

## 🛠️ Stack Tecnológico

- **Frontend**: Next.js 14, TypeScript, TailwindCSS, Shadcn/UI
- **Backend**: Express.js, TypeScript, Supabase
- **Base de datos**: PostgreSQL (Supabase)
- **Autenticación**: Supabase Auth
- **Monorepo**: Turborepo

## 📝 Notas de Desarrollo

- Usa branded types para IDs (`UserId`, `ProviderId`, etc.)
- Sigue TDD: test primero, implementación después
- Prefiere funciones simples y testables sobre clases
- Los tests unitarios van junto al código fuente
- Los tests de integración van en `/test`

## 🚀 Próximos Pasos

1. Completar el flujo del viajero
2. Implementar sistema de notificaciones
3. Agregar geolocalización
4. Mejorar el sistema de imágenes
5. Implementar pagos (simulados para MVP)

## 📄 Licencia

Proyecto privado - Todos los derechos reservados