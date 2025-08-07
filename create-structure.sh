#!/bin/bash

echo "🚀 Creando estructura de Last-Stay..."

# Crear directorios
mkdir -p packages/shared/src/types
mkdir -p packages/api/src/{routes,services,middleware,config,types}
mkdir -p packages/api/test
mkdir -p packages/api-schema/src
mkdir -p packages/web/src/app/provider/{login,register,dashboard,offers/new}
mkdir -p packages/web/src/components/ui
mkdir -p packages/web/src/lib/{api,supabase}

echo "✅ Estructura de directorios creada"

# Crear archivos vacíos principales
touch package.json turbo.json .prettierrc tsconfig.json .eslintrc.js .gitignore README.md

# Crear archivos de cada package
touch packages/shared/{package.json,tsconfig.json}
touch packages/api/{package.json,tsconfig.json,.env.example}
touch packages/api-schema/{package.json,tsconfig.json}
touch packages/web/{package.json,next.config.js,tailwind.config.js,postcss.config.js,tsconfig.json,.env.example}

echo "✅ Archivos base creados"
echo ""
echo "📋 Próximos pasos:"
echo "1. Copia el contenido de cada archivo desde los artifacts de Claude"
echo "2. npm install"
echo "3. Configura los archivos .env"
echo "4. npm run dev"