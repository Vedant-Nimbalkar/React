import React from "react";

function IdCard({ cards }) {
  return (
    <div>
      <h2>ID Cards</h2>

      {cards.map((card, index) => (
        <div key={index} style={styles.card}>
          <p><strong>Name:</strong> {card.name}</p>
          <p><strong>Age:</strong> {card.age}</p>
          <p><strong>Email:</strong> {card.email}</p>
        </div>
      ))}
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid black",
    padding: "10px",
    margin: "10px",
    width: "200px"
  }
};

export default IdCard;