# Dockerfile para el frontend del generador de historias de terror (DESARROLLO)
FROM node:24-alpine

# Establecer el directorio de trabajo
WORKDIR /app

# Copiar package.json y package-lock.json para aprovechar la caché de Docker
COPY package*.json ./

# Instalar dependencias
RUN npm install

# Copiar todo el proyecto de frontend
COPY . .

# Crear usuario no-root para mayor seguridad (consistente con backend)
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodejs -u 1001 && \
    chown -R nodejs:nodejs /app

# Cambiar al usuario no-root
USER nodejs

# Exponer el puerto de Vite (por defecto 5173)
# No abre el puerto, sólo indica que el contenedor escucha en ese puerto
EXPOSE 5173

# Healthcheck para monitorear el estado del contenedor
# Verifica cada 30s que Vite responde correctamente
HEALTHCHECK --interval=30s --timeout=3s --retries=3 \
    CMD wget --no-verbose --tries=1 --spider http://localhost:5173 || exit 1
#chequea cada 30segundos, espera 3s por respuesta, si falla 3 veces seguidas marca el contenedor como unhealthy
# Comando para ejecutar la aplicación en modo desarrollo
# --host permite acceso desde fuera del contenedor (necesario para Docker)
CMD ["npm", "run", "dev", "--", "--host"]

