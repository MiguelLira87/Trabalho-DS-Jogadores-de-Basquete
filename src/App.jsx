import React from "react";

const players = [
  {
    name: "Stephen Curry",
    position: "Armador",
    number: 30,
    image:
      "https://cdn.nba.com/headshots/nba/latest/1040x760/201939.png",
  },
  {
    name: "Jimmy Butler II",
    position: "Ala-Armador",
    number: 10,
    image:
      "https://a.espncdn.com/combiner/i?img=/i/headshots/nba/players/full/6430.png&w=350&h=254",
  },
  {
    name: "Draymond Green",
    position: "Ala-Pivô",
    number: 23,
    image:
      "https://cdn.nba.com/headshots/nba/latest/1040x760/203110.png",
  },
  {
    name: "Gui Santos",
    position: "Ala",
    number: 15,
    image:
      "https://cdn-img.staticzz.com/img/planteis/new/52/56/13035256_gui_santos_20241020224359.png",
  },
  {
    name: "Kristaps Porziņģis",
    position: "Pivô",
    number: 7,
    image:
      "https://cdn.nba.com/headshots/nba/latest/1040x760/204001.png",
  },
];

export default function WarriorsCards() {
  return (
    <div style={styles.container}>
      {players.map((player) => (
        <div key={player.number} style={styles.card}>
          <img
            src={player.image}
            alt={player.name}
            style={styles.image}
          />

          <div style={styles.info}>
            <h2 style={styles.name}>{player.name}</h2>

            <p style={styles.text}>
              <strong>Posição:</strong> {player.position}
            </p>

            <p style={styles.text}>
              <strong>Número:</strong> #{player.number}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}

const styles = {
  container: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "20px",
    padding: "20px",
    backgroundColor: "#1D428A",
    minHeight: "100vh",
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: "16px",
    overflow: "hidden",
    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
    transition: "transform 0.3s ease",
  },

  image: {
    width: "100%",
    height: "300px",
    objectFit: "cover",
    backgroundColor: "#f4f4f4",
  },

  info: {
    padding: "16px",
    textAlign: "center",
  },

  name: {
    margin: "0 0 10px",
    color: "#1D428A",
  },

  text: {
    margin: "6px 0",
    color: "#333",
    fontSize: "16px",
  },
};

