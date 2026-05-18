import { Link } from "react-router-dom";
import React from "react";

const team = [
  {
    id: 1,
    name: "Aliyev Komron",
    role: "Asoschisi & CEO",
    description: "10 yillik tajribaga ega tadbirkor. Mahsulot strategiyasi va biznes rivojiga mas'ul."
  },
  {
    id: 2,
    name: "Saidova Ra'no",
    role: "Bosh dizayner",
    description: "UI/UX bo'yicha mutaxassis. Bizning mahsulotlarning ko'rinishi uchun javobgar."
  },
  {
    id: 3,
    name: "Jo'rayev Temur",
    role: "Texnik direktor",
    description: "Full-stack dasturchi. Platformaning texnik tomonlariga rahbarlik qiladi."},
];

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
    textAlign: "center",
  },
  cards: {
    display: "flex",
    gap: "20px",
    justifyContent: "center",
    marginTop: "30px",
    flexWrap: "wrap",
  },
  card: {
    border: "1px solid #ddd",
    padding: "15px",
    borderRadius: "10px",
    width: "180px",
    textAlign: "center",
  },
  
};

const About = () => {
  return (
    <div style={styles.container}>
      <h2>
        Biz 2024 yildan beri mijozlarimizga eng sifatli mahsulotlarni eng
        qulay narxlarda taqdim etib kelmoqdamiz.
      </h2>

      <h1>Bizning jamoa</h1>

      <Link to="/contact">
        <button
          style={{
            marginTop: "20px",
            padding: "10px 25px",
            backgroundColor: "green",
            color: "#fff",
            border: "none",
            borderRadius: "10px",
            cursor: "pointer",
          }}
        >
          Biz bilan bog'laning
        </button>
      </Link>

      
      <div style={styles.cards}>
        {team.map((member) => (
          <div key={member.id} style={styles.card}>
            <h3>{member.name}</h3>
            <p>{member.role}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default About;