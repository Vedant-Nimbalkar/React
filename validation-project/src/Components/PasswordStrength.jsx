import React, { useState } from "react";

const PasswordStrength = () => {

  const [password, setPassword] = useState("");

  function checkStrength() {

    if (password.length < 5) {
      return "Weak Password";
    }

    else if (password.length < 8) {
      return "Medium Password";
    }

    else {
      return "Strong Password";
    }
  }

  return (
    <div>

      <h2>Password Strength Checker</h2>

      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <h3>{checkStrength()}</h3>

    </div>
  );
};

export default PasswordStrength;