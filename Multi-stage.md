# Docker Multi-Stage Builds

## ¿Qué es Multi-Stage?

Multi-stage builds es una técnica que permite usar **múltiples etapas FROM** en un mismo Dockerfile. Cada etapa puede copiar artefactos de etapas anteriores, pero la imagen final solo contiene lo de la última etapa.
El contenedor final es más pequeño, porque no lleva herramientas de compilación ni dependencias de desarrollo.

## Sintaxis Básica

```dockerfile
# Etapa 1: Nombre con "AS"(esto quiere decir que estamos noombrando una etapa)
FROM node:24-alpine AS build
# ... comandos de construcción ...

# Etapa 2: Nueva imagen
FROM node:24-alpine AS production
# Copiar desde la etapa anterior
COPY --from=build /app/dist ./dist
```

## Ejemplo Completo: Backend Node.js

```dockerfile
# ============================================
# ETAPA 1: BUILD (Construcción)
# ============================================
FROM node:24-alpine AS build

WORKDIR /app

# Copiar archivos de dependencias
COPY package*.json ./

# Instalar TODAS las dependencias (dev + producción): Instala dependencias exactamente como están en package-lock.json y no lo modifica nunca al contrario que npm install que instala dependencias según el package.json y actualiza package-lock.json si algo cambia
RUN npm ci

# Copiar código fuente
COPY . .
# Construir la aplicación
RUN npm run build

# ============================================
# ETAPA 2: PRODUCTION (Producción)
# ============================================
FROM node:24-alpine AS production
#se vuelve a usar un FROM porque cada FROM crea una nueva etapa independiente (es como crear una nueva capa base)
WORKDIR /app

# Copiar solo package.json
COPY package*.json ./

# Instalar SOLO dependencias de producción.El npm ci (clean install o instalación limpia) instala las dependencias exactamente como están en package-lock.json y no lo modifica nunca.Instala solo las dependencias de producción.
RUN npm ci --only=production

# Copiar archivos necesarios desde build
COPY --from=build /app .

# Usuario no privilegiado
# Crear un usuario es recomendable para entornos de producción por seguridad.
# Por defecto, los contenedores Docker se ejecutan como root y si un atacante
# logra ejecutar código malicioso dentro del contenedor, tendría privilegios de root,
# lo que representa un gran riesgo de seguridad.
# En un entorno de desarrollo no es necesario crear un usuario no privilegiado,
# pero en producción es una buena práctica de seguridad.
# En docker por defecto, los contenedores se ejecutan como root, lo cual no es seguro para aplicaciones en producción.Si indicamos un usuario no privilegiado, limitamos los permisos del contenedor y reducimos riesgos de seguridad.



RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodejs -u 1001 && \
    chown -R nodejs:nodejs /app

USER nodejs

EXPOSE 5000

HEALTHCHECK --interval=30s --timeout=3s --retries=3 \
    CMD node -e "require('http').get('http://localhost:5000/health', (r) => {process.exit(r.statusCode === 200 ? 0 : 1)})" || exit 1

CMD ["node", "server.js"]
```

## Ventajas del Multi-Stage

### 1. **Imágenes más pequeñas**

### 2. **Mayor seguridad**

### 3. **Mejor organización**

- Separa claramente: construcción vs ejecución
- Código más legible y mantenible

### 4. **Optimización de caché**

## Cuándo Usar Multi-Stage

### ✅ SÍ usar cuando:

- Proyecto para **producción**
- Usas TypeScript u otro lenguaje que necesita compilación
- Tienes muchas devDependencies
- Necesitas optimizar tamaño de imagen
- Requieres máxima seguridad

### ❌ NO necesario cuando:

- Proyecto de **desarrollo/aprendizaje**
- Aplicación muy simple sin compilación
- Prototipo rápido
- No te preocupa el tamaño de la imagen

## 🔒 Seguridad: Usuario Root vs Usuario No Privilegiado

### ¿Por qué es importante?

Por defecto, Docker ejecuta los contenedores como **root** (usuario con todos los privilegios). Esto es un riesgo de seguridad en producción.

![Diagrama usuario root vs usuario no privilegiado](./halloproject/public/imagenes/root.png)

### Comparación:

| Aspecto                  | Usuario Root (❌ Inseguro) | Usuario No Privilegiado (✅ Seguro) |
| ------------------------ | -------------------------- | ----------------------------------- |
| **Privilegios**          | Acceso total al sistema    | Solo acceso a /app                  |
| **Si hay ataque**        | Atacante controla todo     | Daño limitado                       |
| **Archivos del sistema** | Puede modificar/borrar     | Sin acceso                          |
| **Riesgo**               | 🔴 ALTO                    | 🟢 BAJO                             |
| **Producción**           | ❌ NO recomendado          | ✅ Recomendado                      |
| **Desarrollo**           | 🤷 Aceptable               | ✅ Mejor práctica                   |

### Implementación:

```dockerfile
# Crear grupo y usuario sin privilegios
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodejs -u 1001 && \
    chown -R nodejs:nodejs /app

# Cambiar del usuario root al usuario nodejs
USER nodejs
```

**Explicación del comando:**

- `addgroup -g 1001 -S nodejs`: Crea grupo "nodejs" con ID 1001
- `adduser -S nodejs -u 1001`: Crea usuario "nodejs" sin contraseña
- `chown -R nodejs:nodejs /app`: Cambia dueño de /app al usuario nodejs
- `USER nodejs`: Todo lo que sigue se ejecuta como usuario nodejs

### ⚠️ Importante:

- Ejecuta `USER nodejs` **DESPUÉS** de instalar dependencias y copiar archivos
- El usuario debe tener permisos sobre `/app`
- En desarrollo puedes omitirlo, pero en producción es **obligatorio**

## Ejemplo .dockerignore

```
node_modules
npm-debug.log
.git
.env
*.md
.DS_Store
dist
coverage
.vscode
```

**Recordatorio**: Para proyectos de aprendizaje, un Dockerfile simple es suficiente. Multi-stage es para cuando lleves tus proyectos a producción real.
