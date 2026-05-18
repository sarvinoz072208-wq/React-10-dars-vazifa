import { NavLink } from "react-router-dom";

const linkStyle = ({ isActive }) => ({
  color: isActive ? "yellow" : "white",
  textDecoration: "none",
  fontSize: "18px",
  fontWeight: "bold",
});

export default function Navbar() {
  return (
    <div style={styles.navbar}>
      <NavLink to="/" end style={linkStyle}>
        Home
      </NavLink>
      <NavLink to="/about" style={linkStyle}>
        About
      </NavLink>
      <NavLink to="/products" style={linkStyle}>
        Product
      </NavLink>
      <NavLink to="/contact" style={linkStyle}>
        Contact
      </NavLink>
    </div>
  );
}

const styles = {
  navbar: {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    height: "60px",
    background: "#111",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "30px",
    zIndex: 1000,
  },
};