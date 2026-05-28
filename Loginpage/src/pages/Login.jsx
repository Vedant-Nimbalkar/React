import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const [loginData, setLoginData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem("users")) || [];

    const validUser = users.find(
      (user) =>
        user.email === loginData.email &&
        user.password === loginData.password
    );

    if (!validUser) {
      alert("Invalid Email or Password");
      return;
    }

    localStorage.setItem(
      "loggedInUser",
      JSON.stringify(validUser)
    );

    alert("Login Successful");

    navigate("/dashboard");
  };

  return (
    <div className="container mt-5">
      <div className="card p-4 w-50 mx-auto shadow">
        <h2 className="text-center mb-4">Login</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Enter Email"
            className="form-control mb-3"
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Enter Password"
            className="form-control mb-3"
            onChange={handleChange}
          />

          <button className="btn btn-success w-100">
            Login
          </button>
        </form>

        <p className="mt-3 text-center">
          Don't have account?
          <Link to="/register"> Register</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;