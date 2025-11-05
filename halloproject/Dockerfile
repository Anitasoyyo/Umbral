# Dockerfile para el frontend del generador de historias de terror
FROM node:20-alpine

# Establecer el directorio de trabajo (aunque esa carpeta no exista en el proyecto,Docker la crea como directorio de trabajo)
WORKDIR /app

# Copiar package.json y package-lock.json
COPY package*.json ./

# Instalar dependencias
RUN npm install

# Copiar todo el proyecto de frontend
COPY . .

# Exponer el puerto de Vite (por defecto 5173).No abre el puerto, sólo indica que el contenedor escucha en ese puerto.
EXPOSE 5173

# Comando para ejecutar la aplicación en modo desarrollo
CMD ["npm", "run", "dev", "--", "--host"]
#--host le dice a Vite que escuche en todas las interfaces de red, no solo en localhost. El servidor debe ser accesible desde fuera del contenedor.
