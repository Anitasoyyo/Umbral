# Dockerfile para el backend del generador de historias de terror
FROM node:20-alpine

# Establecer el directorio de trabajo
WORKDIR /app

# Copiar package.json y package-lock.json
COPY package*.json ./

# Instalar dependencias
RUN npm install

# Copiar el resto de los archivos
COPY . .

# Exponer el puerto en el que corre el servidor
EXPOSE 5000

# Comando para ejecutar la aplicación
CMD ["npm", "start"]
