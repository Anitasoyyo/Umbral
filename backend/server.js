import express from "express";
import cors from "cors"; //permite hacer peticiones desde el frontend al backend
import bodyParser from "body-parser"; //para convertir el body de las peticiones a JSON
import dotenv from "dotenv"; //para leer variables de entorno

dotenv.config();

const app = express(); //creamos la app de express
app.use(cors()); //habilitamos el middleware CORS
app.use(bodyParser.json()); //habilitamos el middleware para parsear JSON

// Verificar API key porque si no está,la app no tiene sentido.
if (!process.env.GROQ_API_KEY) {
  //proces.env es un objeto que contiene las variables de entorno
  console.error("ERROR: GROQ_API_KEY no está bien configurada");
  process.exit(1); //salimos de la app y el nº1 indica que hay un error porque si usasemos 0, sería una salida exitosa.
}
//si el programa no entra en el if ,aquí se guarda su valor:
const GROQ_API_KEY = process.env.GROQ_API_KEY;

// Modelos de Groq:los modelos son como las "versiones" de la IA o los diferentes tipos de IA que usa GROQ
// Cada modelo tiene sus propias características,su personalidad,nivel de detalle, o creatividad.
//Al igual que chatGPT tiene GPT-3.5 y GPT-4,Groq tiene varios modelos .
//Esos modelos los agrupo en un objeto para que sea más cómodo usarlos .
const MODELS = {
  llama: "llama-3.3-70b-versatile", // equilibrado
  mixtral: "mixtral-8x7b-32768", // más creativo
  gemma: "gemma2-9b-it", // rápido
};

// Detallo que use Llama 3.3 por defecto porque es el mejor equilibrio entre velocidad y calidad
const MODEL = MODELS.llama;
//Con la siguiente función asíncrona hago la petición a la API de Groq para generar la historia.
async function generateStoryWithGroq(keywords) {
  //se genera en base a las palabras introducidad en el input del frontend
  //El prompt es indispensable para guiar a la IA y que genere una historia acorde con ese toque de "terror"
  const prompt = `Eres un maestro del terror psicológico . Tu especialidad es crear historias que dejan a los lectores inquietos durante días.

TAREA: Escribe una historia de TERROR basada en estas palabras clave: ${keywords.join(
    ", "
  )}

REQUISITOS OBLIGATORIOS:
- Incluye un título impactante en negrita y mayúsculas usando **TITULO**
- Atmósfera claustrofóbica desde el inicio
- Construye tensión gradualmente
- Usa descripciones sensoriales vívidas (sonidos, olores, texturas)
- Incluye elementos psicológicos perturbadores
-Puedes añadir giros inesperados con un toque romántico si encajan en la historia
- Final que deje al lector sin aliento
- Longitud: 400-500 palabras
- Estilo: Prosa densa y evocativa
- PROHIBIDO: Humor,finales felices
- IMPORTANTE: Usa correctamente todos los acentos en español (á, é, í, ó, ú, ñ)

IMPORTANTE: Escribe SOLO la historia. No añadas comentarios, notas o explicaciones adicionales.`;

  const response = await fetch(
    //hacemos la petición a la API de Groq
    "https://api.groq.com/openai/v1/chat/completions", //groq diseño su api para que sea compatible con openAI
    {
      method: "POST", //es una petición POST porque enviamos datos
      headers: {
        Authorization: `Bearer ${GROQ_API_KEY}`, //esa petición necesita la api key
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        //el body de la petición es un JSON con los siguientes datos:
        model: MODEL,
        messages: [
          {
            role: "system", //el sistema es quien define el comportamiento de la IA
            content:
              "Eres un escritor profesional especializado en terror psicológico y horror sobrenatural. Tus historias son conocidas por su atmósfera inquietante y finales perturbadores.",
          },
          {
            role: "user", //el usuario es el que envía el prompt
            content: prompt, //el prompt es la instrucción que guía a la IA
          },
        ],
        temperature: 0.9, //es una forma de controlar la creatividad del modelo (0.9 es muy creativo e impredecible y permite que la IA se suelte)
        max_tokens: 1500,
        top_p: 0.95, //otra forma de controlar la creatividad del modelo (0.95 es alto y permite respuestas más variadas
      }),
    }
  );

  if (!response.ok) {
    //si no es ok la respuesta, lanzamos un error
    const error = await response.json();
    throw new Error( //aquí construyo el mensaje de error
      `Groq API Error: ${error.error?.message || response.statusText}`
    );
  }

  const result = await response.json(); //pasamos la respuesta a JSON

  if (!result.choices || result.choices.length === 0) {
    //si no hay choices o es un array vacío, lanzamos un error
    throw new Error("No se recibió respuesta de Groq");
  }

  let story = result.choices[0].message.content.trim(); //aquí está la historia generada por la IA
  //Esta historia es la que devolveremos al frontend para que la muestre al usuario.

  // Limpiar cualquier datos que el modelo pueda añadir:
  story = story.replace(/---[\s\S]*$/, ""); // Elimina todo después de ---
  story = story.replace(/\*Historia generada.*\*[\s\S]*$/, "");
  story = story.trim(); // Elimina espacios extra

  return story; //devuelve la historia generada
}

// Ruta de health check para Docker HEALTHCHECK
app.get("/health", (req, res) => {
  res.status(200).json({ status: "ok" });
});

// Ruta de prueba para pedir información básica del servicio y no las muestra en el navegador al abrir localhost:5000
app.get("/", (req, res) => {
  //req es la solicitud y res es la respuesta
  res.json({
    message: "Estoy creando un generador de Historias de Terror con IA",
    provider: "Groq (Gratis)",
    model: MODEL, //usamos el objeto modelo para saber cual usamos
    status: "online", //el servicio está online
    endpoint: "/api/generate-story", //la ruta para generar historias
  });
});
//Ahora hacemos un post para generar la historia
//Enviamos al servidor las palabras clave y el servidor responde con la historia generada.
app.post("/api/generate-story", async (req, res) => {
  try {
    console.log("\n Nueva petición recibida");
    console.log(" Keywords:", req.body.keywords);

    const { keywords } = req.body;

    // Validación:
    //Si no hay keywords,si no es un array o si el array está vacío,devuelve un error 400.
    if (!keywords || !Array.isArray(keywords) || keywords.length === 0) {
      return res.status(400).json({
        error: "Debes enviar un array de palabras clave",
        example: { keywords: ["cementerio", "noche", "sombra"] },
      });
    }

    console.log("Llamando a Groq IA...");
    console.log(` Modelo: ${MODEL}`);

    // Generar historia con IA REAL
    const story = await generateStoryWithGroq(keywords);

    console.log(" Historia generada exitosamente");
    console.log(` Longitud: ${story.length} caracteres`);
    console.log(` Primeros 100 caracteres: ${story.substring(0, 100)}...`);

    // Devolver solo la historia sin metadata
    res.json({
      story: story,
      provider: "groq",
      model: MODEL,
      keywords,
    });
  } catch (error) {
    console.error(" ERROR:", error.message);

    // Errores específicos
    if (
      error.message.includes("401") ||
      error.message.includes("Unauthorized") //si hay error de autorización o no hay API key
    ) {
      return res.status(401).json({
        //devuelve un error 401 que es de autorización
        error: "API Key inválida",
        message: "Verifica tu GROQ_API_KEY en el archivo .env",
        help: "Obtén una key en: https://console.groq.com/",
      });
    }

    if (error.message.includes("429") || error.message.includes("rate limit")) {
      return res.status(429).json({
        error: "Límite de peticiones alcanzado",
        message:
          "Groq tiene límites en el plan gratuito. Espera un momento e intenta de nuevo.",
        details: "Límite: 30 peticiones/minuto",
      });
    }

    if (error.message.includes("quota")) {
      return res.status(429).json({
        error: "Cuota excedida",
        message: "Has alcanzado el límite diario del plan gratuito de Groq",
        help: "Espera 24 horas o considera actualizar tu plan",
      });
    }

    res.status(500).json({
      error: "Error generando la historia",
      message: error.message,
      details: "Revisa que tu GROQ_API_KEY sea válida",
    });
  }
});

const PORT = process.env.PORT || 5000; //el servidor se ejecuta en el puerto 5000 .
app.listen(PORT, () => {
  console.log("\n"); // "\n" es un salto de línea
  console.log(" SERVIDOR DE HISTORIAS DE TERROR INICIADO");
  console.log(` URL: http://localhost:${PORT}`);
  console.log(` Proveedor: Groq (IA Gratuita)`);
  console.log(` Modelo: ${MODEL}`);
  console.log(` API Key: Configurada`);
  console.log(` Estado: LISTO PARA GENERAR HISTORIAS REALES CON IA`);
  console.log("\n");
});

//Este archivo por orden lo que hace es :
//1.- Crea la app de express y configura los middlewares necesarios (cors y body-parser)
//2.- Verifica que la API key de Groq esté configurada
//3.- Define el objeto con los modelos de Groq y selecciona uno por defecto
//4.- Define la función asíncrona generateStoryWithGroq que hace la petición a la API de Groq para generar la historia
//5.- Define la ruta GET "/" para comprobar que el servicio está online y ver información básica en el navegador
//6.- Define la ruta POST "/api/generate-story" que recibe las palabras clave y devuelve la historia generada
//7.- Inicia el servidor en el puerto definido y muestra información en la consola
//8.- Maneja errores específicos de la API de Groq para proporcionar mensajes claros al frontend
//9.- Imprime en la consola información útil para el desarrollador sobre el estado del servidor y las peticiones realizadas
//10.- Devuelve al frontend solo la historia generada sin metadata adicional
