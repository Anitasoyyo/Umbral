import { useState } from "react"; //necesitamos gestionar los estados de las palabras y de la historia .

const Generator = () => {
  const [keywords, setKeywords] = useState("");
  const [story, setStory] = useState("");
  const [loading, setLoading] = useState(false);
  //con keywords guardamos las palabras escritas por el usuario en el input y con setKeywords cambiamos el valor de keywords.
  //con story guardamos la historia generada y con setStory cambiamos su valor.
  //con loading guardamos si estamos esperando la respuesta de la IA y con setLoading cambiamos su valor.
  const handleGenerate = async () => {
    //es una función que se ejecuta al hacer clic en el botón "Generar historia" y actualiza el estado de story con un texto simulado.
    //Esta función es asíncrona para no bloquear la página mientras se espera la respuesta de la IA .
    //Esta función se la pasamos al botón cuando hagamos click.
    if (!keywords.trim()) {
      //si no hay palabras escritas no hacemos nada.
      alert("Por favor, introduce tus palabras clave");
      return;
    }

    setLoading(true); //indicamos que estamos esperando la respuesta de la IA .
    setStory(""); //limpiamos la historia anterior.
    //Ahora incluímos el bloque try-catch-finally para manejar errores en funciones asíncronas.
    try {
      //intenta hacer la petición al servidor y si algo sale mal,pasa al catch.
      const response = await fetch("http://localhost:5000/api/generate-story", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          //pasamos las palabras escritas al backend en formato JSON.
          keywords: keywords.split(",").map((word) => word.trim()), //convertimos la cadena de texto en un array separando por comas y quitando espacios.
        }),
      });

      if (!response.ok) {
        //si la respuesta no es correcta
        const errorText = await response.text(); //leemos el texto del error
        console.error("Error del servidor:", response.status, errorText); //lanzamos el error en la consola
        throw new Error(`Error del servidor: ${response.status}`); //lanzamos un error que será capturado en el catch
      }

      const data = await response.json(); //pasamos la respuesta a JSON
      setStory(data.story); //actualizamos el estado de story con la historia recibida.
    } catch (error) {
      //si hay un error en el try,lo capturamos aquí.
      console.error("Error completo:", error); //lo lanzamos por consola
      if (error.message.includes("fetch")) {
        //si el error es de conexión
        setStory(
          //actualizamos el estado de story con un mensaje de error.
          "No se puede conectar al servidor"
        );
      } else if (error.message.includes("servidor")) {
        //si el error es del servidor
        setStory(`Error del servidor: ${error.message}`);
      } else {
        //cualquier otro error
        setStory("Error desconocido.");
      }
    } finally {
      //si todo va bien o hay error,al final se ejecuta este bloque.
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.border}>
        <h2 style={styles.title}>¿Qué te trae por aquí esta noche?</h2>
        <p style={styles.paragraph}>
          Mientras las luces parpadean y el aire se congela, las sombras te
          <br />
          observan..
        </p>
        <p style={styles.paragraph}>
          Diles qué temes y cada palabra que escribas será un eco en la <br />
          oscuridad.
        </p>
        <p style={styles.paragraph}>
          Escribe tus palabras clave y deja que el portal te hable ... <br />Y
          recuerda que no todas las historias quieren ser contadas.
        </p>
      </div>
      <div style={styles.bloque}>
        <input
          style={styles.input}
          type="text"
          placeholder="Ejemplo: casa, bosque, muñeca..."
          value={keywords}
          onChange={(e) => setKeywords(e.target.value)} //cuando el valor del input cambia actualizamos con el valor actual .
        />

        <button
          style={styles.button}
          onClick={handleGenerate}
          disabled={loading}
        >
          {loading ? "Generando historia de terror..." : "Generar historia"}
        </button>
      </div>
      {/* Con el operador and lo usamos porque solo hay que mostrar la historia si existe */}
      {story && <p style={styles.story}>{story}</p>}
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    width: "100vw",
    margin: 0,
    padding: "1rem",
    overflow: "auto",
    backgroundColor: "black",
    backgroundImage: "url('/imagenes/umbral-dark.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    color: "white",
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-start",
    alignItems: "center",
    fontFamily: '"Jeju Myeongjo", serif',
    position: "relative",
    boxSizing: "border-box",
  },
  title: {
    fontFamily: '"Jeju Myeongjo", serif',
    fontSize: "clamp(1.5rem, 5vw, 2rem)", // responsive adaptado
    marginBottom: "1rem",
    textAlign: "center",
    maxWidth: "90%",
    lineHeight: "1.3",
  },
  paragraph: {
    fontFamily: '"Jeju Myeongjo", serif',
    fontSize: "clamp(1rem, 3vw, 1.2rem)",
    margin: "0.5rem 0",
    textAlign: "center",
    lineHeight: "1.4",
    maxWidth: "90%",
  },
  input: {
    padding: "12px",
    width: "100%",
    maxWidth: "400px",
    minWidth: "280px",
    border: "1px solid RGB(126, 86, 49)",
    background: "#111",
    color: "white",
    fontFamily: '"Jeju Myeongjo", serif',
    fontSize: "clamp(0.9rem, 2.5vw, 1rem)",
    textAlign: "left",
    borderRadius: "3px",
  },
  button: {
    padding: "12px 20px",
    background: "none",
    color: "white",
    border: "1px solid white",
    borderRadius: "4px",
    cursor: "pointer",
    fontFamily: '"Jeju Myeongjo", serif',
    fontSize: "clamp(0.9rem, 2.5vw, 1.1rem)",
    textAlign: "center",
    minWidth: "160px",
    transition: "background-color 0.3s ease",
    "&:hover": {
      backgroundColor: "rgba(255,255,255,0.1)",
    },
  },
  story: {
    marginTop: "2rem",
    marginBottom: "2rem",
    maxWidth: "90%",
    maxHeight: "400px",
    fontSize: "clamp(0.8rem, 2vw, 1rem)",
    color: "#ccc",
    fontFamily: '"Jeju Myeongjo", serif',
    textAlign: "left",
    lineHeight: "1.6",
    padding: "1rem",
    border: "1px solid rgba(255,255,255,0.3)",
    backgroundColor: "rgba(0,0,0,0.7)",
    borderRadius: "8px",
    overflowY: "auto",
    overflowX: "hidden",
    width: "100%",
  },
  border: {
    border: "1px solid white",
    padding: "2rem",
    marginBottom: "1rem",
    marginTop: "2rem",
    maxWidth: "90%",
    width: "100%",
    borderRadius: "8px",
  },
  bloque: {
    display: "flex",
    flexDirection: "column", //diseño en columna para móviles
    alignItems: "center",
    gap: "1rem",
    marginTop: "0.1rem",
    maxWidth: "90%",
    width: "100%",
  },
  // Media queries para pantallas más grandes
  "@media (min-width: 768px)": {
    container: {
      alignItems: "flex-end",
      padding: "2rem 4rem 2rem 2rem",
    },
    title: {
      textAlign: "right",
      maxWidth: "500px",
    },
    paragraph: {
      textAlign: "left",
      maxWidth: "550px",
    },
    border: {
      marginRight: "8rem",
      maxWidth: "600px",
    },
    bloque: {
      flexDirection: "row",
      marginRight: "8rem",
      maxWidth: "610px",
    },
    story: {
      alignSelf: "flex-end",
      marginRight: "4rem",
      maxWidth: "700px",
    },
  },
};
export default Generator;
