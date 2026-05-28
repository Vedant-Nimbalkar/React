import React, { useState } from "react";
import IdCard from "./Component/IdCard";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    email: ""
  });

  const [cards, setCards] = useState([]);

  // handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });
  };

  // handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();

    setCards([...cards, formData]);

    // clear form
    setFormData({
      name: "",
      age: "",
      email: ""
    });
  };

  return (
    <div>
      <h2>ID Card Form</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter name"
          value={formData.name}
          onChange={handleChange}
        />

        <input
          type="number"
          name="age"
          placeholder="Enter age"
          value={formData.age}
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Enter email"
          value={formData.email}
          onChange={handleChange}
        />

        <button type="submit">Add Card</button>
      </form>

      <hr />

      {/* send array to child */}
      <IdCard cards={cards} />
    </div>
  );
}

export default App;