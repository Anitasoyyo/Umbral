# Dockerfile para el backend del generador de historias de terror
FROM node:24-alpine

# Establecer el directorio de trabajo
WORKDIR /app

# Copiar package.json y package-lock.json para aprovechar la caché de Docker
COPY package*.json ./

# Instalar dependencias
RUN npm install --omit=dev

# Copiar el resto de los archivos (node_modules se excluye por .dockerignore)
COPY . .

# Crear un usuario no-root para mayor seguridad
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodejs -u 1001 && \
    chown -R nodejs:nodejs /app

# Cambiar al usuario no-root
USER nodejs

# Exponer el puerto en el que corre el servidor
EXPOSE 5000

# Configurar healthcheck para monitorear el estado del contenedor
HEALTHCHECK --interval=30s --timeout=3s --retries=3 \
    CMD node -e "require('http').get('http://localhost:5000/health', (r) => {process.exit(r.statusCode === 200 ? 0 : 1)})"

# Comando para ejecutar la aplicación
CMD ["node", "server.js"]
