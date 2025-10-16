import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate(); //el hook useNavigate permite navegar entre rutas y es útil
  //cuando no queremos usar un Link visible .
  //Este hook que se ejecuta dentro de un componente React(home) devuelve una función que permite cambiar de ruta automáticamente.

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Más allá del Umbral...</h1>
      <button style={styles.button} onClick={() => navigate("/intro")}>
        Entrar
      </button>
    </div>
  );
};

const styles = {
  container: {
    height: "100vh",
    width: "100vw",
    backgroundColor: "black",
    background:
      "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('/imagenes/umbral.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    color: "white",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
    alignItems: "center",
    fontFamily: '"Jeju Myeongjo", serif',
    padding: "2rem 1rem",
    boxSizing: "border-box",
  },
  title: {
    fontSize: "clamp(2rem, 8vw, 4rem)",
    marginTop: "4rem",
    letterSpacing: "2px",
    fontWeight: "bold",
    fontFamily: '"Jeju Myeongjo", serif',
    textAlign: "center",
    lineHeight: "1.2",
    maxWidth: "90%", // limita el ancho en pantallas grandes
  },
  button: {
    padding: "12px 30px",
    fontSize: "clamp(1.2rem, 4vw, 1.8rem)",
    background: "none",
    color: "white",
    border: "1px solid white",
    cursor: "pointer",
    borderRadius: "5px",
    textTransform: "uppercase",
    marginBottom: "4rem",
    fontFamily: '"Jeju Myeongjo", serif',
    minWidth: "150px",
    transition: "all 0.3s ease",
    "&:hover": {
      backgroundColor: "rgba(255,255,255,0.1)",
    },
  },
};

export default Home;
