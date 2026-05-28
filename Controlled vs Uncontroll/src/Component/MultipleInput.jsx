import React, { useState } from "react";

const MultipleInput = () => {

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [showWelcome, setShowWelcome] = useState(false);

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    setShowWelcome(true);
  }

  function handleBack() {
    setShowWelcome(false);
  }

  return (
    <div>

      {showWelcome ? (

        <div>
          <h1>Welcome {form.username}</h1>

          <button onClick={handleBack}>
            Back
          </button>
        </div>

      ) : (

        <form onSubmit={handleSubmit}>

          <label>Enter Username:</label>

          <input
            type="text"
            name="username"
            placeholder="Enter Username"
            value={form.username}
            onChange={handleChange}
          />

          <br /><br />

          <label>Enter Email:</label>

          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            value={form.email}
            onChange={handleChange}
          />

          <br /><br />

          <label>Enter Password:</label>

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            value={form.password}
            onChange={handleChange}
          />

          <br /><br />

          <button type="submit">
            Submit
          </button>

        </form>

      )}

    </div>
  );
};

export default MultipleInput;