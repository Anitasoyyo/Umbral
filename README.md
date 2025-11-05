# Más Allá del Umbral

**Generador de Historias de Terror con Inteligencia Artificial**

Un proyecto fullstack que utiliza React + Vite en el frontend y Node.js + Express en el backend para generar historias de terror personalizadas usando la API de Groq.

## Capturas del Proyecto

<div align="left">

### Página Principal

<img src="halloproject/public/imagenes/Screenshot 2025-10-16 130644.png" alt="Página Principal" width="900"/>

### Generador de Historias

<img src="halloproject/public/imagenes/Screenshot 2025-10-16 132055.png" alt="Generador de Historias" width="900"/>

### Historia Generada

<img src="halloproject/public/imagenes/Screenshot 2025-10-16 132117.png" alt="Historia Generada" width="900"/>

### Interfaz Completa

<img src="halloproject/public/imagenes/Screenshot 2025-10-16 132209.png" alt="Interfaz Completa" width="900"/>

</div>

## ¿Qué hace este proyecto?

Este generador te permite crear historias de terror simplemente introduciendo las palabras clave que tú quieras. La inteligencia artificial de Groq se encarga de crear narrativas terroríficas basadas en tus palabras.

## Características

- **IA Real**: Utiliza Groq (Llama 3.3) para generar historias auténticas
- **Interfaz Atractiva**: Diseño oscuro con tipografía personalizada
- **Rápido**: Generación de historias en segundos
- **Personalizable**: Introduce tus propias palabras clave
- **100% Responsive**: Diseño adaptado para móviles, tablets y escritorio
- **Optimizado para Móviles**: Interfaz táctil y elementos redimensionables

## Tecnologías Utilizadas

### Frontend

- **React 18** - Biblioteca de UI
- **Vite** - Herramienta de desarrollo rápida
- **CSS3 Responsive** - Estilos adaptativos con media queries
- **Fuente JejuMyeongjo** - Tipografía personalizada para terror
- **Diseño Mobile-First** - Optimizado para dispositivos móviles

### Backend

- **Node.js** - Entorno de ejecución
- **Express** - Framework web
- **Groq API** - Inteligencia artificial para generación de texto
- **CORS** - Comunicación entre frontend y backend

## Instalación y Uso

### Requisitos Previos

- Node.js (versión 16 o superior)
- NPM o Yarn
- API Key de Groq (gratuita en [console.groq.com](https://console.groq.com/))

### Configuración del Backend

1. Ve a la carpeta backend:

```bash
cd backend
```

2. Instala las dependencias:

```bash
npm install
```

3. Crea un archivo `.env` con tu API key:

```env
GROQ_API_KEY=tu_api_key_aqui
```

4. Inicia el servidor:

```bash
node server.js
```

El servidor estará disponible en `http://localhost:5000`

### Configuración del Frontend

1. Ve a la carpeta del proyecto:

```bash
cd halloproject
```

2. Instala las dependencias:

```bash
npm install
```

3. Inicia el desarrollo:

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`

### Ejecución con Docker 🐳

La forma más sencilla de ejecutar todo el proyecto es usando Docker:

#### Requisitos

- Docker Desktop instalado
- Docker Compose

#### Pasos

1. Asegúrate de tener tu archivo `.env` en la carpeta `backend` con tu API key de Groq:

```env
GROQ_API_KEY=tu_api_key_aqui
```

2. Desde la raíz del proyecto, ejecuta:

```bash
docker-compose up
```

3. Accede a la aplicación:

   - **Frontend**: `http://localhost:5173`
   - **Backend**: `http://localhost:3000`

4. Para detener los contenedores:

```bash
docker-compose down
```

#### Ventajas de usar Docker

No necesitas instalar Node.js ni dependencias  
 Todo funciona de forma aislada  
 Fácil de compartir y desplegar  
 Mismo entorno en cualquier máquina

## Cómo Usar

1. **Abre la aplicación** en tu navegador
2. **Introduce palabras clave** relacionadas con terror (ej: "fantasma", "mansión", "espejo")
3. **Haz clic en generar** y espera unos segundos
4. **¡Disfruta tu historia personalizada!**

## 📁 Estructura del Proyecto

```
MasAllaUmbral/
├── backend/                 # Servidor Express
│   ├── server.js           # Servidor principal
│   ├── package.json        # Dependencias del backend
│   └── .env               # Variables de entorno (crear)
├── halloproject/           # Frontend React
│   ├── src/
│   │   ├── pages/         # Componentes de páginas
│   │   ├── App.jsx        # Componente principal
│   │   └── main.jsx       # Punto de entrada
│   ├── public/            # Archivos estáticos
│   └── package.json       # Dependencias del frontend
```

**¡Prepárate para atravesar el umbral!**
