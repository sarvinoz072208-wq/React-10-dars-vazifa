import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div style={{
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
      height: "100%"
    }}>
      <h1 style={{ fontSize: "100px", color: "#bc52b8",marginBottom: "10px" }}>404</h1>
      <p style={{ fontSize: "30px", fontWeight: "bold", color: "black", textAlign: "center" }}>
        Voy! Sahifa topilmadi 
      </p>
      <p style={{ fontSize: "20px", color: "#666", textAlign: "center" }}>
        Siz qidirayotgan sahifa mavjud emas yoki ko'chirilgan bo'lishi mumkin.
      </p>

      <Link to="/">
          <button style={{
            marginTop: "20px",
            padding: "10px 25px",
            backgroundColor: "green",
            color: "#fff",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer"
          }}>🏠Bosh sahifaga qaytish</button>
      </Link>
    </div>
  );
}

export default NotFound;