# Contenerización de un proyecto Fullstack con Docker 🐳

## 🐳 ¿Qué es Docker?

Docker es una plataforma que permite **empaquetar una aplicación y todas sus dependencias** dentro de un contenedor.  
Un contenedor es como una mini máquina independiente que incluye todo lo necesario para ejecutar tu app (librerías, dependencias, entorno).  
Así, la aplicación funciona igual en cualquier ordenador o servidor, sin importar el sistema operativo.

## Estructura del proyecto

En un proyecto fullstack tenemos normalmente dos carpetas principales:
/backend
/frontend
Cada una necesita su propia configuración de Docker.  
Además, crearemos un archivo adicional para unir ambas partes.

### 1. `.dockerignore`

- Se crea **dentro de cada carpeta** (`backend` y `frontend`).
- Sirve para **indicar qué archivos o carpetas no deben copiarse al contenedor**.(node_modules, .env, etc.)

### 2. `Dockerfile`

- También se crea **dentro de cada carpeta** (`backend` y `frontend`).
- Contiene las **instrucciones para construir la imagen Docker**.

### 3. `docker-compose.yml`

Este archivo se crea en la raíz del proyecto (fuera de frontend y backend).

Sirve para unir todos los contenedores y definir cómo deben comunicarse.

## PASOS PARA EJECUTAR EL PROYECTO CON DOCKER

-Abrimos el Docker Desktop.
-En la terminal, nos situamos en la raíz del proyecto y ejecutamos:

````
```bash
docker-compose build   (construye las imágenes de frontend y backend)
-Luego ejecutamos:
```bash
docker-compose up      (levanta los contenedores)

Por último, es muy importante que el contenedor no siga corriendo en segundo plano cuando ya no lo necesitamos ya que consume recursos del sistema.
Por ello, para detener los contenedores, ejecutamos:
```bash
docker-compose down   ( detiene y elimina los contenedores)
````

o bien :

```bash
docker-compose stop  (detiene los contenedores pero no los elimina)
```

---

Si ejecutamos docker-compose down, para volver a levantar los contenedores debemos volver a ejecutar docker-compose up.
Si ejecutamos docker-compose stop, para volver a levantar los contenedores detenidos debemos ejecutar docker-compose start.

---
