import React, { useState } from "react";

const Login = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [showPage, setShowPage] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();

    setShowPage(true);
  }

  function handleBack() {
    setShowPage(false);
  }

  return (
    <div>

      {showPage ? (

        <div>
          <h1>Welcome {name}</h1>

          <button onClick={handleBack}>
            Back
          </button>
        </div>

      ) : (

        <div>
          <h1>Login Form</h1>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              placeholder="Enter Username"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />

            <br /><br />

            <input
              type="email"
              placeholder="Enter Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <br /><br />

            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />

            <br /><br />

            <button type="submit">
              Login
            </button>

          </form>
        </div>

      )}

    </div>
  );
};

export default Login;