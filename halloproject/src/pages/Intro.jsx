import { useNavigate } from "react-router-dom";

const Intro = () => {
  const navigate = useNavigate();

  return (
    <div style={styles.container}>
      <p style={styles.text}>
        Estás a punto de adentrarte en el rincón más oscuro de internet,
        <br />
        donde habitan las historias más aterradoras...
        <br />
        Cuentos que podrían no dejarte dormir esta noche.
      </p>

      <button style={styles.button} onClick={() => navigate("/generator")}>
        Entrar...
      </button>
    </div>
  );
};

const styles = {
  container: {
    height: "100vh",
    width: "100vw",
    margin: 0,
    padding: "1rem",
    overflow: "hidden",
    backgroundColor: "black",
    backgroundImage: "url('/imagenes/umbral-village.jpg')",
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    color: "white",
    display: "flex",
    flexDirection: "column",
    justifyContent: "flex-end",
    alignItems: "center",
    fontFamily: '"Jeju Myeongjo", serif',
    position: "relative",
    boxSizing: "border-box",
  },
  text: {
    fontSize: "clamp(1.2rem, 4vw, 1.7rem)", // responsive
    maxWidth: "90%",
    marginBottom: "3rem",
    lineHeight: "1.8",
    fontFamily: "Jeju Myeongjo",
    border: "1px solid white",
    padding: "clamp(1rem, 4vw, 2rem)", //el padding también es responsivo
    textAlign: "center",
    borderRadius: "8px",
    backgroundColor: "rgba(0,0,0,0.3)", // fondo semi-transparente para mejor legibilidad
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
    marginBottom: "clamp(3rem, 8vw, 6rem)",
    fontFamily: '"Jeju Myeongjo", serif',
    minWidth: "150px",
    transition: "all 0.3s ease",
    "&:hover": {
      backgroundColor: "rgba(255,255,255,0.1)",
    },
  },
};
export default Intro;
